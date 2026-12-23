import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Hook } from "@/data/hooks";

interface HookCardProps {
  hook: Hook;
}

export function HookCard({ hook }: HookCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2">
        <CardTitle>
          <h2>{hook.name}</h2>
        </CardTitle>
        <Badge variant="secondary">{hook.category}</Badge>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground">{hook.description}</p>
      </CardContent>
      <CardFooter>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex items-center gap-1 rounded-sm font-medium underline-offset-4 outline-offset-4 outline-foreground hover:underline focus-visible:outline-2"
        >
          View on GitHub
          <span className="sr-only">: {hook.name} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </CardFooter>
    </Card>
  );
}
