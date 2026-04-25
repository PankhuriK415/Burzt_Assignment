"use server"

import { transcribeAudio } from "@/lib/gemini"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export async function uploadAudioAction(formData: FormData) {
  try {
    // Check auth
    // const session = await auth.api.getSession({ headers: headers() });
    // if (!session) return { success: false, error: "Unauthorized" };
    
    // For this demo, we'll use a hardcoded admin user ID or the first user
    const admin = await prisma.user.findFirst();
    if (!admin) return { success: false, error: "Admin user not found. Please run setup." };

    const file = formData.get("audio") as File
    if (!file) return { success: false, error: "No file uploaded" }

    const buffer = Buffer.from(await file.arrayBuffer())
    const mimeType = file.type

    // Gemini Transcription
    const text = await transcribeAudio(buffer, mimeType)

    // Store in DB
    const transcript = await prisma.transcript.create({
      data: {
        text,
        userId: admin.id,
      },
    })

    revalidatePath("/dashboard")
    return { success: true, transcript }
  } catch (error: any) {
    console.error("Transcription error:", error)
    return { success: false, error: error.message }
  }
}

export async function getTranscriptsAction() {
  try {
    const admin = await prisma.user.findFirst();
    if (!admin) return [];

    return await prisma.transcript.findMany({
      where: { userId: admin.id },
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    console.error("Fetch error:", error)
    return []
  }
}
