import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentCandidate: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  isActive: false,
  isPaused: false,
  timeRemaining: 0,
  difficulty: 'easy', // 'easy', 'medium', 'hard'
  totalScore: 0,
  questionStartTime: null,
  interviewStartTime: null,
  stage: 'upload' // 'upload', 'info-collection', 'interview', 'completed'
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    startInterview: (state, action) => {
      state.currentCandidate = action.payload.candidate;
      state.questions = action.payload.questions;
      state.currentQuestionIndex = 0;
      state.answers = [];
      state.isActive = true;
      state.isPaused = false;
      state.stage = 'interview';
      state.interviewStartTime = Date.now();
      state.questionStartTime = Date.now();
      state.timeRemaining = action.payload.questions[0]?.timeLimit || 20;
    },
    
    pauseInterview: (state) => {
      state.isPaused = true;
      state.isActive = false;
    },
    
    resumeInterview: (state) => {
      state.isPaused = false;
      state.isActive = true;
      state.questionStartTime = Date.now();
    },
    
    submitAnswer: (state, action) => {
      const currentQuestion = state.questions[state.currentQuestionIndex];
      const timeTaken = Date.now() - state.questionStartTime;
      
      state.answers.push({
        questionId: currentQuestion.id,
        question: currentQuestion.text,
        answer: action.payload.answer,
        timeTaken,
        score: action.payload.score || 0,
        difficulty: currentQuestion.difficulty
      });
      
      state.totalScore += action.payload.score || 0;
    },
    
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1;
        state.questionStartTime = Date.now();
        const nextQuestion = state.questions[state.currentQuestionIndex];
        state.timeRemaining = nextQuestion.timeLimit;
        state.difficulty = nextQuestion.difficulty;
      } else {
        state.isActive = false;
        state.stage = 'completed';
      }
    },
    
    updateTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload;
    },
    
    timeExpired: (state) => {
      // Auto-submit empty answer when time expires
      const currentQuestion = state.questions[state.currentQuestionIndex];
      state.answers.push({
        questionId: currentQuestion.id,
        question: currentQuestion.text,
        answer: '',
        timeTaken: currentQuestion.timeLimit * 1000,
        score: 0,
        difficulty: currentQuestion.difficulty,
        timeExpired: true
      });
    },
    
    completeInterview: (state, action) => {
      state.isActive = false;
      state.stage = 'completed';
      state.totalScore = action.payload.finalScore;
    },
    
    resetInterview: (state) => {
      return initialState;
    },
    
    setStage: (state, action) => {
      state.stage = action.payload;
    },
    
    setCurrentCandidate: (state, action) => {
      state.currentCandidate = action.payload;
    },
    
    updateCandidateInfo: (state, action) => {
      if (state.currentCandidate) {
        state.currentCandidate = { ...state.currentCandidate, ...action.payload };
      }
    }
  }
});

export const {
  startInterview,
  pauseInterview,
  resumeInterview,
  submitAnswer,
  nextQuestion,
  updateTimeRemaining,
  timeExpired,
  completeInterview,
  resetInterview,
  setStage,
  setCurrentCandidate,
  updateCandidateInfo
} = interviewSlice.actions;

export default interviewSlice.reducer;
