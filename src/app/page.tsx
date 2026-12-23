import { HookGrid } from "@/components/hook-grid";
import { hooks } from "@/data/hooks";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight">HookHub</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Discover open source hooks for Claude Code.
        </p>
      </header>
      <main>
        <HookGrid hooks={hooks} />
      </main>
    </div>
  );
}
