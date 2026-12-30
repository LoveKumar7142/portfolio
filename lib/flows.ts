export type FlowStage = { name: string; detail: string };

export const flows = {
  rag: [
    {name:"Ingest",detail:"Import research documents into the indexing pipeline."},
    {name:"Chunk",detail:"Split the documents into passages with enough context to stand alone."},
    {name:"Embed",detail:"Convert passages into vectors and store them in an index."},
    {name:"Vector search",detail:"Embed the research question and rank passages by similarity."},
    {name:"Retrieve",detail:"Return the best matching passages and keep their source references."},
    {name:"LLM",detail:"Send the question and retrieved passages to the model."},
    {name:"Answer",detail:"Example: The weekly report covers the prior trading week. Source: the indexed sample report."},
  ],
  mcp: [
    {name:"Request",detail:"A user asks for a stock research summary."},
    {name:"LLM",detail:"The model interprets the request and identifies which information it needs."},
    {name:"Select tool",detail:"The host matches the request to a stock research tool."},
    {name:"MCP server",detail:"The host sends a structured tool call to the MCP server."},
    {name:"Backend API",detail:"The tool requests matching research data from the application backend."},
    {name:"Tool result",detail:"The server returns the structured result to the host."},
    {name:"Response",detail:"The model uses the tool result to summarize the available research."},
  ],
  consent: [
    {name:"Question",detail:"User: Where can I manage consent?"},
    {name:"Context",detail:"Retrieve an example passage from the product help material."},
    {name:"Model",detail:"Pass the question and passage to a language model."},
    {name:"Response",detail:"Assistant: Open the consent settings described in the product help guide. Source: example consent guide."},
  ],
  incident: [
    {name:"Create",detail:"Record the incident details for triage."},
    {name:"Assign",detail:"Assign an incident owner and route the incident for review."},
    {name:"Notify DPO",detail:"Trigger the DPO notification for a qualifying submission."},
    {name:"Track SLA",detail:"Track the 72-hour deadline for that submission."},
    {name:"Remediate",detail:"Record root-cause analysis and remediation actions."},
    {name:"Close",detail:"Review resolution and close the incident. This sequence illustrates the workflow."},
  ],
} satisfies Record<string, FlowStage[]>;
