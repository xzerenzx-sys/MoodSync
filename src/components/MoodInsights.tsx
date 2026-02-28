
"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMood } from "@/context/MoodContext";
import { analyzeMoodPatterns, AnalyzeMoodPatternsOutput } from "@/ai/flows/analyze-mood-patterns-flow";
import { Sparkles, Loader2, BrainCircuit, Lightbulb } from 'lucide-react';
import { format, subDays } from 'date-fns';

export const MoodInsights: React.FC = () => {
  const { entries } = useMood();
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<AnalyzeMoodPatternsOutput | null>(null);

  const handleAnalyze = async () => {
    if (entries.length < 3) return;
    
    setLoading(true);
    try {
      const result = await analyzeMoodPatterns({
        moodEntries: entries.map(e => ({
          date: e.date,
          moodEmoji: e.moodEmoji,
          moodDescription: e.moodDescription,
        })),
        startDate: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
        endDate: format(new Date(), 'yyyy-MM-dd'),
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to analyze mood patterns:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-md bg-gradient-to-br from-white to-secondary/20 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <BrainCircuit className="h-32 w-32" />
      </div>
      
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          AI Mood Insights
        </CardTitle>
        <CardDescription>
          Personalized reflections based on your recent activity.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!insights && !loading && (
          <div className="text-center py-8 space-y-4">
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Our AI can analyze your mood logs over time to identify trends and provide meaningful emotional insights.
            </p>
            <Button 
              onClick={handleAnalyze} 
              disabled={entries.length < 3}
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-white transition-all rounded-xl"
            >
              {entries.length < 3 ? 'Log 3+ entries to analyze' : 'Generate Insights'}
            </Button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <p className="text-sm font-medium animate-pulse text-muted-foreground">Synthesizing your emotional patterns...</p>
          </div>
        )}

        {insights && !loading && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="bg-white/80 p-5 rounded-2xl shadow-sm border border-secondary/30">
              <h4 className="font-bold text-sm uppercase tracking-wider text-accent mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4" /> Summary
              </h4>
              <p className="text-sm leading-relaxed text-foreground/80 italic">
                "{insights.summary}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
                <span className="text-xs font-bold text-primary-foreground uppercase block mb-1">Dominant Mood</span>
                <p className="text-sm font-medium">{insights.dominantMood}</p>
              </div>
              <div className="bg-accent/5 p-4 rounded-xl border border-accent/20">
                <span className="text-xs font-bold text-accent uppercase block mb-1">Key Factors</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {insights.insights.slice(0, 2).map((insight, idx) => (
                    <span key={idx} className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-secondary">
                      {insight}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-muted-foreground">Suggested Focus Areas</h4>
              <ul className="space-y-2">
                {insights.insights.map((insight, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2 text-foreground/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>

            <Button 
              onClick={() => setInsights(null)} 
              variant="ghost" 
              size="sm" 
              className="w-full text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
              Reset Insights
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
