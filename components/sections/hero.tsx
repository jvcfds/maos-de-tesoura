import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import Aurora from "@/components/ui/AuroraBackground";
import { Sparkles, Users, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-28 pb-28">
  {/* ================= BACKGROUND ================= */}
  <div className="absolute inset-x-0 -top-20 bottom-0 -z-10 pointer-events-none">
    <Aurora
      colorStops={["#5227FF", "#7C6CFF", "#A89CFF"]}
      amplitude={1.05}
      blend={0.45}
      speed={0.6}
    />

    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black" />
  </div>

      {/* ================= CONTEÚDO ================= */}
      <div className="relative mx-auto max-w-7xl px-6 grid items-center gap-20 md:grid-cols-2">
        
        {/* LEFT */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs text-primary">
            <Sparkles className="h-4 w-4" />
            Aumente seu engajamento e viralize
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Crie vídeos{" "}
            <span className="text-grad">facilmente</span>
            <br />
            com nossa <span className="text-grad">IA</span>!
          </h1>

          <p className="mt-5 max-w-xl text-base text-zinc-300">
            Gere cortes até{" "}
            <strong className="text-white">10x mais rápidos</strong> com nossa
            Inteligência Artificial e transforme vídeos longos em conteúdo viral.
          </p>

          <div className="mt-6 flex gap-3">
            <input
              className="h-12 w-full rounded-full border border-white/10 bg-black/40 px-5 text-sm backdrop-blur outline-none focus:border-primary/40"
              placeholder="Cole o link do YouTube aqui"
            />

            <Button
  className="
    h-12 px-8
    flex items-center justify-center
    bg-primary text-black font-semibold
    leading-none
    shadow-glow
    transition
    hover:scale-[1.03]
    active:scale-100
  "
>
  Teste Grátis
</Button>
          </div>

          <p className="mt-3 text-xs text-zinc-400">
            YouTube Shorts • Instagram Reels • TikTok
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            <Stat icon={<Sparkles />} value="10x" label="Mais rápido" />
            <Stat icon={<Users />} value="50k+" label="Criadores" />
            <Stat icon={<TrendingUp />} value="95%" label="Satisfação" />
          </div>
        </div>

        {/* RIGHT */}
        <GlowCard className="p-4">
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              allowFullScreen
            />
          </div>
        </GlowCard>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: any) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur">
      <div className="text-primary">{icon}</div>
      <div className="mt-2 text-2xl font-extrabold text-primary">{value}</div>
      <div className="text-xs text-zinc-400">{label}</div>
    </div>
  );
}