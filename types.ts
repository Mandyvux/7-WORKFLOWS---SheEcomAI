import { LucideIcon } from 'lucide-react';

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface WorkflowDetail {
  roi: string; // e.g. "Tiết kiệm 5h/tuần"
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tools: string[]; // e.g. ["n8n", "OpenAI", "Sheets"]
  logic: string[]; // Detailed logic steps for flowchart
  proTip: string;
  exampleInput: string; // New: Real world example input
  exampleOutput: string; // New: Real world example output
}

export interface Workflow {
  id: number;
  title: string;
  shortDesc: string;
  icon: LucideIcon;
  steps: WorkflowStep[];
  goal: string;
  trigger: string;
  jsonTemplate: string; // The JSON string for n8n
  imageUrl: string;
  detailedContent: WorkflowDetail; // New expert content
}

export interface AI_Prompt {
  title: string;
  content: string;
}

export interface DayPlan {
  day: number;
  task: string;
  result: string;
}