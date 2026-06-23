# System Architecture Diagram

The AI-Powered SOW Agent follows a modular, agentic workflow to transform unstructured input into professional delivery plans.

```mermaid
graph TD
    User([User / PM]) -->|Upload Documents / Paste Text| UI[Web Interface - Next.js]
    UI -->|API Request| Orchestrator[Agent Orchestrator]
    
    subgraph KnowledgeBase "Knowledge Base / RAG"
        Docs[(Historical SOWs/RFPs)]
        RAG[RAG Logic / Keyword Search]
        Docs --- RAG
    end
    
    subgraph AgenticWorkflow "Agentic Workflow"
        Agent1[Requirement Analysis Agent]
        Agent2[Solution Planning Agent]
        Agent3[Challenge Planning Agent]
        Agent4[Proposal Generation Agent]
        
        Agent1 -->|Extracted entities| Agent2
        Agent2 -->|Proposed Tech Architecture| Agent3
        Agent3 -->|Challenge Breakdown| Agent4
        
        RAG -.->|Context Enrichment| Agent1
        RAG -.->|Context Enrichment| Agent4
    end
    
    Orchestrator --> Agent1
    Agent4 -->|Final Proposal Data| Orchestrator
    Orchestrator -->|Response| UI
    
    UI -->|Export| PDF[PDF / DOCX Generation]
```

## Component Breakdown

### 1. Web Interface (React/Next.js)
- **Workspace**: Centered around a distraction-free input area.
- **Proposal Viewer**: A structured, professional view of the generated SOW.
- **Knowledge Base Sidebar**: Management of historical context documents.

### 2. Agent Orchestrator
- Orchestrates the sequential execution of agents.
- Manages state and data flow between specialized agents.

### 3. Specialized Agents
- **Requirement Analysis**: Uses NLP to identify scope, constraints, and business value.
- **Solution Planning**: Maps requirements to technical components and stacks.
- **Challenge Planning**: Translates the solution into a Topcoder challenge sequence with durations and types.
- **Proposal Synthesis**: Merges all findings into a professional document structure.

### 4. RAG Engine
- Parses PDF/Docx/Txt files.
- Provides relevant context from past successful projects to improve current proposal quality.
```
