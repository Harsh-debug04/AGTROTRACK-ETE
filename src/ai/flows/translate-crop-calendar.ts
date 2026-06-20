'use server';

/**
 * @fileOverview This file defines a Genkit flow for translating a crop calendar into a specified language.
 *
 * translateCropCalendar - A function that translates the crop calendar.
 * TranslateCropCalendarInput - The input type for the translateCropCalendar function.
 * TranslateCropCalendarOutput - The return type for the translateCropCalendar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateCropCalendarInputSchema = z.object({
  cropCalendar: z.string().describe('The crop calendar text to translate.'),
  targetLanguage: z.string().describe('The language to translate the crop calendar into.'),
});
export type TranslateCropCalendarInput = z.infer<typeof TranslateCropCalendarInputSchema>;

const TranslateCropCalendarOutputSchema = z.object({
  translatedCropCalendar: z.string().describe('The translated crop calendar text.'),
});
export type TranslateCropCalendarOutput = z.infer<typeof TranslateCropCalendarOutputSchema>;

export async function translateCropCalendar(
  input: TranslateCropCalendarInput
): Promise<TranslateCropCalendarOutput> {
  return translateCropCalendarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateCropCalendarPrompt',
  input: {schema: TranslateCropCalendarInputSchema},
  output: {schema: TranslateCropCalendarOutputSchema},
  prompt: `Translate the following crop calendar into {{{targetLanguage}}}.\n\nCrop Calendar:\n{{{cropCalendar}}}`,
});

const translateCropCalendarFlow = ai.defineFlow(
  {
    name: 'translateCropCalendarFlow',
    inputSchema: TranslateCropCalendarInputSchema,
    outputSchema: TranslateCropCalendarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
