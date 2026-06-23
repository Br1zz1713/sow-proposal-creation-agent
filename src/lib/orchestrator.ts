import { IAgent, ProposalData } from './types';

export class AgentOrchestrator {
  private agents: Map<string, IAgent> = new Map();

  registerAgent(agent: IAgent) {
    this.agents.set(agent.name, agent);
  }

  async runWorkflow(input: string, knowledgeBase?: string[]): Promise<Partial<ProposalData>> {
    const analysisAgent = this.agents.get('RequirementAnalysisAgent');
    const solutionAgent = this.agents.get('SolutionPlanningAgent');
    const challengeAgent = this.agents.get('ChallengePlanningAgent');
    const generationAgent = this.agents.get('ProposalGenerationAgent');

    if (!analysisAgent || !solutionAgent || !challengeAgent || !generationAgent) {
      throw new Error('All agents must be registered');
    }

    console.log('--- Starting Requirement Analysis ---');
    const requirements = await analysisAgent.process({ input, knowledgeBase });

    console.log('--- Starting Solution Planning ---');
    const solution = await solutionAgent.process(requirements);

    console.log('--- Starting Challenge Planning ---');
    const plan = await challengeAgent.process(solution);

    console.log('--- Starting Proposal Generation ---');
    const proposal = await generationAgent.process({ ...requirements, ...solution, ...plan });

    return proposal;
  }
}
