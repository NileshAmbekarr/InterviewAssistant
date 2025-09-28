import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiService {
  constructor() {
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!this.apiKey) {
      console.error('GEMINI API KEY not found. Please add VITE_GEMINI_API_KEY to your .env file');
    }
    this.genAI = new GoogleGenerativeAI(this.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-pro" });
  }

  async generateQuestions(candidateInfo) {
    try {
      const prompt = `
        Generate 6 technical interview questions for a Full Stack Developer (React/Node.js) position.
        
        Candidate Info:
        - Name: ${candidateInfo.name}
        - Email: ${candidateInfo.email}
        - Phone: ${candidateInfo.phone}
        
        Please provide exactly 6 questions with the following distribution:
        - 2 Easy questions (20 seconds each)
        - 2 Medium questions (60 seconds each) 
        - 2 Hard questions (120 seconds each)
        
        Return the response as a JSON array with this exact format:
        [
          {
            "id": 1,
            "text": "Question text here",
            "difficulty": "easy",
            "timeLimit": 20,
            "expectedAnswer": "Brief expected answer",
            "category": "React/JavaScript/Node.js/General"
          }
        ]
        
        Make sure questions are practical, relevant to full-stack development, and progressively more challenging.
        Focus on React, Node.js, JavaScript, databases, APIs, and general programming concepts.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean and parse JSON response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('Invalid response format from Gemini');
      }
      
      const questions = JSON.parse(jsonMatch[0]);
      
      // Validate and ensure correct structure
      const validatedQuestions = questions.map((q, index) => ({
        id: q.id || index + 1,
        text: q.text || `Question ${index + 1}`,
        difficulty: q.difficulty || (index < 2 ? 'easy' : index < 4 ? 'medium' : 'hard'),
        timeLimit: q.timeLimit || (index < 2 ? 20 : index < 4 ? 60 : 120),
        expectedAnswer: q.expectedAnswer || '',
        category: q.category || 'General'
      }));

      return validatedQuestions;
    } catch (error) {
      console.error('Error generating questions:', error);
      // Return fallback questions if API fails
      return this.getFallbackQuestions();
    }
  }

  async scoreAnswer(question, answer, difficulty) {
    try {
      const prompt = `
        Score this interview answer on a scale of 0-100.
        
        Question: ${question}
        Answer: ${answer}
        Difficulty: ${difficulty}
        
        Provide scoring based on:
        - Technical accuracy (40%)
        - Completeness (30%)
        - Clarity and communication (20%)
        - Problem-solving approach (10%)
        
        Return response as JSON:
        {
          "score": 85,
          "feedback": "Brief feedback explaining the score",
          "strengths": ["strength1", "strength2"],
          "improvements": ["improvement1", "improvement2"]
        }
        
        If the answer is empty or very poor, give 0-20 points.
        If it's partially correct, give 21-60 points.
        If it's good, give 61-80 points.
        If it's excellent, give 81-100 points.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid scoring response format');
      }
      
      const scoreData = JSON.parse(jsonMatch[0]);
      
      return {
        score: Math.max(0, Math.min(100, scoreData.score || 0)),
        feedback: scoreData.feedback || 'No feedback available',
        strengths: scoreData.strengths || [],
        improvements: scoreData.improvements || []
      };
    } catch (error) {
      console.error('Error scoring answer:', error);
      // Return default scoring if API fails
      const defaultScore = answer.trim().length > 10 ? 50 : 10;
      return {
        score: defaultScore,
        feedback: 'Unable to generate detailed feedback at this time.',
        strengths: answer.trim().length > 10 ? ['Provided an answer'] : [],
        improvements: ['Please provide more detailed responses']
      };
    }
  }

  async generateFinalSummary(candidateInfo, answers, totalScore) {
    try {
      const prompt = `
        Generate a comprehensive interview summary for this candidate:
        
        Candidate: ${candidateInfo.name}
        Email: ${candidateInfo.email}
        Total Score: ${totalScore}/600
        
        Interview Performance:
        ${answers.map((answer, index) => `
        Q${index + 1} (${answer.difficulty}): ${answer.question}
        Answer: ${answer.answer}
        Score: ${answer.score}/100
        Time: ${Math.round(answer.timeTaken / 1000)}s
        `).join('\n')}
        
        Provide a detailed summary as JSON:
        {
          "overallRating": "Excellent/Good/Average/Poor",
          "finalScore": ${totalScore},
          "percentage": ${Math.round((totalScore/600) * 100)},
          "strengths": ["strength1", "strength2", "strength3"],
          "weaknesses": ["weakness1", "weakness2"],
          "technicalSkills": {
            "react": "Strong/Moderate/Weak",
            "nodejs": "Strong/Moderate/Weak", 
            "javascript": "Strong/Moderate/Weak",
            "problemSolving": "Strong/Moderate/Weak"
          },
          "recommendation": "Hire/Consider/Reject",
          "comments": "Detailed comments about the candidate's performance",
          "nextSteps": "Suggested next steps or areas for improvement"
        }
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid summary response format');
      }
      
      const summary = JSON.parse(jsonMatch[0]);
      
      return {
        overallRating: summary.overallRating || 'Average',
        finalScore: totalScore,
        percentage: Math.round((totalScore / 600) * 100),
        strengths: summary.strengths || [],
        weaknesses: summary.weaknesses || [],
        technicalSkills: summary.technicalSkills || {},
        recommendation: summary.recommendation || 'Consider',
        comments: summary.comments || 'No detailed comments available',
        nextSteps: summary.nextSteps || 'Continue with standard interview process'
      };
    } catch (error) {
      console.error('Error generating summary:', error);
      return this.getFallbackSummary(totalScore);
    }
  }

  getFallbackQuestions() {
    return [
      {
        id: 1,
        text: "What is the difference between let, const, and var in JavaScript?",
        difficulty: "easy",
        timeLimit: 20,
        expectedAnswer: "Scope and hoisting differences",
        category: "JavaScript"
      },
      {
        id: 2,
        text: "How do you handle state in a React functional component?",
        difficulty: "easy", 
        timeLimit: 20,
        expectedAnswer: "Using useState hook",
        category: "React"
      },
      {
        id: 3,
        text: "Explain the concept of middleware in Express.js and give an example.",
        difficulty: "medium",
        timeLimit: 60,
        expectedAnswer: "Functions that execute during request-response cycle",
        category: "Node.js"
      },
      {
        id: 4,
        text: "What are React hooks and why were they introduced?", 
        difficulty: "medium",
        timeLimit: 60,
        expectedAnswer: "Functions to use state and lifecycle in functional components",
        category: "React"
      },
      {
        id: 5,
        text: "Design a REST API for a simple blog application with posts and comments. Include the main endpoints.",
        difficulty: "hard",
        timeLimit: 120,
        expectedAnswer: "CRUD operations for posts and comments with proper HTTP methods",
        category: "API Design"
      },
      {
        id: 6,
        text: "How would you optimize the performance of a React application that's rendering a large list of items?",
        difficulty: "hard",
        timeLimit: 120, 
        expectedAnswer: "Virtualization, memoization, pagination, useMemo, useCallback",
        category: "React Performance"
      }
    ];
  }

  getFallbackSummary(totalScore) {
    const percentage = Math.round((totalScore / 600) * 100);
    let rating = 'Poor';
    let recommendation = 'Reject';
    
    if (percentage >= 80) {
      rating = 'Excellent';
      recommendation = 'Hire';
    } else if (percentage >= 60) {
      rating = 'Good';
      recommendation = 'Hire';
    } else if (percentage >= 40) {
      rating = 'Average';
      recommendation = 'Consider';
    }

    return {
      overallRating: rating,
      finalScore: totalScore,
      percentage,
      strengths: ['Completed the interview'],
      weaknesses: ['Needs improvement in technical skills'],
      technicalSkills: {
        react: 'Moderate',
        nodejs: 'Moderate',
        javascript: 'Moderate',
        problemSolving: 'Moderate'
      },
      recommendation,
      comments: 'Interview completed successfully. Detailed AI analysis unavailable.',
      nextSteps: 'Review answers and consider for next interview round'
    };
  }
}

export default new GeminiService();
