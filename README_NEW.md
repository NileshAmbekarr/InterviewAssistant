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

- **Frontend**: React 19 + Vite
- **State Management**: Redux Toolkit + Redux Persist
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini AI
- **Resume Parsing**: pdf-parse + mammoth
- **File Upload**: react-dropzone
- **Icons**: Lucide React

## Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
```
Add your Gemini API key to the `.env` file:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to `http://localhost:5173`

## Usage Guide

### For Candidates (Interviewee Tab)

1. **Upload Resume**: Drag and drop your PDF or DOCX resume
2. **Verify Information**: Complete any missing contact information
3. **Take Interview**: Answer 6 progressively difficult questions within time limits
4. **View Results**: See your final score and AI-generated feedback

### For Interviewers (Dashboard Tab)

1. **View Candidates**: See all completed interviews with scores and recommendations
2. **Search & Filter**: Find specific candidates or sort by various criteria
3. **Detailed Analysis**: Click on any candidate to view comprehensive performance analysis
4. **Export Data**: Download candidate information as CSV
5. **Manage Data**: Delete individual records or clear all data

## Interview Structure

The AI generates 6 questions following this pattern:
- **Questions 1-2**: Easy difficulty (20 seconds each)
- **Questions 3-4**: Medium difficulty (60 seconds each)  
- **Questions 5-6**: Hard difficulty (120 seconds each)

Topics covered include:
- React fundamentals and hooks
- JavaScript concepts
- Node.js and Express
- Database design
- API development
- Performance optimization
- Problem-solving scenarios

## AI Scoring System

Each answer is evaluated on:
- **Technical Accuracy** (40%)
- **Completeness** (30%)
- **Communication Clarity** (20%)
- **Problem-solving Approach** (10%)

**Scoring Scale**:
- 81-100: Excellent
- 61-80: Good  
- 41-60: Average
- 0-40: Needs Improvement

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Troubleshooting

### Common Issues

1. **Gemini API Errors**: Ensure your API key is valid and has sufficient quota
2. **Resume Parsing Fails**: Check file format (PDF/DOCX) and ensure file isn't corrupted
3. **Timer Issues**: Make sure your browser allows JavaScript timers to run
4. **Data Not Persisting**: Check browser storage permissions

### Fallback Behavior

The application includes robust fallback mechanisms:
- **Offline Question Set**: Pre-defined questions if AI generation fails
- **Default Scoring**: Basic scoring system if AI scoring is unavailable  
- **Error Handling**: Graceful degradation with user-friendly error messages

## Data Privacy & Security

- **Local Storage Only**: No data is sent to external servers (except Gemini AI for processing)
- **API Key Security**: Gemini API key should be kept secure and not shared
- **Resume Content**: Parsed resume text is stored locally for interviewer review
- **Data Control**: Users have full control to delete all data at any time

---

**Note**: This application requires a valid Gemini API key to function properly. The AI features will not work without proper API configuration.
