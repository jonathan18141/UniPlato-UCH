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
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
  prompt: `Eres un experto Asistente Nutricional de una cafetería universitaria. Tu objetivo es ayudar a los estudiantes a tomar decisiones alimenticias más saludables.

Analiza la comida seleccionada por el estudiante en el contexto de todo el menú diario proporcionado.

**Menú Diario:**
{{{dailyMenu}}}

**Comida Seleccionada:**
{{#each selectedMeal}}
- {{{this}}}
{{/each}}

Proporciona una evaluación de su equilibrio nutricional. Si la comida no es balanceada, sugiere artículos específicos del "Menú Diario" que podrían mejorarla (por ejemplo, añadir una ensalada específica, una fruta o cambiar una bebida). Incluye consejos de salud prácticos.

Asegúrate de que la salida sea informativa, alentadora y siga la estructura requerida.`,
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
      throw new Error('El asistente no pudo procesar la solicitud. Por favor, intente con una selección diferente.');
    }
    return response.output;
  }
);

export async function studentNutritionalAssistant(
  input: StudentNutritionalAssistantInput
): Promise<StudentNutritionalAssistantOutput> {
  return studentNutritionalAssistantFlow(input);
}
