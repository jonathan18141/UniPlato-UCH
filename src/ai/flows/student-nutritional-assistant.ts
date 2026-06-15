'use server';
/**
 * @fileOverview An AI Nutritional Assistant for university students.
 *
 * - studentNutritionalAssistant - A function that analyzes a student's selected meal and provides dietary balance suggestions.
 * - StudentNutritionalAssistantInput - The input type for the studentNutritionalAssistant function.
 * - StudentNutritionalAssistantOutput - The return type for the studentNutritionalAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentNutritionalAssistantInputSchema = z.object({
  selectedMeal: z
    .array(z.string())
    .describe('An array of names of the dishes selected by the student.'),
  dailyMenu: z
    .string()
    .describe(
      'A complete description of the daily menu available at the university cafeteria, including all dishes, side dishes, desserts, and drinks.'
    ),
});
export type StudentNutritionalAssistantInput = z.infer<
  typeof StudentNutritionalAssistantInputSchema
>;

const StudentNutritionalAssistantOutputSchema = z.object({
  isBalanced: z
    .boolean()
    .describe(
      'True if the selected meal is nutritionally balanced according to general dietary guidelines, false otherwise.'
    ),
  balanceAnalysis: z
    .string()
    .describe(
      'A detailed explanation of the nutritional balance of the selected meal, highlighting strengths and weaknesses.'
    ),
  suggestions: z
    .array(z.string())
    .describe(
      'Personalized suggestions to improve the dietary balance of the meal, possibly recommending additions or alternatives from the daily menu.'
    ),
  healthTips: z
    .array(z.string())
    .describe(
      'General health and nutrition tips related to the selected meal or overall dietary habits.'
    ),
});
export type StudentNutritionalAssistantOutput = z.infer<
  typeof StudentNutritionalAssistantOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'studentNutritionalAssistantPrompt',
  input: {schema: StudentNutritionalAssistantInputSchema},
  output: {schema: StudentNutritionalAssistantOutputSchema},
  prompt: `You are an expert AI Nutritional Assistant for a university cafeteria. Your goal is to help students make healthier food choices.

Analyze the student's selected meal in the context of the full daily menu provided.

**Daily Menu:**
{{{dailyMenu}}}

**Selected Meal:**
{{#each selectedMeal}}
- {{{this}}}
{{/each}}

Provide an assessment of its nutritional balance. If the meal is not balanced, suggest specific items from the "Daily Menu" that could improve it (e.g., adding a specific salad, fruit, or changing a drink). Include actionable health tips.

Ensure the output is informative, encouraging, and follows the required structure.`,
});

const studentNutritionalAssistantFlow = ai.defineFlow(
  {
    name: 'studentNutritionalAssistantFlow',
    inputSchema: StudentNutritionalAssistantInputSchema,
    outputSchema: StudentNutritionalAssistantOutputSchema,
  },
  async (input) => {
    const response = await prompt(input);
    if (!response.output) {
      throw new Error('Failed to generate nutritional analysis');
    }
    return response.output;
  }
);

export async function studentNutritionalAssistant(
  input: StudentNutritionalAssistantInput
): Promise<StudentNutritionalAssistantOutput> {
  return studentNutritionalAssistantFlow(input);
}
