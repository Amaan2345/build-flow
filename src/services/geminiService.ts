import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'mock-key' });

export async function getProjectEstimate(description: string, signal?: AbortSignal) {
  const timeoutMs = 15000;

  try {
    // Attempt to use the real API if a key might be available
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'mock-key') {
      const apiCall = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As a construction expert specializing in the Indian market, provide a detailed and realistic cost estimate for the following project: "${description}". 
        
        Guidelines:
        - Use current Indian market rates (e.g., standard residential construction typically ranges from ₹1,400 to ₹1,800 per sq.ft for basic to standard finishes).
        - The estimate must be in Indian Rupees (INR).
        - Provide a realistic timeline based on the project scale.
        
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

      // Wrap the API call with a timeout and abort signal
      const response = await Promise.race([
        apiCall,
        new Promise<never>((_, reject) => {
          const timer = setTimeout(() => reject(new Error('Timeout')), timeoutMs);
          if (signal) {
            signal.addEventListener('abort', () => {
              clearTimeout(timer);
              reject(new DOMException('Aborted', 'AbortError'));
            });
          }
        })
      ]);

      return JSON.parse(response.text || "{}");
    }
    throw new Error("No API Key");
  } catch (error: any) {
    if (error.name === 'AbortError' && signal?.aborted) {
      throw error;
    }
    console.warn("Gemini API failed or key missing, using mock data:", error);
    
    // Dynamic mock logic based on description
    const sqftMatch = description.match(/(\d+)\s*(sqft|sq\.ft|square feet)/i);
    const area = sqftMatch ? parseInt(sqftMatch[1]) : 1000;
    const ratePerSqft = description.toLowerCase().includes('premium') ? 2200 : 1500;
    const totalEstimate = area * ratePerSqft;

    // Mock fallback data so the app works without an API key
    // We wrap the timeout in a promise that checks for the signal
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(resolve, 800); // Even faster mock response
      if (signal) {
        signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new DOMException('Aborted', 'AbortError'));
        });
      }
    });
    
    return {
      totalEstimate: totalEstimate,
      timeline: area > 1500 ? "8-10 Months" : "5-7 Months",
      breakdown: [
        { item: "Foundation & Structure", cost: Math.round(totalEstimate * 0.3), description: "Excavation, RCC work, and basic framing." },
        { item: "Masonry & Plastering", cost: Math.round(totalEstimate * 0.2), description: "Brickwork and internal/external plastering." },
        { item: "Electrical & Plumbing", cost: Math.round(totalEstimate * 0.15), description: "Wiring, fixtures, and piping installation." },
        { item: "Flooring & Tiling", cost: Math.round(totalEstimate * 0.12), description: "Vitrified tiles and bathroom fittings." },
        { item: "Finishing & Painting", cost: Math.round(totalEstimate * 0.08), description: "Internal putty and external paint." },
        { item: "Miscellaneous", cost: Math.round(totalEstimate * 0.15), description: "Permits, landscaping, and site cleanup." }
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
