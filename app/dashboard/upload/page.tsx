import { Sidebar } from "@/components/sidebar"
import { UploadSection } from "@/components/upload-section"
import { Upload } from "lucide-react"

export default function UploadPage() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">New Upload</h1>
          <p className="text-zinc-500">Upload your audio files for AI transcription.</p>
        </header>

        <div className="max-w-2xl mx-auto mt-12">
          <UploadSection />
        </div>
      </main>
    </div>
  )
}
