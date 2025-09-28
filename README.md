# AI-Powered Interview Assistant

A modern React application that provides an intelligent interview experience powered by Google's Gemini AI. The application features two main interfaces: one for candidates to take interviews and another for interviewers to review candidate performance.

## Features

### 🎯 **Interviewee Experience**
- **Resume Upload**: Supports PDF and DOCX file formats
- **Automatic Information Extraction**: Extracts name, email, and phone number from resumes
- **Smart Information Collection**: Prompts for missing information before starting the interview
- **AI-Generated Questions**: 6 technical questions tailored to full-stack development (React/Node.js)
- **Timed Interview**: Progressive difficulty with time limits (Easy: 20s, Medium: 60s, Hard: 120s)
- **Real-time Timer**: Visual countdown timer with difficulty indicators
- **Pause/Resume**: Ability to pause and resume interviews
- **AI Scoring**: Intelligent scoring of answers using Gemini AI (0-100 scale)

### 📊 **Interviewer Dashboard**
- **Candidate Management**: View all completed interviews in one place
- **Advanced Search & Filtering**: Search by name, email, or phone number
- **Sorting Options**: Sort by score, name, date, or percentage
- **Detailed Performance Analysis**: Question-by-question breakdown with scores and timing
- **AI-Generated Summaries**: Comprehensive analysis including strengths, weaknesses, and recommendations
- **Technical Skills Assessment**: AI evaluation of React, Node.js, JavaScript, and problem-solving skills
- **Export Functionality**: Export candidate data to CSV format
- **Data Management**: Delete individual candidates or clear all data

### 💾 **Data Persistence**
- **Local Storage**: All data persists locally using Redux Persist
- **Session Recovery**: Welcome back modal for incomplete interviews
- **No Data Loss**: Resume from exactly where you left off

## Technology Stack

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
