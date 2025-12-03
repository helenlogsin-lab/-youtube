import { GoogleGenAI, Type } from "@google/genai";
import { ViralAnalysis, GeneratedScript } from "../types";

// API Key를 동적으로 받아서 사용
const getAI = (apiKey: string) => {
  return new GoogleGenAI({ apiKey });
};

export const analyzeViralTranscript = async (transcript: string, apiKey: string): Promise<ViralAnalysis> => {
  if (!apiKey) {
    throw new Error("API Key가 필요합니다. 설정에서 API Key를 입력해주세요.");
  }

  const ai = getAI(apiKey);
  const modelId = "gemini-2.5-flash"; // Flash is fast and good for extraction
  
  const response = await ai.models.generateContent({
    model: modelId,
    contents: `Analyze the following YouTube transcript to understand why it went viral. 
    Focus on the hook, pacing, retention techniques (how they keep people watching), and the structural formula.

    Additionally, based on this video's specific format and tone, suggest 3 NEW viral topic ideas that would work perfectly with this structure.

    Language: All output MUST be in Korean.
    
    Transcript:
    ${transcript.substring(0, 30000)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hookStrategy: { type: Type.STRING, description: "The specific technique used in the first 30 seconds to grab attention (in Korean)." },
          pacingStyle: { type: Type.STRING, description: "Description of the editing/speaking speed and energy (in Korean)." },
          retentionTechniques: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 3-5 specific techniques used to prevent drop-off (in Korean)."
          },
          emotionalArc: { type: Type.STRING, description: "How the viewer's emotion changes from start to finish (in Korean)." },
          engagementScore: { type: Type.INTEGER, description: "An estimated score from 0-100 on how engaging this text is." },
          structureBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sectionName: { type: Type.STRING },
                purpose: { type: Type.STRING },
                percentageOfDuration: { type: Type.NUMBER, description: "Estimated percentage of total video time this section takes." }
              },
              required: ["sectionName", "purpose", "percentageOfDuration"]
            }
          },
          suggestedTopics: {
            type: Type.ARRAY,
            description: "3 new viral topics that fit this format.",
            items: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING, description: "The topic title." },
                reason: { type: Type.STRING, description: "Why this topic fits this format." }
              },
              required: ["topic", "reason"]
            }
          }
        },
        required: ["hookStrategy", "pacingStyle", "retentionTechniques", "emotionalArc", "engagementScore", "structureBreakdown", "suggestedTopics"]
      }
    }
  });

  if (!response.text) throw new Error("No analysis generated");
  return JSON.parse(response.text) as ViralAnalysis;
};

export const generateNewScript = async (
  topic: string, 
  analysis: ViralAnalysis,
  apiKey: string
): Promise<GeneratedScript> => {
  if (!apiKey) {
    throw new Error("API Key가 필요합니다. 설정에서 API Key를 입력해주세요.");
  }

  const ai = getAI(apiKey);
  // Using Pro Preview for better creative writing and following complex instructions
  const modelId = "gemini-3-pro-preview"; 

  // Remove suggestedTopics from context to save tokens and avoid confusion, 
  // keeping only the structural analysis
  const { suggestedTopics, ...structureContext } = analysis;
  const analysisContext = JSON.stringify(structureContext);

  const response = await ai.models.generateContent({
    model: modelId,
    contents: `You are a world-class YouTube scriptwriter. 
    
    Task: Write a NEW script for the topic: "${topic}".
    Constraint: You MUST strictly follow the successful "Viral Formula" identified in this analysis: ${analysisContext}.
    
    Apply the same hook strategy, pacing style, and retention techniques. Structure the new script exactly like the analyzed viral video.
    Tone: High energy, engaging, colloquial (YouTube style).
    Language: Korean (Hangul).
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A click-baity, viral-style title for the new video." },
          thumbnailIdea: { type: Type.STRING, description: "Description of a high-CTR thumbnail concept." },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sectionTitle: { type: Type.STRING, description: "Name of the section (e.g. Intro, Climax)" },
                visualCue: { type: Type.STRING, description: "What is shown on screen (B-roll, text, face)" },
                audioScript: { type: Type.STRING, description: "The spoken word script." },
                estimatedDuration: { type: Type.STRING, description: "e.g., '0:00-0:30'" }
              },
              required: ["sectionTitle", "visualCue", "audioScript", "estimatedDuration"]
            }
          }
        },
        required: ["title", "thumbnailIdea", "sections"]
      }
    }
  });

  if (!response.text) throw new Error("No script generated");
  return JSON.parse(response.text) as GeneratedScript;
};