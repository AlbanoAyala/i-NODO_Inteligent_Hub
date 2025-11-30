import { GoogleGenAI } from "@google/genai";

// Initialize the API client. 
// Note: process.env.API_KEY is assumed to be available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const industrialModel = 'gemini-2.5-flash';

export const analyzeCement = async (data: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: industrialModel,
      contents: `Act as a senior petroleum engineer. Analyze the following cement slurry data and provide recommendations for pumpability, setting time risks, and compressive strength development. Data: ${data}`,
      config: {
        systemInstruction: "You are an expert Cementing Engineer for oil & gas operations. Provide technical, concise analysis using bullet points.",
      }
    });
    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Error al conectar con el servicio de IA.");
  }
};

export const optimizeStock = async (inventoryList: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: industrialModel,
      contents: `Analyze this inventory list and suggest optimizations, identify potential bottlenecks, and recommend restock strategies based on typical industrial usage patterns. Inventory: ${inventoryList}`,
      config: {
        systemInstruction: "You are an Inventory Logistics Manager. Focus on supply chain efficiency and risk mitigation.",
      }
    });
    return response.text || "No se pudieron generar recomendaciones.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Error al conectar con el servicio de IA.");
  }
};

export const planDrilling = async (params: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using a smarter model for complex planning
      contents: `Generate a step-by-step drilling operational plan and risk assessment for the following parameters: ${params}`,
      config: {
        systemInstruction: "You are a Senior Drilling Superintendent. Output a structured plan with phases (Spud, Surface, Intermediate, Production) and a Risk Analysis section.",
      }
    });
    return response.text || "No se pudo generar el plan.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Error al conectar con el servicio de IA.");
  }
};

export const analyzeEvent = async (eventDescription: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: industrialModel,
      contents: `Perform a Root Cause Analysis (RCA) using the "5 Whys" method for the following operational incident: ${eventDescription}. Also suggest corrective and preventive actions.`,
      config: {
        systemInstruction: "You are a Safety and Operations Analyst. Be rigorous, objective, and safety-focused.",
      }
    });
    return response.text || "No se pudo analizar el evento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Error al conectar con el servicio de IA.");
  }
};