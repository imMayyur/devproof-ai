export interface SkillScores {
  backend: number;
  frontend: number;
  architecture: number;
  cleanCode: number;
  collaboration: number;
  openSource: number;
  consistency: number;
  devops: number;
  problemSolving: number;
}

export interface DeveloperStrength {
  title: string;
  description: string;
  confidence: "high" | "medium" | "low";
}

export interface RoleRecommendation {
  role: string;
  fit: "strong" | "good" | "moderate";
  reasoning: string;
}

export interface AIReport {
  summary: string;
  seniority: string;
  seniorityConfidence: number;
  strengths: DeveloperStrength[];
  areasForGrowth: string[];
  recommendedRoles: RoleRecommendation[];
  skillScores: SkillScores;
  architectureMaturity: string;
  architectureLevel: "beginner" | "intermediate" | "advanced" | "expert";
  specialization: string;
  collaborationInsight: string;
  consistencyAnalysis: string;
  hiringSignal: "strong_hire" | "hire" | "lean_hire" | "neutral";
  hiringReasoning: string;
  topTechnologies: string[];
}

export interface AIAnalysisState {
  status: "idle" | "loading" | "success" | "error";
  report: AIReport | null;
  error: string | null;
  stage: string;
}
