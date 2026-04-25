import { Sidebar } from "@/components/sidebar"
import { getTranscriptsAction } from "@/actions/transcript"
import { Card } from "@/components/ui/card"
import { FileText, Clock, User } from "lucide-react"

interface Transcript {
  id: string
  text: string
  createdAt: Date
  userId: string
}

export default async function TranscriptsPage() {
  const transcripts = await getTranscriptsAction()

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">All Transcripts</h1>
          <p className="text-zinc-500">Manage and view your generated transcripts.</p>
        </header>

        <div className="space-y-4 max-w-4xl">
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
                <p className="text-zinc-300 leading-relaxed group-hover:text-white transition-colors">
                  {t.text}
                </p>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
