"use client";

import { LogOut, RefreshCw, Search } from "lucide-react";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

interface DashboardTopbarProps {
  session: Session;
}

export function DashboardTopbar({ session }: DashboardTopbarProps) {
  const router = useRouter();

  const handleRefresh = () => {
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/[0.06] bg-[#0B1020]/80 backdrop-blur-xl flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A1AA]" />
          <input
            type="text"
            placeholder="Search repositories..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#4F8CFF]/50 transition-colors"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#4F8CFF]/10 text-[#4F8CFF] text-xs font-medium hover:bg-[#4F8CFF]/20 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] transition-colors"
          aria-label="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/[0.08]">
          {session.user?.image && (
            <img src={session.user.image} alt={session.user.name || "User"} className="w-8 h-8 rounded-full" />
          )}
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-white">{session.user?.name || "Developer"}</p>
            <p className="text-xs text-[#A1A1AA]">{session.user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
