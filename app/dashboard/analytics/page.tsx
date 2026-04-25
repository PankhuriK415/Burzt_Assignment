import { Sidebar } from "@/components/sidebar"
import { getTranscriptsAction } from "@/actions/transcript"
import { Card } from "@/components/ui/card"
import { BarChart2, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default async function AnalyticsPage() {
  const transcripts = await getTranscriptsAction()
  const totalTranscripts = transcripts.length
  
  // Dummy stats
  const averageProcessingTime = totalTranscripts > 0 ? "4.2s" : "0.0s"
  const successRate = totalTranscripts > 0 ? "100%" : "0%"

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-zinc-500">Insights and statistics on your transcription usage.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
              <BarChart2 className="w-6 h-6 text-zinc-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Total Transcripts</p>
              <p className="text-3xl font-bold tracking-tight">{totalTranscripts}</p>
            </div>
          </Card>

          <Card className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-zinc-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Avg. Processing Time</p>
              <p className="text-3xl font-bold tracking-tight">{averageProcessingTime}</p>
            </div>
          </Card>

          <Card className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400/80" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Success Rate</p>
              <p className="text-3xl font-bold tracking-tight text-green-400/90">{successRate}</p>
            </div>
          </Card>
        </div>

        <Card className="p-8 space-y-6">
          <h3 className="text-lg font-semibold">Usage Overview</h3>
          <div className="h-64 flex items-end justify-between gap-2 pt-4">
            {[35, 45, 20, 65, 85, 40, 100].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <div 
                  className="w-full bg-white/10 rounded-t-lg group-hover:bg-white transition-all duration-300 relative" 
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {height}
                  </div>
                </div>
                <span className="text-xs text-zinc-600">Day {i + 1}</span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}
