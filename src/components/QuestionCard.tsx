import React from 'react';
import { Question } from '../types/assessment';

interface QuestionCardProps {
  question: Question;
  selectedValue: number | null;
  onAnswer: (value: number) => void;
  scale: Array<{ label: string; value: number }>;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedValue,
  onAnswer,
  scale
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
        {question.text}
      </h3>
      
      <div className="space-y-3">
        {scale.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left flex items-center justify-between group hover:shadow-md ${
              selectedValue === option.value
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
            }`}
          >
            <span className="font-medium">{option.label}</span>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedValue === option.value
                ? 'border-indigo-500 bg-indigo-500'
                : 'border-gray-300 group-hover:border-indigo-400'
            }`}>
              {selectedValue === option.value && (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
