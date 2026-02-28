
"use client";

import React from 'react';
import { useMood } from "@/context/MoodContext";
import { format } from 'date-fns';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2 } from 'lucide-react';

export const MoodHistory: React.FC = () => {
  const { entries, deleteEntry } = useMood();
  const sortedEntries = [...entries].reverse();

  return (
    <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="text-lg flex justify-between items-center">
          History
          <Badge variant="secondary" className="font-normal">{entries.length} logs</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <ScrollArea className="h-[500px] px-6 pb-6">
          <div className="space-y-4">
            {sortedEntries.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No entries yet. Start logging your mood!</p>
              </div>
            ) : (
              sortedEntries.map((entry) => (
                <div 
                  key={entry.id} 
                  className="flex items-start space-x-4 p-4 rounded-xl bg-white border border-secondary/20 group hover:shadow-md transition-all duration-300"
                >
                  <div className="text-3xl bg-secondary/30 p-2 rounded-lg">{entry.moodEmoji}</div>
                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-sm text-primary-foreground">
                        {format(new Date(entry.date), 'EEEE, MMM do')}
                      </h4>
                      <button 
                        onClick={() => deleteEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed italic">
                      {entry.moodDescription || "No notes provided."}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
