
"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useMood, PREDEFINED_MOODS } from "@/context/MoodContext";
import { format } from 'date-fns';
import { Check } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export const MoodLogger: React.FC = () => {
  const { addEntry, getEntryForDate } = useMood();
  const { toast } = useToast();
  const today = new Date();
  const existingEntry = getEntryForDate(today);

  const [selectedMood, setSelectedMood] = useState<typeof PREDEFINED_MOODS[0] | null>(
    existingEntry ? PREDEFINED_MOODS.find(m => m.emoji === existingEntry.moodEmoji) || null : null
  );
  const [description, setDescription] = useState(existingEntry?.moodDescription || "");

  const handleSave = () => {
    if (!selectedMood) return;

    addEntry({
      date: today.toISOString(),
      moodEmoji: selectedMood.emoji,
      moodDescription: description,
      moodValue: selectedMood.value,
    });

    toast({
      title: "Mood logged!",
      description: `You're feeling ${selectedMood.label} today.`,
    });
  };

  return (
    <Card className="w-full border-none shadow-sm bg-white/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-headline text-primary-foreground flex justify-between items-center">
          How are you feeling today?
          <span className="text-sm font-normal text-muted-foreground">{format(today, 'MMMM do')}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-4 justify-center py-2">
          {PREDEFINED_MOODS.map((mood) => (
            <button
              key={mood.label}
              onClick={() => setSelectedMood(mood)}
              className={`
                flex flex-col items-center p-4 rounded-2xl transition-all duration-300 group
                ${selectedMood?.emoji === mood.emoji 
                  ? 'bg-primary text-primary-foreground shadow-md scale-105' 
                  : 'bg-secondary/40 hover:bg-secondary/80'}
              `}
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{mood.emoji}</span>
              <span className="text-xs font-medium">{mood.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Any notes on your mind?</label>
          <Textarea 
            placeholder="It's been a quiet day..." 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="resize-none h-24 bg-white/50 border-secondary focus:border-primary transition-colors"
          />
        </div>

        <Button 
          onClick={handleSave} 
          disabled={!selectedMood}
          className="w-full h-12 text-lg rounded-xl bg-accent hover:bg-accent/90 transition-all"
        >
          {existingEntry ? 'Update Daily Log' : 'Save Daily Log'}
          <Check className="ml-2 h-5 w-5" />
        </Button>
      </CardContent>
    </Card>
  );
};
