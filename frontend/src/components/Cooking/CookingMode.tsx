import { Recipe } from '../../types/chat';
import { ChevronLeft, ChevronRight, Pause } from 'lucide-react';

interface CookingModeProps {
  recipe: Recipe;
  currentStep: number;
  onSendMessage: (message: string) => void;
}

export function CookingMode({ recipe, currentStep, onSendMessage }: CookingModeProps) {
  const totalSteps = recipe.instructions.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const handlePrevious = () => {
    if (!isFirstStep) {
      onSendMessage('previous');
    }
  };

  const handleNext = () => {
    if (!isLastStep) {
      onSendMessage('next');
    } else {
      onSendMessage('finish');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Cooking: {recipe.name}
        </h2>
        <div className="text-sm text-gray-600">
          Step {currentStep + 1} of {totalSteps}
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-gray-200 rounded-full h-2 mb-4">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-6">
        <div className="flex items-start">
          <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white text-lg font-bold rounded-full flex items-center justify-center mr-4">
            {currentStep + 1}
          </span>
          <p className="text-gray-800 text-lg leading-relaxed">
            {recipe.instructions[currentStep]}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={isFirstStep}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            isFirstStep
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-500 text-white hover:bg-gray-600'
          }`}
        >
          <ChevronLeft size={20} />
          Previous
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => onSendMessage('repeat')}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
          >
            <Pause size={20} />
            Repeat
          </button>
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          {isLastStep ? 'Finish' : 'Next'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}