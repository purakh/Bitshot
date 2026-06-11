"use client"

import React, { useState } from "react"
import Link from "next/link"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shorten", label: "Shorten" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-purple-950/80 text-white backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
       <Link href="/" className="group flex items-center gap-2">
  <div className="relative">
    <div className="absolute inset-0 rounded-xl bg-purple-300 blur-lg opacity-70 animate-pulse group-hover:opacity-100" />

    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-black text-purple-700 shadow-lg shadow-purple-400/50 transition duration-300 group-hover:scale-110">
      B
    </div>
  </div>

  <span className="text-2xl font-black tracking-tight drop-shadow-[0_0_12px_rgba(216,180,254,0.8)] transition duration-300 group-hover:text-purple-200 group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.9)]">
    Bit<span className="text-purple-300">Shot</span>
  </span>
</Link>

        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-purple-100 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li>
            <Link
              href="/shorten"
              className="ml-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-purple-700 shadow-lg shadow-purple-950/20 transition hover:bg-purple-100"
            >
              Try Now
            </Link>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20 md:hidden"
          aria-label="Toggle navigation menu"
        >
          <span className="text-2xl leading-none">{open ? "×" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-purple-950 px-4 py-4 md:hidden">
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-semibold text-purple-100 transition hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li>
              <Link
                href="/shorten"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-lg bg-white px-4 py-3 text-center text-sm font-bold text-purple-700 shadow-lg transition hover:bg-purple-100"
              >
                Try Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar