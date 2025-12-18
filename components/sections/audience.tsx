import { GlowCard } from "@/components/ui/glow-card";
import { Scissors, Podcast, Video, LineChart } from "lucide-react";

const cards = [
  { icon: Scissors, title: "Canais de Cortes", desc: "Perfeito para quem quer automatizar a criação de cortes" },
  { icon: Podcast, title: "Estúdios de Podcast", desc: "Transforme podcasts longos em clips envolventes" },
  { icon: Video, title: "Criadores de Conteúdo", desc: "Multiplique seu conteúdo para todas as plataformas" },
  { icon: LineChart, title: "Agências de Marketing", desc: "Escale a produção de conteúdo para seus clientes" },
];

export function Audience() {
  return (
    <section className="mt-24">
      <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
        Para quem é o <span className="text-grad">Mãos de Tesoura</span>?
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {cards.map((c) => (
          <GlowCard key={c.title} className="p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <c.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-sm font-bold text-zinc-100">{c.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{c.desc}</p>
          </GlowCard>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Siga o exemplo dos maiores <span className="text-grad">produtores de conteúdo</span>
        </h3>
        <p className="mt-3 text-sm text-zinc-400">e reutilize seus vídeos longos de forma eficaz</p>
      </div>
    </section>
  );
}