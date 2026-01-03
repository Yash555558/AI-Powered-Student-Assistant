const axios = require('axios');

class AIService {
  constructor() {
    this.openRouterApiKey = process.env.OPENROUTER_API_KEY;
    this.openRouterUrl = 'https://openrouter.ai/api/v1/chat/completions';
  }

  async generateResponse(userInput, mode) {
    if (!this.openRouterApiKey) {
      throw new Error('OpenRouter API key is not configured');
    }

    // Generate structured prompt based on mode
    const structuredPrompt = this.generateStructuredPrompt(userInput, mode);

    try {
      const response = await axios.post(
        this.openRouterUrl,
        {
          model: "openai/gpt-3.5-turbo", // Using GPT-3.5 as default, can be changed as needed
          messages: [
            {
              role: "user",
              content: structuredPrompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.openRouterApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const aiResponse = response.data.choices[0].message.content.trim();

      // Process response based on mode to ensure correct format
      return this.processResponse(aiResponse, mode);
    } catch (error) {
      console.error('OpenRouter API Error:', error.response?.data || error.message);
      throw new Error(`AI service error: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  generateStructuredPrompt(userInput, mode) {
    let prompt = '';

    switch (mode) {
      case 'explain':
        prompt = `You are an experienced university instructor.
Explain the following concept to a beginner student.
Use simple language.
Keep the explanation under 150 words.
If you are unsure about factual accuracy, clearly say so.

Concept:
${userInput}`;
        break;

      case 'mcq':
        prompt = `You are an academic examiner.
Generate exactly 5 multiple-choice questions based on the topic below.

Rules:
- Output MUST be valid JSON
- Each question must have 4 options
- Clearly indicate the correct answer
- Do not include explanations
- If the topic is unclear, respond with an empty array

Topic:
${userInput}`;
        break;

      case 'summarize':
        prompt = `You are a professional editor.
Summarize the following text concisely in under 100 words.
Preserve the original meaning.
If summarization is unreliable, state uncertainty.

Text:
${userInput}`;
        break;

      case 'improve':
        prompt = `You are a writing coach.
Improve clarity, grammar, and tone of the following text.
Do not change the meaning.
Do not add new information.

Text:
${userInput}`;
        break;

      default:
        throw new Error(`Invalid mode: ${mode}`);
    }

    return prompt;
  }

  processResponse(response, mode) {
    try {
      switch (mode) {
        case 'mcq':
          // Try to parse the response as JSON for MCQ mode
          // Look for JSON array in the response
          const jsonMatch = response.match(/\[.*\]/s);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return parsed;
          } else {
            // If no JSON found, return the raw response
            return response;
          }

        default:
          // For other modes, return the plain text response
          return response;
      }
    } catch (error) {
      // If JSON parsing fails for MCQ mode, return the raw response
      return response;
    }
  }
}

module.exports = new AIService();