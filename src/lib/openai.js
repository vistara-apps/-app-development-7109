import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeHypeMoment = async (chatMessages) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an AI that analyzes live stream chat messages to detect moments of peak engagement and excitement. Respond with a JSON object containing 'isHypeMoment' (boolean), 'confidence' (0-1), and 'reason' (string explaining why this is or isn't a hype moment)."
        },
        {
          role: "user",
          content: `Analyze these chat messages for hype moments: ${JSON.stringify(chatMessages)}`
        }
      ],
      max_tokens: 200,
      temperature: 0.3,
    })

    return JSON.parse(completion.choices[0].message.content)
  } catch (error) {
    console.error('Error analyzing hype moment:', error)
    return { isHypeMoment: false, confidence: 0, reason: 'Analysis failed' }
  }
}

export default openai