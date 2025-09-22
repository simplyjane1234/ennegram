export interface Question {
  id: number;
  text: string;
  weights: string | Record<string, number>;
}

export interface AssessmentData {
  id: string;
  title: string;
  intro: string;
  scale: Array<{
    label: string;
    value: number;
  }>;
  types: Record<string, string>;
  questions: Question[];
  scoring: {
    method: string;
    max_per_type: number;
    tie_break: string;
  };
  results_brief: Record<string, string>;
  courses_cta: Array<{
    label: string;
    url: string;
  }>;
  privacy: {
    store_results: boolean;
    fields_saved: string[];
  };
}

export interface Answer {
  questionId: number;
  value: number;
}

export interface TypeScore {
  type: string;
  name: string;
  score: number;
  percentage: number;
}
