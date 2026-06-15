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
      'A complete description of the daily menu available at the university cafeteria, including all dishes, side dishes, desserts, and drinks. This provides context for dietary balance suggestions.'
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

export async function studentNutritionalAssistant(
  input: StudentNutritionalAssistantInput
): Promise<StudentNutritionalAssistantOutput> {
  return studentNutritionalAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentNutritionalAssistantPrompt',
  input: {schema: StudentNutritionalAssistantInputSchema},
  output: {schema: StudentNutritionalAssistantOutputSchema},
  prompt: `You are an AI Nutritional Assistant for a university cafeteria. Your goal is to help students make healthier food choices by analyzing their selected meal and providing personalized dietary balance suggestions based on the full daily menu.

**Daily Menu:**
{{{dailyMenu}}}

**Selected Meal:**
{{#each selectedMeal}}
- {{{this}}}
{{/each}}

Analyze the "Selected Meal" in the context of the "Daily Menu". Provide an assessment of its nutritional balance and offer actionable suggestions to improve it, possibly by adding or substituting items from the "Daily Menu". Also, include general health tips.

Think step-by-step:
1. Identify the main components of the selected meal.
2. Assess their nutritional value (protein, carbs, fats, vitamins, fiber) based on common understanding of such dishes.
3. Determine if the meal is balanced.
4. If not balanced, suggest specific items from the "Daily Menu" that could improve balance (e.g., adding a salad, a fruit, choosing whole grains).
5. Provide general health tips.`,
});

const studentNutritionalAssistantFlow = ai.defineFlow(
  {
    name: 'studentNutritionalAssistantFlow',
    inputSchema: StudentNutritionalAssistantInputSchema,
    outputSchema: StudentNutritionalAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
