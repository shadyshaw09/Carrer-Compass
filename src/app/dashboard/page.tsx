import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { navItems } from '@/lib/constants';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const features = navItems.filter((item) => item.href !== '/dashboard');
  const featureImages = Object.fromEntries(
    PlaceHolderImages.filter(p => features.some(f => p.id === f.href.split('/').pop())).map(p => [p.id, p])
  );

  return (
    <div>
      <PageHeader
        title="Welcome to CareerCompass"
        description="Your personal AI-powered career mentor. Let's get started."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const featureId = feature.href.split('/').pop() ?? '';
          const image = featureImages[featureId];
          return (
            <Card key={feature.href} className="flex flex-col overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
              {image && (
                 <div className="relative h-48 w-full">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                    />
                 </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-md">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Access the {feature.title.toLowerCase()} tool to boost your career prospects.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Link href={feature.href} passHref className="w-full">
                  <Button variant="outline" className="w-full group">
                    Go to {feature.label}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
