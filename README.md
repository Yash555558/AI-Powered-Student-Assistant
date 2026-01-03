# AI-Powered Student Assistant (MERN + AI Integration)

## 1️⃣ Project Overview

The AI-Powered Student Assistant is a comprehensive web application built with the MERN stack (MongoDB, Express, React, Node.js) that leverages AI integration to provide academic assistance to students. The application allows users to input text or questions and select from different task modes to receive AI-generated responses for learning and studying purposes.

The AI integration enables the application to:
- Explain complex concepts in simple language
- Generate multiple-choice questions for practice
- Summarize lengthy texts concisely
- Improve writing quality and clarity

## 2️⃣ Setup Instructions

### Clone the Repository
```bash
git clone <repository-url>
cd ai-powered-student-assistant
```

### Install Dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install

# Or install all at once
npm run install-all
```

### Environment Variables
Create a `.env` file in the root directory with the following variables:
```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
PORT=5000
NODE_ENV=development
```

### Run Frontend & Backend
```bash
# Run both client and server concurrently
npm run dev

# Or run them separately
# Terminal 1: Start the server
cd server && npm run dev

# Terminal 2: Start the client
cd client && npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 3️⃣ AI Integration Explanation

### Which AI API is Used
The application uses the OpenRouter API, which provides access to various large language models including OpenAI's GPT models. OpenRouter acts as an intermediary that allows access to multiple AI models through a unified API interface.

### How the Service is Called
The AI service is called through a dedicated service layer (`server/services/ai.service.js`) that:
1. Receives the user input and selected mode from the controller
2. Constructs a structured prompt based on the selected mode
3. Makes a POST request to the OpenRouter API with the structured prompt
4. Processes the AI response and returns it to the controller
5. Handles errors gracefully and provides meaningful error messages

### Why Logic is Separated
The AI logic is completely separated from the controller and frontend for several reasons:
- **Maintainability**: Changes to AI provider or prompt engineering don't affect other parts of the application
- **Security**: API keys and AI-specific logic are kept server-side
- **Testability**: The AI service can be tested independently
- **Scalability**: Multiple controllers can use the same AI service
- **Clean Architecture**: Follows the principle of separation of concerns

## 4️⃣ Prompt Design Explanation (MANDATORY)

### How Prompts are Structured
Each prompt follows a consistent structure that includes:
1. **AI Role Definition**: Clearly defines what role the AI should assume (instructor, examiner, editor, etc.)
2. **Task Description**: Explains what the AI should do
3. **Constraints**: Sets specific limitations (word count, format, etc.)
4. **Guardrails**: Instructions to prevent hallucination and ensure accuracy
5. **User Input**: The actual content provided by the user

### How Each Mode Affects Prompt Generation
- **Explain Concept Mode**: Creates a prompt that asks the AI to act as an instructor explaining concepts simply
- **Generate MCQ Mode**: Creates a prompt that asks the AI to generate structured JSON questions
- **Summarize Text Mode**: Creates a prompt that asks the AI to summarize content concisely
- **Improve Writing Mode**: Creates a prompt that asks the AI to enhance text quality without changing meaning

### Why Constraints and Guardrails Were Chosen
- **Word Limits**: Prevent overly verbose responses that might overwhelm students
- **Role Definition**: Ensures consistent, appropriate responses for educational context
- **Uncertainty Acknowledgment**: Prompts ask AI to admit when uncertain to avoid hallucinations
- **Format Requirements**: Ensures consistent, predictable output formats
- **Educational Focus**: Keeps responses appropriate for learning environments

### How Hallucination Risk is Reduced
- **Clear Constraints**: Explicitly asking AI to admit uncertainty
- **Fact-Checking Prompts**: Instructing AI not to add external facts
- **Role Definition**: Defining specific educational roles that emphasize accuracy
- **Output Validation**: Processing responses to ensure they match expected formats
- **Structured Input**: Using templates that guide AI toward accurate responses

## Features

- **Multiple Task Modes**: Choose from explaining concepts, generating questions, summarizing text, or improving writing
- **Responsive UI**: Works well on desktop and mobile devices
- **Real-time Processing**: Get AI responses quickly
- **Error Handling**: Graceful error handling with user-friendly messages
- **Loading States**: Visual feedback during AI processing
- **Secure Architecture**: AI logic isolated on the backend

## Tech Stack

- **Frontend**: React with functional components and hooks
- **Styling**: Tailwind CSS for responsive design
- **Backend**: Node.js with Express.js
- **AI Integration**: OpenRouter API for LLM access
- **HTTP Client**: Axios for API requests
- **Build Tool**: Vite for fast development

## API Endpoints

- `POST /api/ai/generate` - Generate AI response based on user input and selected mode

Request Body:
```json
{
  "prompt": "string",
  "mode": "explain|mcq|summarize|improve"
}
```

Response:
```json
{
  "success": true,
  "data": "AI-generated response"
}
```