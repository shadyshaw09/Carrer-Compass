'use server';
/**
 * @fileOverview Provides suggestions to optimize a LinkedIn profile for target roles.
 *
 * - optimizeLinkedInProfile - A function that provides LinkedIn profile optimization suggestions.
 * - OptimizeLinkedInProfileInput - The input type for the optimizeLinkedInProfile function.
 * - OptimizeLinkedInProfileOutput - The return type for the optimizeLinkedInProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeLinkedInProfileInputSchema = z.object({
  resume: z.string().describe('The user\'s resume text.'),
  jobDescription: z.string().describe('The target job description.'),
  linkedInProfile: z.string().describe('The text content of the user\'s LinkedIn profile.'),
  industry: z.string().describe('The industry the user is targeting.'),
  targetRoles: z.string().describe('The specific job roles the user is targeting.'),
});
export type OptimizeLinkedInProfileInput = z.infer<typeof OptimizeLinkedInProfileInputSchema>;

const OptimizeLinkedInProfileOutputSchema = z.object({
  summaryHeadlineSuggestions: z.array(z.string()).describe('Suggestions for improving the LinkedIn profile summary/headline.'),
  experienceSectionSuggestions: z.array(z.string()).describe('Suggestions for optimizing the experience section of the LinkedIn profile.'),
  skillsSectionSuggestions: z.array(z.string()).describe('Suggestions for optimizing the skills section of the LinkedIn profile.'),
  keywordSuggestions: z.array(z.string()).describe('Keywords to incorporate into the LinkedIn profile.'),
  overallProfileSuggestions: z.array(z.string()).describe('Overall suggestions for improving the LinkedIn profile.'),
});
export type OptimizeLinkedInProfileOutput = z.infer<typeof OptimizeLinkedInProfileOutputSchema>;

export async function optimizeLinkedInProfile(input: OptimizeLinkedInProfileInput): Promise<OptimizeLinkedInProfileOutput> {
  return optimizeLinkedInProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeLinkedInProfilePrompt',
  input: {schema: OptimizeLinkedInProfileInputSchema},
  output: {schema: OptimizeLinkedInProfileOutputSchema},
  prompt: `You are an expert career coach specializing in LinkedIn profile optimization. Given the user's resume, target job description, existing LinkedIn profile, industry, and target roles, provide actionable suggestions to improve their LinkedIn profile.

Resume:
{{resume}}

Job Description:
{{jobDescription}}

LinkedIn Profile:
{{linkedInProfile}}

Industry:
{{industry}}

Target Roles:
{{targetRoles}}

Provide suggestions for the following areas:
- Summary/Headline
- Experience Section
- Skills Section
- Keywords to incorporate
- Overall profile improvements

Ensure that suggestions are tailored to the provided resume, job description, and target roles. Be specific and provide examples where possible.
`,
});

const optimizeLinkedInProfileFlow = ai.defineFlow(
  {
    name: 'optimizeLinkedInProfileFlow',
    inputSchema: OptimizeLinkedInProfileInputSchema,
    outputSchema: OptimizeLinkedInProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
