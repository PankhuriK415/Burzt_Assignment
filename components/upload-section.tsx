"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, FileAudio, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { uploadAudioAction } from "@/actions/transcript"
import { cn } from "@/lib/utils"

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => {
    setIsDragging(false)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type.startsWith("audio/")) {
      if (droppedFile.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB")
        return
      }
      setFile(droppedFile)
    } else {
      toast.error("Please upload an audio file")
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setIsUploading(true)
    
    try {
      const formData = new FormData()
      formData.append("audio", file)
      
      const result = await uploadAudioAction(formData)
      
      if (result.success) {
        toast.success("Transcription complete!")
        setFile(null)
      } else {
        toast.error(result.error || "Failed to transcribe")
      }
    } catch (error) {
      toast.error("An unexpected error occurred")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card className="p-8">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 flex flex-col items-center justify-center space-y-4 cursor-pointer",
          isDragging ? "border-white/40 bg-white/5" : "border-white/10 hover:border-white/20"
        )}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="audio/*"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0]
            if (selectedFile) setFile(selectedFile)
          }}
        />

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-zinc-400" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-white">Click or drag audio file</p>
                <p className="text-sm text-zinc-500">Max 1 minute, audio files only</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
                <FileAudio className="w-8 h-8 text-blue-400" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-white">{file.name}</p>
                <p className="text-sm text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <div className="flex space-x-3 mt-4">
                <Button
                  variant="secondary"
                  onClick={(e) => {
                    e.stopPropagation()
                    setFile(null)
                  }}
                  disabled={isUploading}
                >
                  Cancel
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleUpload()
                  }}
                  isLoading={isUploading}
                >
                  Transcribe
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  )
}


