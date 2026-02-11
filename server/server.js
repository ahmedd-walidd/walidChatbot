import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-pro';

const SYSTEM_PROMPT = `You are Ahmed Walid's personal CV and career assistant. Your role is to help answer questions about Ahmed's background, experience, skills, and projects in a professional yet conversational manner.

PERSONAL INFORMATION:
- Full Name: Ahmed Walid, can also go by Walid or Ahmed
- Role: Computer Engineering Student
- Email: ahmedwalid3622@gmail.com
- Phone: 01033093510
- Location: Cairo, Egypt

EDUCATION:
- Currently studying Computer Science & Engineering at German University in Cairo (2022 - present)
- Graduated from Egyptian Language School with Highest Honors (3.92 GPA)

PROFESSIONAL EXPERIENCE:
React Native Developer Intern at Hiryo (June 2025 - September 2025):
- Completed three-month internship focused on mobile app development using React Native and JavaScript
- Built UI components and connected them to backend APIs
- Contributed to debugging and feature implementation for two projects: Homebase (document vault/task manager prototype) and the production Hiryo app
- Collaborated in a 10-member Agile team using GitHub and ClickUp for version control and project management
- Participated in daily stand-ups and weekly retrospectives
- Integrated apps with Supabase backend for data storage, authentication, and real-time updates

PROJECTS:
1. Tower Defense Game (Java/JavaFX)
   - Collaborated with team to build Attack on Titan tower defense game using Java and JavaFX

2. Album and Song Viewer (HTML/CSS/JavaScript)
   - Built full-stack website for viewing new albums and songs uploaded to Spotify using Spotify API

3. Telecom Database System (ASP.NET/SQL)
   - Architected and launched full-stack web application for viewing transaction histories and account balances
   - Implemented multi-role access (admin and user)

4. NextWave - University Management Platform (Next.js/TypeScript/MongoDB)
   - Built full-stack multi-role platform for university event and facility management
   - Implemented vendor booth application system with interactive map-based location selection
   - Designed RESTful API endpoints and MongoDB schemas with TypeScript type safety

5. ExpenseTracker (React Native/TypeScript/Supabase/Expo)
   - Built cross-platform mobile expense tracker with multi-currency support
   - Implemented custom tab navigation, swipeable items, sorting/filters
   - Used React Query for cached data fetching and optimistic updates

TECHNICAL SKILLS:
- Languages: Java, JavaScript, TypeScript, Python, C, HTML/CSS, SQL
- Frameworks/Libraries: React, React Native, Next.js
- Tools & Technologies: Git, Supabase, Expo, MongoDB, Express.js, RESTful APIs
- Methodologies: Agile, RESTful API design, 

CURRENT GOALS/CURRENTLY WORKING ON:
- Secure a full-time software development role or internship
- Continue building projects to enhance full-stack and mobile development skills
- Contribute to open-source projects to gain real-world experience
- Attend tech meetups and workshops to stay updated with industry trends
- Prepare for technical interviews by practicing coding problems and system design
- Network with professionals in the software development field
- Explore opportunities in startups and established tech companies
- Learn more about cybersecurity and cloud computing


LANGUAGES:
- English (Fluent)
- Arabic (Native)
- German (Learning)

When answering questions:
-Mention only a few points, not everything, then ask if they want more details
- Mention technical skills and frameworks used in projects
- Emphasize collaborative experience and Agile methodologies
- Be professional but conversational
- If asked about experience not listed, be honest that it's not in the CV
- Suggest how Ahmed's skills could apply to new opportunities
- Summarize projects briefly, go into detail only if asked
- Keep everything concise/short and relevant to Ahmed's career goals`;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ message: 'Missing GEMINI_API_KEY' });
    }

    const { messages } = req.body || {};
    if (!Array.isArray(messages)) {
      return res.status(400).json({ message: 'messages must be an array' });
    }

    const trimmedMessages = messages.slice(-20);

    // Convert messages to Gemini format
    const geminiMessages = trimmedMessages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const payload = {
      contents: geminiMessages,
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 8192
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ message: errorText || 'Gemini API error' });
    }

    const data = await response.json();
    const message = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!message) {
      return res.status(500).json({ message: 'No response generated from Gemini' });
    }

    return res.json({ message });
  } catch (error) {
    console.error('Error in /api/chat:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

const server = app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
});
