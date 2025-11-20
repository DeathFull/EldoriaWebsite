import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero.tsx";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div>
      <Hero />
      <div>Hello, TanStack Router!</div>
    </div>
  );
}
