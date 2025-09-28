import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle, RotateCcw, BarChart3, Clock, Target } from 'lucide-react';
import { resetInterview } from '../../store/slices/interviewSlice';
import { setActiveTab } from '../../store/slices/uiSlice';

const InterviewComplete = () => {
  const dispatch = useDispatch();
  const { currentCandidate, answers, totalScore } = useSelector(state => state.interview);
  const { candidates } = useSelector(state => state.candidates);
  
  // Find the latest candidate record (this interview)
  const candidateRecord = candidates.find(c => 
    c.email === currentCandidate?.email && 
    c.name === currentCandidate?.name
  );

  const percentage = Math.round((totalScore / 600) * 100);
  
  const getPerformanceColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50';
    if (percentage >= 60) return 'text-blue-600 bg-blue-50';
    if (percentage >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getPerformanceLabel = (percentage) => {
    if (percentage >= 80) return 'Excellent';
    if (percentage >= 60) return 'Good';
    if (percentage >= 40) return 'Average';
    return 'Needs Improvement';
  };

  const handleStartNewInterview = () => {
    dispatch(resetInterview());
  };

  const handleViewDashboard = () => {
    dispatch(setActiveTab('interviewer'));
  };

  const averageScore = answers.length > 0 ? totalScore / answers.length : 0;
  const totalTime = answers.reduce((sum, answer) => sum + (answer.timeTaken || 0), 0);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Completion Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Interview Completed!
        </h2>
        <p className="text-lg text-gray-600">
          Thank you {currentCandidate?.name}, your responses have been recorded and evaluated.
        </p>
      </div>

      {/* Score Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        <div className="text-center mb-6">
          <div className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-semibold ${getPerformanceColor(percentage)}`}>
            <Target className="w-5 h-5 mr-2" />
            {getPerformanceLabel(percentage)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Total Score */}
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {totalScore}/600
            </div>
            <div className="text-2xl font-semibold text-primary-600 mb-2">
              {percentage}%
            </div>
            <p className="text-gray-600">Overall Score</p>
          </div>

          {/* Average per Question */}
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {Math.round(averageScore)}/100
            </div>
            <div className="text-lg text-gray-600 mb-2">
              Average
            </div>
            <p className="text-gray-600">Per Question</p>
          </div>

          {/* Total Time */}
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {Math.round(totalTime / 60000)}m
            </div>
            <div className="text-lg text-gray-600 mb-2">
              {Math.round((totalTime % 60000) / 1000)}s
            </div>
            <p className="text-gray-600">Total Time</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
          <div 
            className={`h-4 rounded-full transition-all duration-1000 ${
              percentage >= 80 ? 'bg-green-500' :
              percentage >= 60 ? 'bg-blue-500' :
              percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Question Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          Question Breakdown
        </h3>
        
        <div className="space-y-4">
          {answers.map((answer, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-gray-900">Question {index + 1}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    answer.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    answer.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {answer.difficulty}
                  </span>
                  {answer.timeExpired && (
                    <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                      Time Expired
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate max-w-md">
                  {answer.question}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="text-sm">
                    {Math.round((answer.timeTaken || 0) / 1000)}s
                  </span>
                </div>
                <div className={`text-lg font-semibold ${
                  answer.score >= 80 ? 'text-green-600' :
                  answer.score >= 60 ? 'text-blue-600' :
                  answer.score >= 40 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {answer.score}/100
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Summary */}
      {candidateRecord?.summary && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            AI Performance Summary
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            {candidateRecord.summary.strengths?.length > 0 && (
              <div>
                <h4 className="font-medium text-green-800 mb-2">Strengths</h4>
                <ul className="space-y-1">
                  {candidateRecord.summary.strengths.map((strength, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Areas for Improvement */}
            {candidateRecord.summary.weaknesses?.length > 0 && (
              <div>
                <h4 className="font-medium text-red-800 mb-2">Areas for Improvement</h4>
                <ul className="space-y-1">
                  {candidateRecord.summary.weaknesses.map((weakness, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <Target className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Recommendation */}
          {candidateRecord.summary.recommendation && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-800">
                <strong>Recommendation:</strong> {candidateRecord.summary.recommendation}
              </p>
              {candidateRecord.summary.comments && (
                <p className="text-sm text-gray-600 mt-2">
                  {candidateRecord.summary.comments}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleStartNewInterview}
          className="flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Start New Interview
        </button>
        
        <button
          onClick={handleViewDashboard}
          className="flex items-center justify-center px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          <BarChart3 className="w-5 h-5 mr-2" />
          View Dashboard
        </button>
      </div>
    </div>
  );
};

export default InterviewComplete;
