import { useDispatch, useSelector } from 'react-redux';
import { Play, RotateCcw, X } from 'lucide-react';
import { hideWelcomeBack } from '../store/slices/uiSlice';
import { resumeInterview, resetInterview } from '../store/slices/interviewSlice';

const WelcomeBackModal = () => {
  const dispatch = useDispatch();
  const { currentCandidate, currentQuestionIndex, questions, isPaused } = useSelector(state => state.interview);

  const handleResumeInterview = () => {
    dispatch(resumeInterview());
    dispatch(hideWelcomeBack());
  };

  const handleStartFresh = () => {
    dispatch(resetInterview());
    dispatch(hideWelcomeBack());
  };

  const handleClose = () => {
    dispatch(hideWelcomeBack());
  };

  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h2>
          <p className="text-gray-600">
            We found an incomplete interview session for <strong>{currentCandidate?.name}</strong>
          </p>
        </div>

        {/* Progress Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-600">
              {currentQuestionIndex + 1} of {questions.length} questions
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div 
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <p className="text-xs text-gray-600">
            {isPaused ? 'Interview was paused' : 'Interview in progress'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleResumeInterview}
            className="w-full flex items-center justify-center px-4 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
          >
            <Play className="w-5 h-5 mr-2" />
            Resume Interview
          </button>
          
          <button
            onClick={handleStartFresh}
            className="w-full flex items-center justify-center px-4 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Start New Interview
          </button>
          
          <button
            onClick={handleClose}
            className="w-full px-4 py-2 text-gray-600 font-medium hover:text-gray-800 transition-colors"
          >
            Continue Later
          </button>
        </div>

        {/* Info Note */}
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Your interview data is saved locally. You can resume anytime or start fresh with a new candidate.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBackModal;
