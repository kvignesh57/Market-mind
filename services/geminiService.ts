
import { GoogleGenAI, Type } from "@google/genai";
import { SWOTAnalysis, MarketingCampaign, Lead } from "../types";

// Always use the specified initialization pattern for GoogleGenAI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSWOT = async (companyInfo: string, competitorInfo: string): Promise<SWOTAnalysis> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the competitive landscape for: ${companyInfo}. Rivals: ${competitorInfo}. 
    Provide a professional SWOT analysis and a strategic recommendation.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
          threats: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendation: { type: Type.STRING }
        },
        required: ["strengths", "weaknesses", "opportunities", "threats", "recommendation"]
      }
    }
  });
  
  return JSON.parse(response.text || '{}');
};

export const generateCampaign = async (segment: string, goal: string, channel: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a high-impact, professional ${channel} marketing message for a segment described as: ${segment}. 
    Goal: ${goal}. Tone should be classy and conversion-oriented.`,
    config: {
      systemInstruction: "You are a world-class growth marketer and copywriter."
    }
  });
  return response.text || "Failed to generate campaign.";
};

export const scoreLeads = async (leads: Lead[]): Promise<Lead[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these leads and provide a priority score (0-100) and a brief reasoning for each: ${JSON.stringify(leads)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            score: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          },
          required: ["id", "score", "reasoning"]
        }
      }
    }
  });
  
  const scores = JSON.parse(response.text || '[]');
  return leads.map(l => {
    const s = scores.find((scoreObj: any) => scoreObj.id === l.id);
    return { ...l, score: s?.score, reasoning: s?.reasoning };
  });
};

export const chatWithData = async (query: string, context: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Context data: ${context}\n\nUser query: ${query}`,
    config: {
      systemInstruction: "You are MarketMind AI, an executive-level strategic advisor. Use the context provided to answer business questions with precision and insight."
    }
  });
  return response.text;
};
