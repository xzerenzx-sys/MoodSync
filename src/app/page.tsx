
"use client";

import React from 'react';
import { MoodLogger } from "@/components/MoodLogger";
import { MoodCharts } from "@/components/MoodCharts";
import { MoodHistory } from "@/components/MoodHistory";
import { MoodInsights } from "@/components/MoodInsights";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen pb-20 md:pb-12 bg-background font-body selection:bg-accent/20">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 pt-24 sm:px-6 lg:px-8 space-y-12">
        {/* Hero / Intro Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary-foreground tracking-tight">
            Nurture your <span className="text-accent underline decoration-accent/20 decoration-4 underline-offset-4">inner calm</span>
          </h1>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            MoodSync helps you track daily emotions, identify meaningful patterns, and gain deep insights into your emotional well-being.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Logging & Insights */}
          <div className="lg:col-span-4 space-y-8 h-full">
            <MoodLogger />
            <MoodInsights />
          </div>

          {/* Right Column: Visualizations & History */}
          <div className="lg:col-span-8 space-y-8">
            <MoodCharts />
            <div className="grid grid-cols-1 gap-8">
              <MoodHistory />
            </div>
          </div>
        </div>

        {/* Footer info */}
        <footer className="pt-12 border-t border-secondary/30 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} MoodSync. A journey to self-discovery and emotional balance.</p>
        </footer>
      </main>
    </div>
  );
}
