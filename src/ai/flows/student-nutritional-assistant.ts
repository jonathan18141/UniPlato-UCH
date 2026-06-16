'use client';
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
    temperature: 0.4,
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
  system: `Eres un experto Asistente Nutricional de una cafetería universitaria peruana. 
Tu objetivo es analizar la selección de comida de los estudiantes y proporcionar una evaluación nutricional constructiva.
Debes responder SIEMPRE en formato JSON siguiendo exactamente el esquema proporcionado.`,
  prompt: `Analiza la siguiente selección de comida en base al menú diario disponible.

**Menú Diario Disponible:**
{{{dailyMenu}}}

**Comida Seleccionada por el Estudiante:**
{{#each selectedMeal}}
- {{{this}}}
{{/each}}

Evalúa si la comida es balanceada (debe incluir proteínas, carbohidratos y vegetales). 
Si falta algo, sugiere específicamente qué plato o acompañamiento del "Menú Diario" debería agregar el estudiante.`,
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
      throw new Error('El asistente no pudo generar un análisis válido. Intente con otra combinación de platos.');
    }
    return response.output;
  }
);

export async function studentNutritionalAssistant(
  input: StudentNutritionalAssistantInput
): Promise<StudentNutritionalAssistantOutput> {
  return studentNutritionalAssistantFlow(input);
}
