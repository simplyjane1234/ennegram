import React from 'react';
import { Brain, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAssessment } from './hooks/useAssessment';
import { ProgressBar } from './components/ProgressBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsDisplay } from './components/ResultsDisplay';
import { assessmentData } from './data/assessmentData';

function App() {
  const {
    currentQuestion,
    isComplete,
    results,
    handleAnswer,
    nextQuestion,
    previousQuestion,
    restart,
    getCurrentAnswer,
    canProceed,
    totalQuestions
  } = useAssessment();

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
        <ResultsDisplay results={results} onRestart={restart} />
      </div>
    );
  }

  const currentQ = assessmentData.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-6">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{assessmentData.title}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {assessmentData.intro}
          </p>
        </div>

        {/* Progress */}
        <ProgressBar current={currentQuestion + 1} total={totalQuestions} />

        {/* Question */}
        <QuestionCard
          question={currentQ}
          selectedValue={getCurrentAnswer()}
          onAnswer={(value) => handleAnswer(currentQ.id, value)}
          scale={assessmentData.scale}
        />

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className={`inline-flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 shadow-sm hover:shadow-md'
            }`}
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Previous
          </button>

          <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200">
            {currentQuestion + 1} / {totalQuestions}
          </div>

          <button
            onClick={nextQuestion}
            disabled={!canProceed()}
            className={`inline-flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              canProceed()
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentQuestion === totalQuestions - 1 ? 'View Results' : 'Next'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-sm text-gray-500">
          <p>Your responses are {assessmentData.privacy.store_results ? 'saved locally' : 'not stored'} for privacy.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
