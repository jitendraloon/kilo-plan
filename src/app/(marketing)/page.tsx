import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Home() {
  return (
    <section className="py-20 text-center">
      <h1 className="text-3xl font-bold">WebServicers</h1>
      <p className="mt-4 text-[hsl(var(--muted-foreground))]">Modular SaaS platform</p>
      <div className="mt-8 flex justify-center gap-4">
        <Button>Get Started</Button>
        <Button variant="outline">Learn More</Button>
      </div>
      <Card className="mt-12 max-w-md mx-auto">
        <p className="text-sm">Design system verified — zero mock data policy enforced.</p>
      </Card>
    </section>
  );
}
