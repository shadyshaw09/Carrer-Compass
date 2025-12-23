'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { optimizeLinkedInProfile, type OptimizeLinkedInProfileOutput } from '@/ai/flows/optimize-linkedin-profile.flow';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  resume: z.string().min(1, 'Resume content is required.'),
  jobDescription: z.string().min(1, 'Job description is required.'),
  linkedInProfile: z.string().min(1, 'LinkedIn profile content is required.'),
  industry: z.string().min(1, 'Industry is required.'),
  targetRoles: z.string().min(1, 'Target roles are required.'),
});

export default function LinkedInOptimizerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeLinkedInProfileOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resume: '',
      jobDescription: '',
      linkedInProfile: '',
      industry: '',
      targetRoles: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await optimizeLinkedInProfile(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to optimize profile. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const suggestionSections = [
    { title: 'Headline & Summary', key: 'summaryHeadlineSuggestions' },
    { title: 'Experience Section', key: 'experienceSectionSuggestions' },
    { title: 'Skills Section', key: 'skillsSectionSuggestions' },
    { title: 'Keyword Suggestions', key: 'keywordSuggestions' },
    { title: 'Overall Profile', key: 'overallProfileSuggestions' },
  ] as const;

  return (
    <div className="space-y-8">
      <PageHeader
        title="LinkedIn Profile Optimizer"
        description="Get AI-powered suggestions to make your LinkedIn profile stand out to recruiters."
      />
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="industry" render={({ field }) => (<FormItem><FormLabel>Industry</FormLabel><FormControl><Input placeholder="e.g., Technology, Healthcare" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="targetRoles" render={({ field }) => (<FormItem><FormLabel>Target Roles</FormLabel><FormControl><Input placeholder="e.g., Software Engineer, Product Manager" {...field} /></FormControl><FormMessage /></FormItem>)} />
              </div>
              <FormField control={form.control} name="resume" render={({ field }) => (<FormItem><FormLabel>Resume Content</FormLabel><FormControl><Textarea placeholder="Paste your resume content here..." rows={8} {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="jobDescription" render={({ field }) => (<FormItem><FormLabel>Target Job Description</FormLabel><FormControl><Textarea placeholder="Paste a target job description here..." rows={8} {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="linkedInProfile" render={({ field }) => (<FormItem><FormLabel>Your LinkedIn Profile Content</FormLabel><FormControl><Textarea placeholder="Paste your current LinkedIn profile content here..." rows={8} {...field} /></FormControl><FormMessage /></FormItem>)} />
              
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (<Loader2 className="mr-2 h-4 w-4 animate-spin" />) : (<Wand2 className="mr-2 h-4 w-4" />)}
                Optimize My Profile
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="p-6 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-accent" />
            <p className="mt-4 text-muted-foreground">AI is analyzing your profile and crafting optimization suggestions...</p>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="h-6 w-6 text-accent" />
              Your LinkedIn Optimization Plan
            </CardTitle>
            <CardDescription>
              Implement these suggestions to improve your profile's visibility and impact.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full space-y-2">
              {suggestionSections.map((section, index) => {
                const suggestions = result[section.key];
                if (!suggestions || suggestions.length === 0) return null;
                return (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline bg-muted px-4 rounded-md">
                      {section.title}
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 px-4">
                      <ul className="list-disc list-outside space-y-2 pl-5 text-muted-foreground">
                        {suggestions.map((suggestion, sIndex) => (
                          <li key={sIndex}>{suggestion}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
