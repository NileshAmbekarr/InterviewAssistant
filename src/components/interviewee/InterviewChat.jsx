import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Send, Clock, Pause, Play, CheckCircle } from 'lucide-react';
import { 
  submitAnswer, 
  nextQuestion, 
  updateTimeRemaining, 
  timeExpired,
  completeInterview,
  pauseInterview,
  resumeInterview,
  startInterview
} from '../../store/slices/interviewSlice';
import { addCandidate } from '../../store/slices/candidateSlice';
import { setLoading } from '../../store/slices/uiSlice';
import geminiService from '../../services/geminiService';
import Timer from '../common/Timer';
import InterviewComplete from './InterviewComplete';

const InterviewChat = () => {
  const dispatch = useDispatch();
  const { 
    currentCandidate, 
    questions, 
    currentQuestionIndex, 
    answers, 
    isActive, 
    isPaused, 
    timeRemaining,
    totalScore,
    stage 
  } = useSelector(state => state.interview);
  
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const chatEndRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (questions.length === 0 && currentCandidate && stage === 'interview') {
      initializeInterview();
    }
  }, [currentCandidate, questions.length, stage]);

  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const currentQuestion = questions[currentQuestionIndex];
      addMessageToChat('ai', currentQuestion.text, currentQuestion);
    }
  }, [questions, currentQuestionIndex]);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        dispatch(updateTimeRemaining(timeRemaining - 1));
      }, 1000);
    } else if (timeRemaining === 0 && isActive) {
      handleTimeExpired();
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive, timeRemaining]);

  const initializeInterview = async () => {
    try {
      dispatch(setLoading(true));
      
      // Generate questions using Gemini AI
      const generatedQuestions = await geminiService.generateQuestions(currentCandidate);
      
      // Start the interview
      dispatch(startInterview({
        candidate: currentCandidate,
        questions: generatedQuestions
      }));

      // Add welcome message
      addMessageToChat('ai', `Hello ${currentCandidate.name}! Welcome to your technical interview. I'll be asking you 6 questions covering different aspects of full-stack development. Each question has a time limit. Let's begin!`);
      
    } catch (error) {
      console.error('Failed to initialize interview:', error);
      addMessageToChat('ai', "I'm having trouble generating questions. Let me use some standard questions instead.");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const addMessageToChat = (sender, message, questionData = null) => {
    const newMessage = {
      id: Date.now() + Math.random(),
      sender, // 'ai' or 'user'
      message,
      timestamp: new Date(),
      questionData
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    try {
      const currentQuestion = questions[currentQuestionIndex];
      
      // Add user message to chat
      addMessageToChat('user', currentAnswer);
      
      // Score the answer using Gemini AI
      const scoreResult = await geminiService.scoreAnswer(
        currentQuestion.text,
        currentAnswer,
        currentQuestion.difficulty
      );

      // Submit answer to store
      dispatch(submitAnswer({
        answer: currentAnswer,
        score: scoreResult.score
      }));

      // Show AI feedback
      addMessageToChat('ai', `Great! I've recorded your answer. Score: ${scoreResult.score}/100. ${scoreResult.feedback}`);

      // Clear current answer
      setCurrentAnswer('');

      // Move to next question or complete interview
      if (currentQuestionIndex < questions.length - 1) {
        setTimeout(() => {
          dispatch(nextQuestion());
          addMessageToChat('ai', "Let's move on to the next question.");
        }, 2000);
      } else {
        // Interview completed
        setTimeout(() => {
          completeInterviewProcess();
        }, 2000);
      }
      
    } catch (error) {
      console.error('Error submitting answer:', error);
      addMessageToChat('ai', "I'm having trouble processing your answer. Let me give it a default score and continue.");
      
      // Fallback scoring
      dispatch(submitAnswer({
        answer: currentAnswer,
        score: currentAnswer.trim().length > 10 ? 50 : 20
      }));
      
      setCurrentAnswer('');
      
      if (currentQuestionIndex < questions.length - 1) {
        dispatch(nextQuestion());
      } else {
        completeInterviewProcess();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTimeExpired = async () => {
    if (!isActive) return;
    
    dispatch(timeExpired());
    addMessageToChat('ai', "Time's up! Moving to the next question.");
    
    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => {
        dispatch(nextQuestion());
      }, 1500);
    } else {
      setTimeout(() => {
        completeInterviewProcess();
      }, 1500);
    }
  };

  const completeInterviewProcess = async () => {
    try {
      dispatch(setLoading(true));
      
      // Generate final summary
      const summary = await geminiService.generateFinalSummary(
        currentCandidate,
        answers,
        totalScore
      );

      // Complete interview
      dispatch(completeInterview({
        finalScore: totalScore
      }));

      // Add candidate to dashboard
      dispatch(addCandidate({
        name: currentCandidate.name,
        email: currentCandidate.email,
        phone: currentCandidate.phone,
        score: totalScore,
        percentage: Math.round((totalScore / 600) * 100),
        answers: answers,
        summary: summary,
        resumeText: currentCandidate.resumeText,
        fileName: currentCandidate.fileName
      }));

      addMessageToChat('ai', `Interview completed! Your final score is ${totalScore}/600 (${Math.round((totalScore/600)*100)}%). Thank you for your time!`);
      
    } catch (error) {
      console.error('Error completing interview:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handlePauseResume = () => {
    if (isPaused) {
      dispatch(resumeInterview());
    } else {
      dispatch(pauseInterview());
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  if (stage === 'completed') {
    return <InterviewComplete />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Interview Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Technical Interview - {currentCandidate?.name}
            </h2>
            <p className="text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Timer */}
            {currentQuestion && (
              <Timer 
                timeRemaining={timeRemaining}
                totalTime={currentQuestion.timeLimit}
                isActive={isActive && !isPaused}
                difficulty={currentQuestion.difficulty}
              />
            )}
            
            {/* Pause/Resume Button */}
            <button
              onClick={handlePauseResume}
              className={`flex items-center px-3 py-2 rounded-lg font-medium ${
                isPaused 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-yellow-600 hover:bg-yellow-700 text-white'
              }`}
            >
              {isPaused ? (
                <>
                  <Play className="w-4 h-4 mr-1" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 mr-1" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col h-96">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {message.questionData && (
                  <div className="mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      message.questionData.difficulty === 'easy' 
                        ? 'bg-green-100 text-green-800'
                        : message.questionData.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {message.questionData.difficulty.toUpperCase()} • {message.questionData.timeLimit}s
                    </span>
                  </div>
                )}
                <p className="text-sm">{message.message}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-2">
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder={isPaused ? "Interview is paused..." : "Type your answer here..."}
              disabled={isPaused || isSubmitting || !isActive}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows="3"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  handleSubmitAnswer();
                }
              }}
            />
            <button
              onClick={handleSubmitAnswer}
              disabled={!currentAnswer.trim() || isPaused || isSubmitting || !isActive}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-1"></div>
              ) : (
                <Send className="w-4 h-4 mr-1" />
              )}
              Submit
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Press Ctrl+Enter to submit quickly
          </p>
        </div>
      </div>
    </div>
  );
};

export default InterviewChat;
