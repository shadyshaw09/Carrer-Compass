'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating an ATS-friendly resume.
 *
 * The flow takes user data and generates a resume optimized for Applicant Tracking Systems (ATS).
 * It includes functions for generating the resume and defining the input/output schemas.
 *
 * @exports atsResumeCreation - The main function to trigger the resume creation flow.
 * @exports AtsResumeCreationInput - The input type for the atsResumeCreation function.
 * @exports AtsResumeCreationOutput - The output type for the atsResumeCreation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the ATS resume creation flow.
const AtsResumeCreationInputSchema = z.object({
  name: z.string().describe('The full name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  phone: z.string().describe('The phone number of the user.'),
  linkedin: z.string().url().optional().describe('The LinkedIn profile URL of the user.'),
  github: z.string().url().optional().describe('The GitHub profile URL of the user.'),
  skills: z.array(z.string()).describe('An array of skills the user possesses.'),
  experience: z.array(z.object({
    title: z.string().describe('The job title.'),
    company: z.string().describe('The company name.'),
    startDate: z.string().describe('The start date of the job (e.g., Jan 2020).'),
    endDate: z.string().describe('The end date of the job (e.g., Dec 2022), or "Present" if still employed.'),
    description: z.string().describe('A description of the job responsibilities and achievements.'),
  })).describe('An array of work experiences.'),
  education: z.array(z.object({
    institution: z.string().describe('The name of the educational institution.'),
    degree: z.string().describe('The degree earned.'),
    startDate: z.string().describe('The start date of the education (e.g., Sep 2016).'),
    endDate: z.string().describe('The end date of the education (e.g., May 2020).'),
    description: z.string().optional().describe('A description of relevant coursework or achievements.'),
  })).describe('An array of educational experiences.'),
  certifications: z.array(z.string()).optional().describe('An array of certifications the user possesses.'),
  objective: z.string().describe('A brief career objective or summary.'),
  targetJobDescription: z.string().describe('The job description the resume is tailored for.'),
});

export type AtsResumeCreationInput = z.infer<typeof AtsResumeCreationInputSchema>;

// Define the output schema for the ATS resume creation flow.
const AtsResumeCreationOutputSchema = z.object({
  resume: z.string().describe('The generated ATS-friendly resume in plain text format.'),
});

export type AtsResumeCreationOutput = z.infer<typeof AtsResumeCreationOutputSchema>;

// Define the ATS resume creation flow.
const atsResumeCreationFlow = ai.defineFlow(
  {
    name: 'atsResumeCreationFlow',
    inputSchema: AtsResumeCreationInputSchema,
    outputSchema: AtsResumeCreationOutputSchema,
  },
  async (input) => {
    const {output} = await atsResumeCreationPrompt(input);
    return output!;
  }
);

// Define the prompt for the ATS resume creation.
const atsResumeCreationPrompt = ai.definePrompt({
  name: 'atsResumeCreationPrompt',
  input: {schema: AtsResumeCreationInputSchema},
  output: {schema: AtsResumeCreationOutputSchema},
  prompt: `You are an expert resume writer, skilled in creating ATS-friendly resumes.

  Based on the user's information and the target job description, create a resume that is optimized for Applicant Tracking Systems (ATS).
  The resume should be in plain text format and easy to parse by machines.

  User Information:
  Name: {{{name}}}
  Email: {{{email}}}
  Phone: {{{phone}}}
  LinkedIn: {{{linkedin}}}
  GitHub: {{{github}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Experience:
  {{#each experience}}
  Title: {{{title}}}
  Company: {{{company}}}
  Start Date: {{{startDate}}}
  End Date: {{{endDate}}}
  Description: {{{description}}}
  {{/each}}

  Education:
  {{#each education}}
  Institution: {{{institution}}}
  Degree: {{{degree}}}
  Start Date: {{{startDate}}}
  End Date: {{{endDate}}}
  Description: {{{description}}}
  {{/each}}

  Certifications: {{#if certifications}}{{#each certifications}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  Objective: {{{objective}}}

  Target Job Description:
  {{{targetJobDescription}}}

  Ensure the resume includes:
  - A professional summary or objective statement.
  - Quantifiable achievements in the experience section.
  - Relevant skills that match the job description.
  - Proper formatting for easy parsing by ATS systems.

  Your output MUST be the plain text resume and nothing else.
  `,
});

/**
 * Generates an ATS-friendly resume based on the provided input.
 * @param input - The input data for generating the resume.
 * @returns A promise that resolves to the generated resume.
 */
export async function atsResumeCreation(input: AtsResumeCreationInput): Promise<AtsResumeCreationOutput> {
  return atsResumeCreationFlow(input);
}

