import { ArrowLeft, Mail, Phone, FileText, Clock, Target, CheckCircle, AlertCircle } from 'lucide-react';

const CandidateDetail = ({ candidate, onBack }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRecommendationColor = (recommendation) => {
    switch (recommendation) {
      case 'Hire':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Consider':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Reject':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{candidate.name}</h2>
          <p className="text-gray-600">Interview Details & Performance Review</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Candidate Info & Summary */}
        <div className="lg:col-span-1 space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-gray-400 mr-3" />
                <span className="text-sm text-gray-600">{candidate.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-gray-400 mr-3" />
                <span className="text-sm text-gray-600">{candidate.phone}</span>
              </div>
              {candidate.fileName && (
                <div className="flex items-center">
                  <FileText className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-sm text-gray-600">{candidate.fileName}</span>
                </div>
              )}
            </div>
          </div>

          {/* Score Overview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Overview</h3>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {candidate.score}/600
              </div>
              <div className={`text-2xl font-semibold ${getScoreColor(candidate.percentage)}`}>
                {candidate.percentage}%
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div 
                className={`h-3 rounded-full transition-all duration-1000 ${
                  candidate.percentage >= 80 ? 'bg-green-500' :
                  candidate.percentage >= 60 ? 'bg-blue-500' :
                  candidate.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${candidate.percentage}%` }}
              ></div>
            </div>

            <div className="text-center">
              <span className="text-sm text-gray-600">
                Completed on {new Date(candidate.completedAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* AI Recommendation */}
          {candidate.summary && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendation</h3>
              
              <div className={`inline-flex items-center px-4 py-2 rounded-lg border font-medium mb-4 ${getRecommendationColor(candidate.summary.recommendation)}`}>
                {candidate.summary.recommendation === 'Hire' && <CheckCircle className="w-4 h-4 mr-2" />}
                {candidate.summary.recommendation === 'Consider' && <AlertCircle className="w-4 h-4 mr-2" />}
                {candidate.summary.recommendation === 'Reject' && <Target className="w-4 h-4 mr-2" />}
                {candidate.summary.recommendation || 'Pending'}
              </div>

              {candidate.summary.comments && (
                <p className="text-sm text-gray-600 mb-4">
                  {candidate.summary.comments}
                </p>
              )}

              {candidate.summary.nextSteps && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-800">
                    <strong>Next Steps:</strong> {candidate.summary.nextSteps}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Technical Skills Assessment */}
          {candidate.summary?.technicalSkills && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Skills</h3>
              <div className="space-y-3">
                {Object.entries(candidate.summary.technicalSkills).map(([skill, level]) => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {skill.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      level === 'Strong' ? 'bg-green-100 text-green-800' :
                      level === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Detailed Performance */}
        <div className="lg:col-span-2 space-y-6">
          {/* Question-by-Question Breakdown */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Question Analysis</h3>
            
            <div className="space-y-6">
              {candidate.answers?.map((answer, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-gray-900">
                        Question {index + 1}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(answer.difficulty)}`}>
                        {answer.difficulty}
                      </span>
                      {answer.timeExpired && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                          Time Expired
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="text-sm">
                          {Math.round((answer.timeTaken || 0) / 1000)}s
                        </span>
                      </div>
                      <div className={`text-lg font-bold ${getScoreColor(answer.score)}`}>
                        {answer.score}/100
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Question:</h4>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                      {answer.question}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Answer:</h4>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      {answer.answer ? (
                        <p className="text-gray-700 whitespace-pre-wrap">
                          {answer.answer}
                        </p>
                      ) : (
                        <p className="text-gray-500 italic">
                          {answer.timeExpired ? 'No answer provided (time expired)' : 'No answer provided'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Areas for Improvement */}
          {candidate.summary && (candidate.summary.strengths?.length > 0 || candidate.summary.weaknesses?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              {candidate.summary.strengths?.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Strengths
                  </h3>
                  <ul className="space-y-2">
                    {candidate.summary.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Areas for Improvement */}
              {candidate.summary.weaknesses?.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Areas for Improvement
                  </h3>
                  <ul className="space-y-2">
                    {candidate.summary.weaknesses.map((weakness, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <Target className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Resume Text (if available) */}
          {candidate.resumeText && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Resume Content
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                  {candidate.resumeText.slice(0, 2000)}
                  {candidate.resumeText.length > 2000 && '...'}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDetail;
