
import { GoogleGenAI, Type } from "@google/genai";

export async function generateSqlQuery(prompt: string, schemaContext: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on the database schema: ${schemaContext}, generate an optimized SQL Server query for: ${prompt}. Return ONLY the SQL code, no explanations.`,
    config: {
      temperature: 0.1,
      responseMimeType: "text/plain"
    }
  });

  return response.text?.replace(/```sql|```/g, '').trim() || "-- Query generation failed";
}

export async function explainQuery(query: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Explain this T-SQL query in simple terms for a mobile app user: ${query}`,
    config: {
      temperature: 0.7,
      responseMimeType: "text/plain"
    }
  });

  return response.text || "No explanation available.";
}
