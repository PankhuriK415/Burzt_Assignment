import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not defined");
}

console.log("Gemini API Key length:", process.env.GEMINI_API_KEY?.length);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function transcribeAudio(audioBuffer: Buffer, mimeType: string) {
  const result = await model.generateContent([
    {
      inlineData: {
        data: audioBuffer.toString("base64"),
        mimeType: mimeType,
      },
    },
    "Transcribe this audio file accurately. Return only the transcript text.",
  ]);

  return result.response.text();
}
