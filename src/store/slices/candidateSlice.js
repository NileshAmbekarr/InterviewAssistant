import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  candidates: [],
  searchTerm: '',
  sortBy: 'score', // 'score', 'name', 'date', 'email'
  sortOrder: 'desc' // 'asc', 'desc'
};

const candidateSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      const newCandidate = {
        id: Date.now().toString(),
        ...action.payload,
        completedAt: Date.now(),
        status: 'completed'
      };
      state.candidates.push(newCandidate);
    },
    
    updateCandidate: (state, action) => {
      const { id, ...updates } = action.payload;
      const candidateIndex = state.candidates.findIndex(c => c.id === id);
      if (candidateIndex !== -1) {
        state.candidates[candidateIndex] = { ...state.candidates[candidateIndex], ...updates };
      }
    },
    
    deleteCandidate: (state, action) => {
      state.candidates = state.candidates.filter(c => c.id !== action.payload);
    },
    
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    
    clearAllCandidates: (state) => {
      state.candidates = [];
    }
  }
});

export const {
  addCandidate,
  updateCandidate,
  deleteCandidate,
  setSearchTerm,
  setSortBy,
  setSortOrder,
  clearAllCandidates
} = candidateSlice.actions;

export default candidateSlice.reducer;
