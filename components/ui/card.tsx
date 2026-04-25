import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export function Card({ className, children, ...props }: any) {
  return (
    <div
      className={cn(
        "glass rounded-2xl overflow-hidden border border-white/5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
