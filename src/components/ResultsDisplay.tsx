import React from 'react';
import { TypeScore } from '../types/assessment';
import { assessmentData } from '../data/assessmentData';
import { ExternalLink, RotateCcw, Trophy, Medal, Award } from 'lucide-react';

interface ResultsDisplayProps {
  results: TypeScore[];
  onRestart: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onRestart }) => {
  const topThree = results.slice(0, 3);
  const [primary, secondary, tertiary] = topThree;

  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 1: return <Medal className="w-6 h-6 text-gray-400" />;
      case 2: return <Award className="w-6 h-6 text-amber-600" />;
      default: return null;
    }
  };

  const getGradient = (index: number) => {
    switch (index) {
      case 0: return 'from-yellow-400 to-orange-500';
      case 1: return 'from-gray-300 to-gray-500';
      case 2: return 'from-amber-400 to-amber-600';
      default: return 'from-gray-200 to-gray-400';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mb-6">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Enneagram Results</h2>
        <p className="text-gray-600 text-lg">Based on your responses, here are your top personality types</p>
      </div>

      {/* Primary Result */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white mb-8 shadow-xl">
        <div className="flex items-center mb-4">
          <Trophy className="w-8 h-8 text-yellow-300 mr-3" />
          <h3 className="text-2xl font-bold">Your Primary Type</h3>
        </div>
        <h4 className="text-3xl font-bold mb-4">{primary.name}</h4>
        <p className="text-lg opacity-90 mb-4">
          {assessmentData.results_brief[primary.type.toLowerCase()]}
        </p>
        <div className="bg-white/20 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Confidence Score</span>
            <span className="text-2xl font-bold">{primary.percentage}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${primary.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Top 3 Results */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {topThree.map((result, index) => (
          <div key={result.type} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {getIcon(index)}
                <span className="ml-2 font-semibold text-gray-600">
                  {index === 0 ? '1st' : index === 1 ? '2nd' : '3rd'}
                </span>
              </div>
              <span className="text-2xl font-bold text-gray-800">{result.percentage}%</span>
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">{result.name}</h4>
            <p className="text-sm text-gray-600 mb-4">
              {assessmentData.results_brief[result.type.toLowerCase()]}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`bg-gradient-to-r ${getGradient(index)} h-2 rounded-full transition-all duration-1000 ease-out`}
                style={{ width: `${result.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Learning Resources */}
      <div className="bg-gray-50 rounded-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Continue Your Journey</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {assessmentData.courses_cta.map((course, index) => (
            <a
              key={index}
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all duration-200 group"
            >
              <span className="font-medium text-gray-800 group-hover:text-indigo-600">
                {course.label}
              </span>
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
            </a>
          ))}
        </div>
      </div>

      {/* Restart Button */}
      <div className="text-center">
        <button
          onClick={onRestart}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Take Assessment Again
        </button>
      </div>
    </div>
  );
};
