'use server';

/**
 * @fileOverview Generates a personalized crop calendar based on user inputs.
 *
 * - generateCropCalendar - A function that generates the crop calendar.
 * - GenerateCropCalendarInput - The input type for the generateCropCalendar function.
 * - GenerateCropCalendarOutput - The return type for the generateCropCalendar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCropCalendarInputSchema = z.object({
  cropName: z.string().describe('The name of the crop.'),
  seedVariety: z.string().describe('The variety of seed used for the crop.'),
  cropStage: z.string().describe('The current stage of the crop.'),
  language: z.string().optional().default('en').describe('Language to provide the calendar in.'),
});
export type GenerateCropCalendarInput = z.infer<typeof GenerateCropCalendarInputSchema>;

const GenerateCropCalendarOutputSchema = z.object({
  cropCalendar: z.string().describe('A detailed crop calendar with timelines, steps, and recommendations.'),
});
export type GenerateCropCalendarOutput = z.infer<typeof GenerateCropCalendarOutputSchema>;

export async function generateCropCalendar(input: GenerateCropCalendarInput): Promise<GenerateCropCalendarOutput> {
  return generateCropCalendarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCropCalendarPrompt',
  input: {schema: GenerateCropCalendarInputSchema},
  output: {schema: GenerateCropCalendarOutputSchema},
  prompt: `You are an expert agricultural advisor. Generate a detailed crop calendar for the following inputs, providing specific timelines, steps, and recommendations for sowing, harvesting, irrigation, pest control, and fertilization. Consider the location and land type to tailor the calendar to the specific conditions. Provide weather alerts in your recommendation.

Crop Name: {{{cropName}}}
Seed Variety: {{{seedVariety}}}
Current Crop Stage: {{{cropStage}}}

Provide the response in {{{language}}} language.
`,
});

const generateCropCalendarFlow = ai.defineFlow(
  {
    name: 'generateCropCalendarFlow',
    inputSchema: GenerateCropCalendarInputSchema,
    outputSchema: GenerateCropCalendarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
