"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Blocks, Brain, Users, Banknote, Shield } from "lucide-react";

const categories = [
  { id: "builder", label: "Drag & Drop Builder", icon: Blocks },
  { id: "ai-engine", label: "AI & Eligibility Engine", icon: Brain },
  { id: "reviews", label: "Reviewer Workflows", icon: Users },
  { id: "disbursement", label: "Disbursement & Finance", icon: Banknote },
  { id: "security", label: "Analytics & Security", icon: Shield },
];

export function CategoryNav() {
  const [active, setActive] = useState("builder");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observerRef.current!.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <nav
      className="sticky top-16 z-40 border-b border-slate-800 bg-[#0F172A]/90 backdrop-blur-md"
      aria-label="Feature categories"
    >
      <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 py-2">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                active === cat.id
                  ? "bg-primary/20 text-primary"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
