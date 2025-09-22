import { useState, useCallback } from 'react';
import { Answer, TypeScore } from '../types/assessment';
import { assessmentData } from '../data/assessmentData';
import { scoreEnneagramQuick10 } from '../utils/scoring';

export const useAssessment = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<TypeScore[]>([]);

  const handleAnswer = useCallback((questionId: number, value: number) => {
    setAnswers(prev => {
      const existing = prev.find(a => a.questionId === questionId);
      if (existing) {
        return prev.map(a => a.questionId === questionId ? { ...a, value } : a);
      }
      return [...prev, { questionId, value }];
    });
  }, []);

  const nextQuestion = useCallback(() => {
    if (currentQuestion < assessmentData.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  }, [currentQuestion]);

  const previousQuestion = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const calculateResults = useCallback(() => {
    // Convert answers to the format expected by the scoring function
    const responses = answers.map(answer => ({
      id: answer.questionId,
      value: answer.value
    }));

    // Use the provided scoring function
    const scoringResult = scoreEnneagramQuick10(responses, assessmentData);

    // Convert to TypeScore format for the UI
    const sortedResults: TypeScore[] = scoringResult.top3.map(result => ({
      type: result.type,
      name: result.label,
      score: result.score,
      percentage: Math.round((result.score / assessmentData.scoring.max_per_type) * 100)
    }));

    setResults(sortedResults);
    setIsComplete(true);

    // Store results if privacy settings allow
    if (assessmentData.privacy.store_results) {
      const resultData = {
        timestamp: new Date().toISOString(),
        top_type: scoringResult.topType.type,
        second_type: scoringResult.top3[1]?.type,
        third_type: scoringResult.top3[2]?.type,
        raw_scores: scoringResult.scores
      };
      localStorage.setItem('enneagram_results', JSON.stringify(resultData));
    }
  }, [answers]);

  const restart = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers([]);
    setIsComplete(false);
    setResults([]);
  }, []);

  const getCurrentAnswer = useCallback(() => {
    const currentQ = assessmentData.questions[currentQuestion];
    return answers.find(a => a.questionId === currentQ.id)?.value || null;
  }, [answers, currentQuestion]);

  const canProceed = useCallback(() => {
    return getCurrentAnswer() !== null;
  }, [getCurrentAnswer]);

  return {
    currentQuestion,
    answers,
    isComplete,
    results,
    handleAnswer,
    nextQuestion,
    previousQuestion,
    restart,
    getCurrentAnswer,
    canProceed,
    totalQuestions: assessmentData.questions.length
  };
};
