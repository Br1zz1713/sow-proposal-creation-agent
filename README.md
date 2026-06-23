# SOW & Proposal Creation Agent - Topcoder Challenge

An advanced, AI-powered multi-agent orchestrator designed to automatically analyze unstructured RFPs, meeting notes, or project transcripts and generate structured, enterprise-ready **Statements of Work (SOWs)** and Topcoder challenge delivery proposals.

Developed during a 48-hour Topcoder hackathon, this system helps sales engineers, solution architects, and project managers bypass hours of manual drafting. It produces highly formatted Word (.docx) and PDF proposals complete with architecture plans, resource breakdowns, timelines, and Topcoder-specific challenge configurations.

---

## 🚀 Key Features

* **Multi-Agent Pipeline**: Specialized agents collaborate sequentially to process requirements, design tech solutions, schedule contests, and write proposals.
* **Smart RAG (Retrieval-Augmented Generation)**: Uses past successful proposals and corporate templates as reference material to match standard style and guidelines.
* **Modern Premium Interface**: Responsive web UI featuring a dark glassmorphic design, split-screen editor (input specs on the left, agent workspace/render on the right), and live status logs.
* **Enterprise Exports**: Instant downloads of professional Word documents (`.docx`) and high-fidelity PDF documents (`.pdf`), pre-styled and ready for client delivery.
* **Dockerized Execution**: Ready to run out-of-the-box in isolated environments using Docker & Docker Compose.

---

## 🛠 Tech Stack

* **Frontend**: Next.js 14 (App Router), React, Tailwind CSS (Glassmorphism design tokens), Lucide React (Icons).
* **Backend**: Node.js, Express, `pdf-parse` (Extracting text from RFP PDFs), `mammoth` (DOCX parsing).
* **Document Engine**: `@react-pdf/renderer` (On-the-fly PDF compilation), `docx` (Programmatic XML generation for Microsoft Word documents).
* **AI Orchestration**: Custom prompt templating and sequential execution loop using state-of-the-art LLMs (Gemini / Claude / OpenAI).

---

## 🧠 Multi-Agent Pipeline Architecture

The system uses a sequential agentic flow where each agent is responsible for one specific aspect of the SOW pipeline, passing structured JSON payloads to the next stage:

```mermaid
graph TD
    A[Unstructured RFP / Transcript] --> B[Requirement Analysis Agent]
    B -->|Structured Requirements JSON| C[Solution Planning Agent]
    C -->|Architecture & Tech Stack JSON| D[Challenge Planning Agent]
    D -->|Challenge Breakdown & Timeline JSON| E[Proposal Generation Agent]
    E -->|Complete Draft Proposal JSON| F[Export Engine]
    F -->|Word Export| G[docx document]
    F -->|PDF Export| H[pdf document]
    
    style A fill:#1e1e2f,stroke:#6c5ce7,stroke-width:2px,color:#fff
    style G fill:#2b3e50,stroke:#2b579a,stroke-width:2px,color:#fff
    style H fill:#2b3e50,stroke:#b52b27,stroke-width:2px,color:#fff
```

### 1. Requirement Analysis Agent
Extracts core information from unstructured text:
* Client objectives and problem statement.
* Functional & non-functional requirements.
* Key system constraints (e.g., cloud-only, legacy database support).

### 2. Solution Planning Agent
Acts as a virtual Solution Architect:
* Designs high-level system architecture based on requirements.
* Proposes a modern, optimal technology stack.
* Outlines individual microservices and backend components.

### 3. Challenge Planning Agent
Translates architecture components into Topcoder challenge blueprints:
* Generates a timeline of contests (Architecture, Design, Frontend, Backend).
* Formulates challenge durations, dependencies, and delivery formats.
* Prepares budget templates for the crowd contest.

### 4. Proposal Generation Agent
Combines all previous outputs into a formal proposal:
* Formulates executive summaries and business value propositions.
* Defines the explicit Scope of Work (In-Scope and Out-of-Scope items).
* Documents risks, assumptions, mitigation strategies, and team structures.

---

## 📂 Project Structure

```text
├── DOCS/                        # Reference documentation & architecture diagrams
├── data/
│   └── knowledge/               # Vector storage/RAG files (examples of previous SOWs)
├── src/
│   ├── app/                     # Next.js Pages, API Routing & Handlers
│   ├── components/              # React UI components (Glassmorphism layout, viewer)
│   ├── lib/                     # Core business logic
│   │   ├── agents.ts            # Individual Agent definitions & prompts
│   │   ├── orchestrator.ts      # Agent Execution Loop
│   │   ├── parser.ts            # PDF/Docx text extractors
│   │   ├── rag.ts               # Retrieval-Augmented Generation engine
│   │   ├── exporter.ts          # PDF/Word generation tools
│   │   └── types.ts             # TypeScript definitions
│   └── styles/                  # Global CSS and Tailwind variables
├── Dockerfile                   # Single container build config
└── docker-compose.yml           # Multicontainer setup configurations
```

---

## ⚙️ Installation & Setup

### Requirements
* Node.js `18.x` or higher
* npm or yarn
* Docker & Docker Compose (optional, for containerized run)

### 1. Local Development Setup
1. Clone this repository to your local machine.
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 2. Running inside Docker
To build and run the application in an isolated container environment:
```bash
docker-compose up --build
```
The server will start up, and the application will be accessible at [http://localhost:3000](http://localhost:3000).

---

## 📄 License

This project is licensed under the MIT License.
