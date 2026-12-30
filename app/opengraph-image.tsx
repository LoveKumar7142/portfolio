import { ImageResponse } from "next/og";
import { profile } from "../lib/content";

export const alt = "Love Kumar — From Code to Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",background:"#0b0b0c",color:"#f2eee8",padding:72,position:"relative",justifyContent:"center",flexDirection:"column"}}>
      <div style={{color:"#ff6b35",fontSize:23,letterSpacing:4}}>FROM CODE TO INTELLIGENCE</div>
      <div style={{fontSize:112,fontWeight:800,letterSpacing:-7}}>{profile.name}</div>
      <div style={{fontSize:25,color:"#c5afa5"}}>{profile.roles}</div>
      <div style={{position:"absolute",right:86,top:120,width:358,height:358,border:"2px solid #9e4828",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{width:284,height:108,border:"2px solid #ff6b35",borderRadius:"50%",transform:"rotate(-29deg)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{width:74,height:74,background:"#ff6b35",borderRadius:"50%"}}/>
        </div>
      </div>
    </div>,
    size,
  );
}
