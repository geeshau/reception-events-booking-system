"use client"

import { usePathname } from "next/navigation"
import Navbar from "./Navbar"
import Footer from "./Footer"

const STANDALONE_ROUTES = ["/travel"]

export function ConditionalNavbar() {
  const pathname = usePathname()
  if (STANDALONE_ROUTES.some((r) => pathname.startsWith(r))) return null
  return <Navbar />
}

export function ConditionalFooter() {
  const pathname = usePathname()
  if (STANDALONE_ROUTES.some((r) => pathname.startsWith(r))) return null
  return <Footer />
}
