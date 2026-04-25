import { Sidebar } from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Settings, Shield, User } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-zinc-500">Manage your account and application preferences.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-zinc-400" />
              </div>
              <div>
                <h3 className="font-semibold">Profile Information</h3>
                <p className="text-sm text-zinc-500">Update your account details.</p>
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">Username</span>
                <span className="text-zinc-200">Admin</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">Role</span>
                <span className="text-zinc-200 font-medium text-xs bg-white/10 px-2.5 py-0.5 rounded-full">Administrator</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-zinc-400" />
              </div>
              <div>
                <h3 className="font-semibold">Security</h3>
                <p className="text-sm text-zinc-500">Manage your password and session.</p>
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">Password</span>
                <span className="text-zinc-200">••••••••••••</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">Two-Factor Auth</span>
                <span className="text-red-400 text-xs bg-red-500/10 px-2.5 py-0.5 rounded-full">Disabled</span>
              </div>
            </div>
          </Card>


        </div>
      </main>
    </div>
  )
}
