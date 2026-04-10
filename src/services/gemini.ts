import { GoogleGenAI, Type } from "@google/genai";
import { Level, Topic, LearningData, Feedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateLearningData(level: Level, topic: Topic): Promise<LearningData> {
  const prompt = `Generate English learning content for level ${level} and topic "${topic}".
  Follow this JSON structure strictly:
  {
    "level": "${level}",
    "topic": "${topic}",
    "vocabulary": [
      {"word": "word1", "ipa": "/ipa/", "meaning": "simple meaning", "example": "example sentence", "audioUrl": "audio_url"},
      ... (5 words)
    ],
    "ideas": [
      "simple idea sentence 1",
      ... (5 sentences)
    ],
    "questions": [
      "simple question 1",
      ... (5 questions)
    ],
    "speakingTask": {
      "question": "speaking question",
      "sampleAnswer": "sample answer"
    },
    "writingTask": {
      "instruction": "writing instruction",
      "sampleAnswer": "sample answer"
    },
    "quiz": [
      {
        "question": "question text",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": "correct option",
        "explanation": "giải thích chi tiết bằng tiếng Việt"
      },
      ... (5 questions)
    ]
  }
  For audioUrl, use: https://translate.google.com/translate_tts?ie=UTF-8&q={word}&tl=en&client=tw-ob (replace {word} with the actual word).
  Use SIMPLE English suitable for ${level} level.
  The quiz explanation MUST be in Vietnamese.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          level: { type: Type.STRING },
          topic: { type: Type.STRING },
          vocabulary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                ipa: { type: Type.STRING },
                meaning: { type: Type.STRING },
                example: { type: Type.STRING },
                audioUrl: { type: Type.STRING }
              },
              required: ["word", "ipa", "meaning", "example", "audioUrl"]
            }
          },
          ideas: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          questions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          speakingTask: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              sampleAnswer: { type: Type.STRING }
            },
            required: ["question", "sampleAnswer"]
          },
          writingTask: {
            type: Type.OBJECT,
            properties: {
              instruction: { type: Type.STRING },
              sampleAnswer: { type: Type.STRING }
            },
            required: ["instruction", "sampleAnswer"]
          },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "correctAnswer", "explanation"]
            }
          }
        },
        required: ["level", "topic", "vocabulary", "ideas", "questions", "speakingTask", "writingTask", "quiz"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function evaluatePractice(
  question: string,
  speakingText: string,
  writingText: string
): Promise<Feedback> {
  const prompt = `Evaluate the student's answers for the question: "${question}"
  
  Speaking Answer: "${speakingText}"
  Writing Answer: "${writingText}"
  
  Provide feedback in the following JSON format:
  {
    "speaking": {
      "pronunciation": (number 1-10),
      "fluency": (number 1-10),
      "grammar": (number 1-10),
      "feedback": "simple English feedback, 1-2 sentences",
      "improvedAnswer": "improved version of the speaking answer"
    },
    "writing": {
      "correctedVersion": "corrected version of the writing answer",
      "mistakesExplanation": "simple explanation of mistakes",
      "betterVocabulary": ["word1", "word2", "word3"],
      "improvedVersion": "improved version of the writing answer"
    }
  }
  Use SIMPLE English (A1-A2 level) and be encouraging.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          speaking: {
            type: Type.OBJECT,
            properties: {
              pronunciation: { type: Type.NUMBER },
              fluency: { type: Type.NUMBER },
              grammar: { type: Type.NUMBER },
              feedback: { type: Type.STRING },
              improvedAnswer: { type: Type.STRING }
            },
            required: ["pronunciation", "fluency", "grammar", "feedback", "improvedAnswer"]
          },
          writing: {
            type: Type.OBJECT,
            properties: {
              correctedVersion: { type: Type.STRING },
              mistakesExplanation: { type: Type.STRING },
              betterVocabulary: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              improvedVersion: { type: Type.STRING }
            },
            required: ["correctedVersion", "mistakesExplanation", "betterVocabulary", "improvedVersion"]
          }
        },
        required: ["speaking", "writing"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
