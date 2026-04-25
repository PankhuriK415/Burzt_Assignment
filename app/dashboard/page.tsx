import { Sidebar } from "@/components/sidebar"
import { UploadSection } from "@/components/upload-section"
import { getTranscriptsAction } from "@/actions/transcript"
import { Card } from "@/components/ui/card"
import { format } from "date-fns"
import { FileText, Clock, User } from "lucide-react"

interface Transcript {
  id: string
  text: string
  createdAt: Date
  userId: string
}

export default async function DashboardPage() {
  const transcripts = await getTranscriptsAction()

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-zinc-500">Welcome back. Here's your transcription overview.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Upload */}
          <div className="lg:col-span-1 space-y-8">
            <section className="space-y-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <UploadSection />
              </h2>
            </section>
          </div>

          {/* Right Column: Transcripts */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-zinc-400" />
              Recent Transcripts
            </h2>

            <div className="space-y-4">
              {transcripts.length === 0 ? (
                <Card className="p-12 flex flex-col items-center justify-center text-center space-y-4 border-dashed">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-zinc-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-zinc-400 font-medium">No transcripts yet</p>
                    <p className="text-sm text-zinc-600">Upload an audio file to get started</p>
                  </div>
                </Card>
              ) : (
                transcripts.map((t: Transcript) => (
                  <Card key={t.id} className="p-6 hover:border-white/10 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3 text-sm text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(t.createdAt).toLocaleDateString()}
                        </span>
                        <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          Admin
                        </span>
                      </div>
                    </div>
                    <p className="text-zinc-300 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
                      {t.text}
                    </p>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
