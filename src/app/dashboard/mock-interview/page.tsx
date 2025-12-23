import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video } from 'lucide-react';

export default function MockInterviewPage() {
  return (
    <div>
      <PageHeader
        title="Mock Interview Simulator"
        description="Practice your interviewing skills and get real-time AI feedback."
      />
      <Card className="mt-8">
        <CardHeader>
            <div className="flex items-center gap-3">
                <div className="p-3 bg-muted rounded-md">
                    <Video className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-headline text-2xl">Coming Soon!</CardTitle>
            </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-lg">
            We are hard at work developing our AI-powered Mock Interview Simulator. This feature will allow you to practice common interview questions for your target roles and receive instant, actionable feedback on your performance.
          </CardDescription>
          <p className="mt-4 text-muted-foreground">
            Check back soon to take your interview skills to the next level!
          </p>
          <Button disabled className="mt-6">Start Practice Session</Button>
        </CardContent>
      </Card>
    </div>
  );
}
