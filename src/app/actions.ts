
"use server";

import { generateCropCalendar } from "@/ai/flows/generate-crop-calendar";
import { formSchema } from "@/lib/schemas";
import { z } from "zod";

export async function generateCalendarAction(
  values: z.infer<typeof formSchema>
) {
  const parsedValues = formSchema.safeParse(values);

  if (!parsedValues.success) {
    throw new Error("Invalid input.");
  }
  
  // This part is removed as per the user's request to not use AI for the calendar.
  // The dashboard page will now show a static calendar.
  // If you want to re-enable AI generation, you can uncomment the following lines.
  /*
  try {
    const result = await generateCropCalendar(parsedValues.data);
    return result;
  } catch (error) {
    console.error("Error generating crop calendar:", error);
    throw new Error(
      "An unexpected error occurred while communicating with the AI. Please try again."
    );
  }
  */

  // Returning a mock response as we are not calling the AI flow.
  return {
    cropCalendar: "This is a static calendar based on the new design."
  };
}
