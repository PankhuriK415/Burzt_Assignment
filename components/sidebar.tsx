"use client"

import { Home, FileText, Upload, LogOut, Settings, BarChart2 } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const menuItems = [
  { icon: Home, label: "Overview", href: "/dashboard" },
  { icon: Upload, label: "New Upload", href: "/dashboard/upload" },
  { icon: FileText, label: "Transcripts", href: "/dashboard/transcripts" },
  { icon: BarChart2, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 h-screen border-r border-white/5 bg-[#0a0a0a] flex flex-col p-6 z-20">
      <div className="flex items-center space-x-3 mb-10">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <span className="text-black font-bold">B</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Burtz</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <motion.div
              whileHover={{ x: 5 }}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                pathname === item.href
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </motion.div>
          </Link>
        ))}
      </nav>

      <div className="mt-auto">
        <button 
          onClick={async () => {
            const { logoutAction } = await import("@/actions/auth")
            await logoutAction()
            window.location.href = "/login"
          }}
          className="flex items-center space-x-3 px-4 py-3 text-zinc-400 hover:text-red-400 transition-colors w-full text-left"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}
