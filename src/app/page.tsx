import { GameUI } from "@/components/game/GameUI";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative">
      <div className="absolute inset-0 bg-grid-slate-100/10 [mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]"></div>
      <GameUI />
    </main>
  );
}
