import { GoogleGenAI, Type } from "@google/genai";
import { Phase, Project } from "../types";
import { PHASES as DEFAULT_PHASES } from "../constants";

export const generateProjectPlan = async (
  name: string,
  description: string,
  type: string
): Promise<Phase[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found. Using default template.");
    return DEFAULT_PHASES;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are an expert Technical Project Manager. 
      Create a detailed, step-by-step Software Development Lifecycle (SDLC) plan for a new project.
      
      Project Name: ${name}
      Project Type: ${type}
      Description: ${description}

      The plan must be structured into Phases. Each Phase has Steps. Each Step has a Checklist.
      
      Requirements:
      1. Adapt the standard SDLC (Initiation, Requirements, Design, Implementation, Testing, Deployment, Maintenance) to fit the SPECIFIC needs of this project type.
      2. If it is an AI project, include data gathering and model training steps.
      3. If it is a Mobile app, include app store submission steps.
      4. Keep it professional and actionable.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              description: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    checklist: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          text: { type: Type.STRING }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as Phase[];
    }
    throw new Error("No response text");

  } catch (error: any) {
    console.error("AI Generation failed. Detailed error:", error);
    
    let errorMessage = "An unexpected error occurred during project plan generation.";
    
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    if (error?.status === 401 || error?.message?.includes("API key")) {
      errorMessage = "Invalid or missing API key. Please check your configuration.";
    } else if (error?.status === 429 || error?.message?.includes("quota")) {
      errorMessage = "API quota exceeded. Please try again later.";
    } else if (error?.status === 500 || error?.status === 503) {
      errorMessage = "The AI service is currently unavailable. Please try again later.";
    } else if (error?.message?.includes("network") || error?.message?.includes("fetch")) {
      errorMessage = "Network error. Please check your internet connection.";
    }

    throw new Error(errorMessage);
  }
};