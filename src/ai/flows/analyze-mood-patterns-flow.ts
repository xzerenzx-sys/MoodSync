'use server';
/**
 * @fileOverview An AI agent that analyzes mood entries over a selected period,
 * providing a summary of mood patterns and potential insights.
 *
 * - analyzeMoodPatterns - A function that handles the mood pattern analysis process.
 * - AnalyzeMoodPatternsInput - The input type for the analyzeMoodPatterns function.
 * - AnalyzeMoodPatternsOutput - The return type for the analyzeMoodPatterns function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MoodEntrySchema = z.object({
  date: z.string().describe('The date of the mood entry (ISO format).'),
  moodEmoji: z.string().describe('The emoji representing the mood.'),
  moodDescription: z.string().optional().describe('An optional short description of the mood.'),
});

const AnalyzeMoodPatternsInputSchema = z.object({
  moodEntries: z.array(MoodEntrySchema).describe('A list of mood entries, each with a date and an emoji.'),
  startDate: z.string().describe('The start date of the analysis period (ISO format).'),
  endDate: z.string().describe('The end date of the analysis period (ISO format).'),
});
export type AnalyzeMoodPatternsInput = z.infer<typeof AnalyzeMoodPatternsInputSchema>;

const AnalyzeMoodPatternsOutputSchema = z.object({
  summary: z.string().describe('An overall summary of the user\'s mood patterns during the period.'),
  insights: z.array(z.string()).describe('A list of potential contributing factors or insights into emotional well-being.'),
  dominantMood: z.string().describe('A description of the most frequent or prominent mood observed (e.g., "Generally positive", "Fluctuating").'),
  moodDistribution: z.array(z.object({
    emoji: z.string().describe('The mood emoji.'),
    count: z.number().describe('The frequency of this mood emoji.'),
  })).describe('A breakdown of the frequency of each mood emoji.'),
});
export type AnalyzeMoodPatternsOutput = z.infer<typeof AnalyzeMoodPatternsOutputSchema>;

export async function analyzeMoodPatterns(input: AnalyzeMoodPatternsInput): Promise<AnalyzeMoodPatternsOutput> {
  return analyzeMoodPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMoodPatternsPrompt',
  input: { schema: AnalyzeMoodPatternsInputSchema },
  output: { schema: AnalyzeMoodPatternsOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing emotional well-being based on mood entries.
Your task is to analyze the provided mood entries for the period between {{{startDate}}} and {{{endDate}}} and identify patterns, trends, and potential insights.

Here are the mood entries:
{{#each moodEntries}}
  Date: {{{date}}}, Mood: {{{moodEmoji}}}{{#if moodDescription}} ({{{moodDescription}}}){{/if}}
{{/each}}

Based on these entries, provide a summary of the mood patterns observed, highlight any dominant moods or significant fluctuations, and offer potential insights into factors that might be influencing the user's emotional well-being during this period.

Ensure your output is structured as a JSON object matching the following schema:
`,
});

const analyzeMoodPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeMoodPatternsFlow',
    inputSchema: AnalyzeMoodPatternsInputSchema,
    outputSchema: AnalyzeMoodPatternsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
