import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTab: 'interviewee', // 'interviewee', 'interviewer'
  showWelcomeBackModal: false,
  isLoading: false,
  notifications: [],
  theme: 'light'
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    
    showWelcomeBack: (state) => {
      state.showWelcomeBackModal = true;
    },
    
    hideWelcomeBack: (state) => {
      state.showWelcomeBackModal = false;
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        ...action.payload
      });
    },
    
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    
    clearNotifications: (state) => {
      state.notifications = [];
    },
    
    setTheme: (state, action) => {
      state.theme = action.payload;
    }
  }
});

export const {
  setActiveTab,
  showWelcomeBack,
  hideWelcomeBack,
  setLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  setTheme
} = uiSlice.actions;

export default uiSlice.reducer;
