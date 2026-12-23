import { HookCard } from "@/components/hook-card";
import type { Hook } from "@/data/hooks";

interface HookGridProps {
  hooks: Hook[];
}

export function HookGrid({ hooks }: HookGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {hooks.map((hook) => (
        <li key={hook.id}>
          <HookCard hook={hook} />
        </li>
      ))}
    </ul>
  );
}
