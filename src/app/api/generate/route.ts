import { NextRequest, NextResponse } from 'next/server';
import { AgentOrchestrator } from '@/lib/orchestrator';
import { 
  RequirementAnalysisAgent, 
  SolutionPlanningAgent, 
  ChallengePlanningAgent, 
  ProposalGenerationAgent 
} from '@/lib/agents';
import { getRelevantContext } from '@/lib/rag';

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    
    // Fetch relevant context from KB
    const knowledgeBase = await getRelevantContext(input);

    const orchestrator = new AgentOrchestrator();
    orchestrator.registerAgent(new RequirementAnalysisAgent());
    orchestrator.registerAgent(new SolutionPlanningAgent());
    orchestrator.registerAgent(new ChallengePlanningAgent());
    orchestrator.registerAgent(new ProposalGenerationAgent());

    const proposal = await orchestrator.runWorkflow(input, knowledgeBase);

    return NextResponse.json(proposal);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
