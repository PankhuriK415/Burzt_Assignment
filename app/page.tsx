import { redirect } from "next/navigation"

export default function RootPage() {
  // In a real app, check session here
  // For now, redirect to login
  redirect("/login")
}
