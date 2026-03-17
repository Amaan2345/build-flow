import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'mock-key' });

export async function getProjectEstimate(description: string) {
  try {
    // Attempt to use the real API if a key might be available
    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As a construction expert, provide a detailed cost estimate for the following project description: "${description}". 
        The estimate should be in Indian Rupees (INR).
        Return the response in JSON format with the following structure:
        {
          "totalEstimate": number,
          "breakdown": [
            { "item": string, "cost": number, "description": string }
          ],
          "timeline": string,
          "recommendations": [string]
        }`,
        config: {
          responseMimeType: "application/json",
        }
      });

      return JSON.parse(response.text || "{}");
    }
    throw new Error("No API Key");
  } catch (error) {
    console.warn("Gemini API failed or key missing, using mock data:", error);
    
    // Mock fallback data so the app works without an API key
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    
    return {
      totalEstimate: 4500000,
      timeline: "6-8 Months",
      breakdown: [
        { item: "Foundation & Structure", cost: 1200000, description: "Excavation, RCC work, and basic framing." },
        { item: "Masonry & Plastering", cost: 800000, description: "Brickwork and internal/external plastering." },
        { item: "Electrical & Plumbing", cost: 600000, description: "Wiring, fixtures, and piping installation." },
        { item: "Flooring & Tiling", cost: 500000, description: "Premium vitrified tiles and bathroom fittings." },
        { item: "Finishing & Painting", cost: 400000, description: "Internal putty and weather-shield external paint." },
        { item: "Miscellaneous", cost: 1000000, description: "Permits, landscaping, and site cleanup." }
      ],
      recommendations: [
        "Consider using fly-ash bricks for better thermal insulation.",
        "Install a rainwater harvesting system to improve sustainability.",
        "Opt for modular kitchen fittings to save on custom carpentry costs.",
        "Ensure proper curing of concrete for at least 14 days."
      ]
    };
  }
}
