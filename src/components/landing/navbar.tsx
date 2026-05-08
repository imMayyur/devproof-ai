"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { motion } from "framer-motion";
import { Brain, Loader2, Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0B1020]/80 backdrop-blur-xl"
    >
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6]">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">
            DevProof<span className="text-[#4F8CFF]">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[#A1A1AA] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {status === "loading" ? (
            <Loader2 className="w-5 h-5 text-[#A1A1AA] animate-spin" />
          ) : session ? (
            <>
              <Link href="/dashboard">
                <GradientButton variant="primary" size="sm">
                  Dashboard
                </GradientButton>
              </Link>
              <GradientButton variant="secondary" size="sm" onClick={() => signOut({ callbackUrl: "/" })}>
                Sign Out
              </GradientButton>
            </>
          ) : (
            <>
              <Link href="/login">
                <GradientButton variant="secondary" size="sm">
                  Sign In
                </GradientButton>
              </Link>
              <Link href="/login">
                <GradientButton variant="primary" size="sm">
                  Get Started
                </GradientButton>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/[0.06] bg-[#0B1020]/95 backdrop-blur-xl"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              {session ? (
                <>
                  <Link href="/dashboard">
                    <GradientButton variant="primary" size="sm" className="w-full">
                      Dashboard
                    </GradientButton>
                  </Link>
                  <GradientButton
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Sign Out
                  </GradientButton>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <GradientButton variant="secondary" size="sm" className="w-full">
                      Sign In
                    </GradientButton>
                  </Link>
                  <Link href="/login">
                    <GradientButton variant="primary" size="sm" className="w-full">
                      Get Started
                    </GradientButton>
                  </Link>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
