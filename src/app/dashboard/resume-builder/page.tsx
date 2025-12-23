'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { atsResumeCreation, type AtsResumeCreationOutput } from '@/ai/flows/ats-resume-creation-flow';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { Loader2, PlusCircle, Sparkles, Trash2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { CopyButton } from '@/components/copy-button';

const experienceSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  company: z.string().min(1, 'Company is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  description: z.string().min(1, 'Description is required'),
});

const educationSchema = z.object({
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  description: z.string().optional(),
});

const formSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  linkedin: z.string().url('Invalid URL').optional().or(z.literal('')),
  github: z.string().url('Invalid URL').optional().or(z.literal('')),
  skills: z.string().min(1, 'Please list some skills'),
  objective: z.string().min(1, 'Objective is required'),
  targetJobDescription: z.string().min(1, 'Job description is required'),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  certifications: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ResumeBuilderPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AtsResumeCreationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      linkedin: '',
      github: '',
      skills: '',
      objective: '',
      targetJobDescription: '',
      experience: [{ title: '', company: '', startDate: '', endDate: '', description: '' }],
      education: [{ institution: '', degree: '', startDate: '', endDate: '', description: '' }],
      certifications: '',
    },
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: 'experience' });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: 'education' });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setResult(null);

    const input = {
      ...values,
      skills: values.skills.split(',').map(s => s.trim()),
      certifications: values.certifications?.split(',').map(s => s.trim()) || [],
    };

    try {
      const response = await atsResumeCreation(input);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to generate the resume. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="ATS-Friendly Resume Builder"
        description="Fill in your details to generate a professional, ATS-optimized resume with AI."
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="name" render={({ field }) => <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField control={form.control} name="email" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField control={form.control} name="phone" render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField control={form.control} name="linkedin" render={({ field }) => <FormItem><FormLabel>LinkedIn URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField control={form.control} name="github" render={({ field }) => <FormItem><FormLabel>GitHub URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader><CardTitle>Career Objective & Skills</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <FormField control={form.control} name="objective" render={({ field }) => <FormItem><FormLabel>Career Objective / Summary</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>} />
              <FormField control={form.control} name="skills" render={({ field }) => <FormItem><FormLabel>Skills</FormLabel><FormControl><Input {...field} placeholder="Leadership, React, Project Management" /></FormControl><FormDescription>Enter skills separated by commas.</FormDescription><FormMessage /></FormItem>} />
              <FormField control={form.control} name="certifications" render={({ field }) => <FormItem><FormLabel>Certifications (Optional)</FormLabel><FormControl><Input {...field} /></FormControl><FormDescription>Enter certifications separated by commas.</FormDescription><FormMessage /></FormItem>} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Work Experience</CardTitle>
              <CardDescription>Add your relevant work history.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {expFields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name={`experience.${index}.title`} render={({ field }) => <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2020" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Present" {...field} /></FormControl><FormMessage /></FormMessage /></FormItem>} />
                  </div>
                  <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>} />
                  {expFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExp(index)}><Trash2 className="h-4 w-4" /></Button>}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={() => appendExp({ title: '', company: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Experience</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
              <CardDescription>Detail your educational background.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {eduFields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => <FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => <FormItem><FormLabel>Degree/Field of Study</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`education.${index}.startDate`} render={({ field }) => <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormMessage /></FormItem>} />
                    <FormField control={form.control} name={`education.${index}.endDate`} render={({ field }) => <FormItem><FormLabel>End Date</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormMessage /></FormItem>} />
                  </div>
                  <FormField control={form.control} name={`education.${index}.description`} render={({ field }) => <FormItem><FormLabel>Description (Optional)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>} />
                  {eduFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEdu(index)}><Trash2 className="h-4 w-4" /></Button>}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={() => appendEdu({ institution: '', degree: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Education</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader><CardTitle>Target Job</CardTitle></CardHeader>
            <CardContent>
              <FormField control={form.control} name="targetJobDescription" render={({ field }) => <FormItem><FormLabel>Target Job Description</FormLabel><FormControl><Textarea {...field} rows={8} /></FormControl><FormDescription>Paste the job description you are applying for to tailor your resume.</FormDescription><FormMessage /></FormItem>} />
            </CardContent>
          </Card>

          <Button type="submit" size="lg" disabled={isLoading} className="w-full md:w-auto">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate My Resume
          </Button>
        </form>
      </Form>

      {isLoading && <Card className="mt-8"><CardContent className="p-6 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-accent" /><p className="mt-4 text-muted-foreground">Generating your ATS-friendly resume...</p></CardContent></Card>}

      {result && (
        <Card className="mt-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center gap-2 font-headline"><Sparkles className="h-6 w-6 text-accent" />Your Generated Resume</CardTitle>
                <CardDescription>This resume is optimized for Applicant Tracking Systems (ATS).</CardDescription>
              </div>
              <CopyButton textToCopy={result.resume} />
            </div>
          </CardHeader>
          <CardContent>
            <pre className="p-4 bg-muted rounded-md whitespace-pre-wrap font-code text-sm overflow-auto">{result.resume}</pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
