
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useMood } from "@/context/MoodContext";
import { format, subDays, isAfter } from 'date-fns';
import { 
  ChartConfig, 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Bar, BarChart } from "recharts";

export const MoodCharts: React.FC = () => {
  const { entries } = useMood();

  // Filter last 14 days
  const twoWeeksAgo = subDays(new Date(), 14);
  const chartData = entries
    .filter(e => isAfter(new Date(e.date), twoWeeksAgo))
    .map(e => ({
      date: format(new Date(e.date), 'MMM dd'),
      mood: e.moodValue,
      emoji: e.moodEmoji,
    }));

  const config: ChartConfig = {
    mood: {
      label: "Mood Level",
      color: "hsl(var(--accent))",
    },
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg">Mood Trend</CardTitle>
          <CardDescription>Visualizing your emotional trajectory over the last 14 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="h-[250px] w-full">
            <AreaChart data={chartData} margin={{ left: -20, right: 10 }}>
              <defs>
                <linearGradient id="fillMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.2} />
              <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8} 
              />
              <YAxis 
                domain={[1, 5]} 
                ticks={[1, 2, 3, 4, 5]} 
                tickLine={false} 
                axisLine={false} 
                tick={{fontSize: 10}}
              />
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Area
                type="monotone"
                dataKey="mood"
                stroke="hsl(var(--accent))"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#fillMood)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg">Mood Frequency</CardTitle>
          <CardDescription>Breakdown of how often you felt each emotion.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="h-[250px] w-full">
            <BarChart data={chartData}>
               <CartesianGrid vertical={false} opacity={0.1} />
               <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={8} 
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar 
                dataKey="mood" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]} 
                barSize={20}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};
