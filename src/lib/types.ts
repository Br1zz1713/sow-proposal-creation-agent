export type ProjectPhase = {
  phase: string;
  activity: string;
  duration: string;
};

export type Challenge = {
  phase: string;
  challenge: string;
  type: string;
  duration: string;
};

export type Role = {
  role: string;
  responsibility: string;
};

export type Risk = {
  risk: string;
  mitigation: string;
};

export type ProposalData = {
  executiveSummary: {
    clientProblem: string;
    proposedSolution: string;
    expectedBusinessValue: string;
  };
  projectOverview: {
    background: string;
    objectives: string[];
    outcomes: string[];
  };
  scopeOfWork: {
    inScope: string[];
    outOfScope: string[];
  };
  technicalApproach: {
    architecture: string;
    techStack: string[];
    components: { name: string; description: string }[];
  };
  deliverables: string[];
  timeline: ProjectPhase[];
  challengeStructure: Challenge[];
  teamStructure: Role[];
  assumptions: string[];
  risks: Risk[];
  previousExperience: { title: string; description: string }[];
};

export interface IAgent {
  name: string;
  process(input: any, context?: any): Promise<any>;
}
