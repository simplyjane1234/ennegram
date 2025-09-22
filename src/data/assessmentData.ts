import { AssessmentData } from '../types/assessment';

export const assessmentData: AssessmentData = {
  "id": "enneagram_quick_10q_v1",
  "title": "Enneagram Quick Screen (10Q)",
  "intro": "Answer honestly on a 5-point scale. This is a quick screen—use it to get a likely type and a top-3 short list.",
  "scale": [
    {"label": "Strongly Disagree", "value": 1},
    {"label": "Disagree", "value": 2},
    {"label": "Neutral", "value": 3},
    {"label": "Agree", "value": 4},
    {"label": "Strongly Agree", "value": 5}
  ],
  "types": {
    "t1": "Type 1 – Reformer",
    "t2": "Type 2 – Helper",
    "t3": "Type 3 – Achiever",
    "t4": "Type 4 – Individualist",
    "t5": "Type 5 – Investigator",
    "t6": "Type 6 – Loyalist",
    "t7": "Type 7 – Enthusiast",
    "t8": "Type 8 – Challenger",
    "t9": "Type 9 – Peacemaker"
  },
  "questions": [
    {"id": 1, "text": "I hold myself (and my work) to very high standards.", "weights": "t1"},
    {"id": 2, "text": "I focus on supporting others and anticipate their needs.", "weights": "t2"},
    {"id": 3, "text": "Achievement and recognition strongly motivate me.", "weights": "t3"},
    {"id": 4, "text": "I value being authentic and different, even if it sets me apart.", "weights": "t4"},
    {"id": 5, "text": "I conserve energy, value knowledge, and need plenty of private time.", "weights": "t5"},
    {"id": 6, "text": "I scan for risks and prefer clear guidance or trusted systems.", "weights": "t6"},
    {"id": 7, "text": "I seek variety and new experiences; I dislike feeling limited.", "weights": "t7"},
    {"id": 8, "text": "I'm direct, protective, and comfortable taking charge.", "weights": "t8"},
    {"id": 9, "text": "I avoid conflict and prefer harmony and steadiness.", "weights": "t9"},
    {
      "id": 10,
      "text": "I relate most to thinking my way through life—planning, analyzing, and anticipating.",
      "weights": {"t5": 1, "t6": 1, "t7": 1}
    }
  ],
  "scoring": {
    "method": "sum_by_type",
    "max_per_type": 10, 
    "tie_break": "show_top_3"
  },
  "results_brief": {
    "t1": "Principled improver; watch for rigidity. Practice self-compassion.",
    "t2": "Supportive connector; watch for over-giving. Practice boundaries.",
    "t3": "Efficient achiever; watch for image-drift. Anchor in values.",
    "t4": "Authentic individualist; watch for comparison. Create before you compare.",
    "t5": "Analytical observer; watch for over-withdrawing. Share drafts early.",
    "t6": "Loyal guardian; watch for doubt loops. Test assumptions in reality.",
    "t7": "Enthusiastic optimist; watch for over-commitment. Finish before starting.",
    "t8": "Protective leader; watch for excess intensity. Practice calibrated vulnerability.",
    "t9": "Steady harmonizer; watch for inertia. State preferences early."
  },
  "courses_cta": [
    {"label": "The Enneagram Institute (All Types)", "url": "https://www.enneagraminstitute.com/"},
    {"label": "Truity – Enneagram Courses", "url": "https://www.truity.com/enneagram/courses"},
    {"label": "Personality Path – Enneagram Course", "url": "https://personalitypath.com/enneagram-course/"}
  ],
  "privacy": {
    "store_results": true,
    "fields_saved": ["timestamp", "top_type", "second_type", "third_type", "raw_scores"]
  }
};
