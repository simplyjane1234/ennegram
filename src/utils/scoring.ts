import { AssessmentData } from '../types/assessment';

interface Response {
  id: number;
  value: number;
}

interface ScoringResult {
  scores: Record<string, number>;
  topType: {
    type: string;
    label: string;
    score: number;
    brief: string;
  };
  top3: Array<{
    type: string;
    label: string;
    score: number;
    brief: string;
  }>;
  courses: Array<{
    label: string;
    url: string;
  }>;
}

export function scoreEnneagramQuick10(responses: Response[], config: AssessmentData): ScoringResult {
  const scores = { t1:0,t2:0,t3:0,t4:0,t5:0,t6:0,t7:0,t8:0,t9:0 };
  const byId = Object.fromEntries(config.questions.map(q => [q.id, q]));
  
  for (const { id, value } of responses) {
    const q = byId[id]; 
    if (!q) continue;
    
    if (typeof q.weights === "string") {
      scores[q.weights] += value;
    } else {
      for (const [type, w] of Object.entries(q.weights)) {
        scores[type] += value * (w || 1);
      }
    }
  }
  
  const ranked = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const top3 = ranked.slice(0,3).map(([k,v])=>({ 
    type:k, 
    label:config.types[k], 
    score:v, 
    brief:config.results_brief[k] 
  }));
  
  return {
    scores,
    topType: top3[0],
    top3,
    courses: config.courses_cta
  };
}
