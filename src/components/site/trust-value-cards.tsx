import { Handshake, Home, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const values = [
  {
    title: "Convenient",
    body: "We come to where the vehicle already is, when it is safe and practical to do the work.",
    icon: Home
  },
  {
    title: "Honest",
    body: "We explain what fits mobile work, what needs a shop, and what it should cost before work begins.",
    icon: ShieldCheck
  },
  {
    title: "Local",
    body: "Built for Searcy, Beebe, Harding families, church connections, and nearby Arkansas communities.",
    icon: Handshake
  }
];

export function TrustValueCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {values.map((value) => {
        const Icon = value.icon;
        return (
          <Card key={value.title}>
            <CardHeader>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle>{value.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-muted-foreground">{value.body}</CardContent>
          </Card>
        );
      })}
    </div>
  );
}
