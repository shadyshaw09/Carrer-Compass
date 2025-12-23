'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateResumeActionPlan, type ResumeActionPlanOutput } from '@/ai/flows/resume-action-plan.flow';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const formSchema = z.object({
  resume: z.custom<FileList>((v) => v instanceof FileList && v.length > 0, {
    message: 'A resume file is required.',
  }),
});

export default function ResumeAnalysisPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResumeActionPlanOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    try {
      const file = values.resume[0];
      const resumeDataUri = await fileToDataUri(file);
      const response = await generateResumeActionPlan({ resumeDataUri });
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to generate the action plan. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const parseActionPlan = (plan: string) => {
    const weeks = plan.split(/Week \d+:/i).filter(s => s.trim() !== '');
    return weeks.map((weekContent, index) => ({
      title: `Week ${index + 1}`,
      content: weekContent.trim(),
    }));
  };
  
  const weeklyPlan = result ? parseActionPlan(result.actionPlan) : [];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resume Analysis"
        description="Upload your resume to get a personalized 4-week action plan."
      />
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="resume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Resume File</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => field.onChange(e.target.files)}
                      />
                    </FormControl>
                    <FormDescription>
                      Upload your resume in PDF, DOC, DOCX, or TXT format.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Analyze Resume
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="p-6 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-accent" />
            <p className="mt-4 text-muted-foreground">
              Our AI is analyzing your resume and crafting your action plan...
            </p>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="h-6 w-6 text-accent" />
              Your 4-Week Action Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
             <Accordion type="single" collapsible className="w-full" defaultValue="Week 1">
              {weeklyPlan.map((week, index) => (
                <AccordionItem value={week.title} key={index}>
                  <AccordionTrigger className="text-lg font-semibold">{week.title}</AccordionTrigger>
                  <AccordionContent className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                    {week.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
