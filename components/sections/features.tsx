import { GlowCard } from "@/components/ui/glow-card";
import { Lightbulb, Scissors, Captions, Target } from "lucide-react";

const items = [
  { icon: Target, title: "Recomendações Personalizadas", desc: "Receba recomendações para os melhores cortes com nossa IA." },
  { icon: Scissors, title: "Transforme em Shorts", desc: "Transforme clips no formato mais popular das redes sociais e viralize!" },
  { icon: Captions, title: "Legendas Estilizadas", desc: "Estilize fontes, animações e caixas de destaque e salve configurações." },
  { icon: Lightbulb, title: "Inspirações de Título e Copy", desc: "Otimize tempo com sugestões criativas para títulos e descrições." },
];

export function Features() {
  return (
    <section id="como-funciona" className="pt-24">
      <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
        O assistente de IA perfeito para gerar <span className="text-grad">cortes de podcast e lives</span>
      </h2>
      <p className="mt-3 text-center text-sm text-zinc-400">De forma simples e automatizada</p>

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {items.map((it) => (
          <GlowCard key={it.title} className="p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <it.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-sm font-bold text-zinc-100">{it.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{it.desc}</p>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}