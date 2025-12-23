import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Application = {
  id: number;
  role: string;
  company: string;
  date: string;
  status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
};

const applications: Application[] = [
  { id: 1, role: 'Frontend Developer', company: 'Innovate Inc.', date: '2023-10-26', status: 'Interviewing' },
  { id: 2, role: 'Product Manager', company: 'Solutions Co.', date: '2023-10-24', status: 'Applied' },
  { id: 3, role: 'UX Designer', company: 'Creative LLC', date: '2023-10-22', status: 'Offer' },
  { id: 4, role: 'Backend Engineer', company: 'Data Systems', date: '2023-10-20', status: 'Rejected' },
  { id: 5, role: 'Software Engineer', company: 'Tech Giant', date: '2023-10-18', status: 'Interviewing' },
  { id: 6, role: 'Data Analyst', company: 'Analytics Corp', date: '2023-10-15', status: 'Applied' },
];

const columns = ['Applied', 'Interviewing', 'Offer', 'Rejected'] as const;

export default function ApplicationTrackerPage() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Application Tracker"
          description="Manage and track your job applications in one place."
        />
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Application
        </Button>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((status) => (
          <div key={status} className="flex flex-col gap-4 bg-muted/50 p-4 rounded-lg">
            <h2 className="font-headline text-lg font-semibold tracking-tight">{status}</h2>
            <div className="flex flex-col gap-4">
              {applications
                .filter((app) => app.status === status)
                .map((app) => (
                  <Card key={app.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base">{app.role}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">{app.company}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">{app.date}</span>
                        <Badge variant={
                            app.status === 'Offer' ? 'default' :
                            app.status === 'Rejected' ? 'destructive' :
                            'secondary'
                        }>{app.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
