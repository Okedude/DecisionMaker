"use client";
import Link from "next/link";
import { PlusCircle, Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Decision Helper
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Dashboard
          </Link>
          <div className="h-8 w-px bg-border" />
          <Settings className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
          <Link
            href="/dashboard/new"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-all shadow-sm"
          >
            <PlusCircle className="h-4 w-4" />
            <span>New Decision</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
