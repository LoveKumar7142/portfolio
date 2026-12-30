"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { BufferAttribute, Group, MathUtils, PointsMaterial, LineBasicMaterial } from "three";
import { edges, nodes } from "../lib/neural-field";

const formation = nodes.map((_, index) => {
  const layer = Math.floor(index / 200);
  const cell = index % 200;
  return [(cell % 20 - 9.5) * .117, (layer - 1.5) * .39, (Math.floor(cell / 20) - 4.5) * .18];
});
const meshEdges = edges.filter(([a,b]) => b - a <= 34);
const architectureEdges: [number, number][] = [];
for (let layer = 0; layer < 4; layer++) {
  const base = layer * 200;
  for (const row of [0, 3, 6, 9]) {
    architectureEdges.push([base + row * 20, base + row * 20 + 19]);
  }
  for (const column of [0, 5, 10, 15, 19]) {
    architectureEdges.push([base + column, base + 180 + column]);
  }
  if (layer < 3) {
    for (const corner of [0, 19, 180, 199]) architectureEdges.push([base + corner, base + corner + 200]);
  }
}
const architectureWires = new Float32Array(architectureEdges.flatMap(([a,b]) => [...formation[a], ...formation[b]]));
const pulseCount = 24;

function Network({onReady}: {onReady: (ready: boolean) => void}) {
  const group = useRef<Group>(null);
  const dots = useRef<BufferAttribute>(null);
  const wires = useRef<BufferAttribute>(null);
  const pulses = useRef<BufferAttribute>(null);
  const pointColor = useRef<PointsMaterial>(null);
  const pulseColor = useRef<PointsMaterial>(null);
  const wireColor = useRef<LineBasicMaterial>(null);
  const architectureColor = useRef<LineBasicMaterial>(null);
  const ready = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const time = useRef(0);
  const morph = useRef(0);
  const buffers = useRef({
    nodes: new Float32Array(nodes.flat()),
    wires: new Float32Array(meshEdges.length * 6),
    pulses: new Float32Array(pulseCount * 3),
  }).current;

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pointer.current = { x: event.clientX / innerWidth * 2 - 1, y: event.clientY / innerHeight * 2 - 1 };
    };
    const theme = () => {
      const light = document.documentElement.dataset.theme === "light";
      pointColor.current?.color.set(light ? "#b43415" : "#ff763c");
      pulseColor.current?.color.set(light ? "#922c0c" : "#ffd2a9");
      wireColor.current?.color.set(light ? "#9a391e" : "#ff602b");
      architectureColor.current?.color.set(light ? "#9a391e" : "#ff8c4e");
    };
    theme();
    const observer = new MutationObserver(theme);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    window.addEventListener("pointermove", move, { passive: true });
    return () => {observer.disconnect();window.removeEventListener("pointermove", move);};
  }, []);

  useFrame(({camera}, frameDelta) => {
    if (!group.current || !dots.current || !wires.current || !pulses.current) return;
    const delta = Math.min(frameDelta, .05);
    time.current += delta;
    const progress = MathUtils.clamp(window.scrollY / (innerHeight * .6), 0, 1);
    morph.current = MathUtils.damp(morph.current, MathUtils.smoothstep(progress, .08, .97), 4, delta);
    const transition = morph.current;
    const t = MathUtils.smoothstep(transition, .28, .86);
    group.current.rotation.y = MathUtils.lerp(time.current * .21, -.55, t) + pointer.current.x * .23;
    group.current.rotation.x = MathUtils.lerp(-.14, .47, t) + pointer.current.y * -.22;
    camera.position.set(pointer.current.x * .26, t * .52, 4.65 + t * .12);
    if (wireColor.current) wireColor.current.opacity = .23 * (1 - MathUtils.smoothstep(transition, .04, .27));
    if (architectureColor.current) architectureColor.current.opacity = .62 * MathUtils.smoothstep(transition, .79, .98);
    if (pointColor.current) pointColor.current.opacity = MathUtils.lerp(.78, .24, transition);
    camera.lookAt(0,0,0);
    for (let cell = 0; cell < nodes.length; cell++) {
      for (let axis = 0; axis < 3; axis++) {
        buffers.nodes[cell * 3 + axis] = MathUtils.lerp(nodes[cell][axis], formation[cell][axis], t);
      }
    }
    meshEdges.forEach(([a,b], index) => {
      for (let axis = 0; axis < 3; axis++) {
        buffers.wires[index*6+axis] = buffers.nodes[a*3+axis];
        buffers.wires[index*6+3+axis] = buffers.nodes[b*3+axis];
      }
    });
    const architectureActive = transition >= .79;
    if (pulseColor.current) {
      pulseColor.current.opacity = architectureActive ? MathUtils.smoothstep(transition, .79, .98) : 1 - MathUtils.smoothstep(transition, .04, .27);
    }
    for (let index = 0; index < pulseCount; index++) {
      const phase = time.current * .78 + index * .37;
      const routes = architectureActive ? architectureEdges : meshEdges;
      const [a,b] = routes[(index * 47 + Math.floor(phase) * 23) % routes.length];
      for (let axis = 0; axis < 3; axis++) {
        buffers.pulses[index*3+axis] = MathUtils.lerp(buffers.nodes[a*3+axis], buffers.nodes[b*3+axis], phase % 1);
      }
    }
    dots.current.needsUpdate = wires.current.needsUpdate = pulses.current.needsUpdate = true;
    if (!ready.current) {ready.current = true; onReady(true);}
  });

  return <group ref={group}>
    <lineSegments frustumCulled={false}>
      <bufferGeometry><bufferAttribute ref={wires} attach="attributes-position" args={[buffers.wires,3]}/></bufferGeometry>
      <lineBasicMaterial ref={wireColor} color="#ff602b" transparent opacity={.23}/>
    </lineSegments>
    <lineSegments>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[architectureWires,3]}/></bufferGeometry>
      <lineBasicMaterial ref={architectureColor} color="#ff8c4e" transparent opacity={0}/>
    </lineSegments>
    <points frustumCulled={false}>
      <bufferGeometry><bufferAttribute ref={dots} attach="attributes-position" args={[buffers.nodes,3]}/></bufferGeometry>
      <pointsMaterial ref={pointColor} color="#ff763c" size={.018} transparent opacity={.78}/>
    </points>
    <points frustumCulled={false}>
      <bufferGeometry><bufferAttribute ref={pulses} attach="attributes-position" args={[buffers.pulses,3]}/></bufferGeometry>
      <pointsMaterial ref={pulseColor} color="#ffd2a9" size={.035} transparent depthWrite={false}/>
    </points>
  </group>;
}

export default function Scene({visible,onReady}: {visible: boolean; onReady: (ready: boolean) => void}) {
  return <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.35]} camera={{position:[0,0,4.65], fov:40}} gl={{alpha:true, antialias:true}}>
    <Network onReady={onReady}/>
  </Canvas>;
}


