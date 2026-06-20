
import { z } from 'zod';

export const formSchema = z.object({
  cropName: z.string().min(1, 'Please select a crop.'),
  seedVariety: z.string().min(1, 'Please enter a seed variety.'),
  cropStage: z.string().min(1, 'Please select a crop stage.'),
  sowingDate: z.date({
    required_error: 'A date of sowing is required.',
  }),
  landArea: z.string().min(1, 'Please enter farm area.').refine((val) => !isNaN(Number(val)), 'Must be a number'),
});
