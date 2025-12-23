// src/ai/flows/resume-action-plan.flow.ts
'use server';
/**
 * @fileOverview Generates a personalized 4-week action plan based on a user's resume.
 *
 * - generateResumeActionPlan - A function that generates the resume action plan.
 * - ResumeActionPlanInput - The input type for the generateResumeActionPlan function.
 * - ResumeActionPlanOutput - The return type for the generateResumeActionPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeActionPlanInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A resume document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ResumeActionPlanInput = z.infer<typeof ResumeActionPlanInputSchema>;

const ResumeActionPlanOutputSchema = z.object({
  actionPlan: z.string().describe('A detailed 4-week action plan to improve the resume and skills.'),
});
export type ResumeActionPlanOutput = z.infer<typeof ResumeActionPlanOutputSchema>;

export async function generateResumeActionPlan(input: ResumeActionPlanInput): Promise<ResumeActionPlanOutput> {
  return resumeActionPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeActionPlanPrompt',
  input: {schema: ResumeActionPlanInputSchema},
  output: {schema: ResumeActionPlanOutputSchema},
  prompt: `You are a career mentor expert. Your task is to analyze the resume and provide a personalized 4-week action plan with actionable steps to improve the resume and skills.

  Resume:
  {{media url=resumeDataUri}}
  
  Provide a detailed 4-week action plan with specific tasks to enhance the resume's content, structure, and overall impact. Also, identify any skills that need improvement and recommend specific resources or courses.
  `,
});

const resumeActionPlanFlow = ai.defineFlow(
  {
    name: 'resumeActionPlanFlow',
    inputSchema: ResumeActionPlanInputSchema,
    outputSchema: ResumeActionPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
