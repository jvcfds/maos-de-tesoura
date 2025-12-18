import { GlowCard } from "@/components/ui/glow-card";
import { Check, X, Sparkles } from "lucide-react";

const rows = [
  {
    left: "Recomendação de momentos",
    mid: "Aleatória e genérica",
    right: "Personalizada com IA avançada",
  },
  {
    left: "Edição de tempo",
    mid: "Fixa e limitada",
    right: "Ajuste simples e inteligente",
  },
  {
    left: "Criação de shorts",
    mid: "Apenas automática",
    right: "Automática OU personalizada",
  },
  {
    left: "Personalização visual",
    mid: "Templates básicos",
    right: "Marcas d’água, B-roll, imagens",
  },
];

export function Comparison() {
  return (
    <section className="mt-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 flex items-center justify-center gap-10 text-sm text-zinc-400">
          <div>
            🤖 Ferramentas Tradicionais{" "}
            <span className="text-zinc-500">• Opus, Wisecut, etc.</span>
          </div>

          <div className="text-primary">
            ⚡ Mãos de Tesoura{" "}
            <span className="text-primary/70">• IA + Personalização</span>
          </div>
        </div>

        {/* Rows */}
        <div className="grid gap-6">
          {rows.map((r) => (
            <GlowCard key={r.left} className="p-6">
              <div className="grid items-center gap-6 md:grid-cols-3">
                {/* Feature */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div className="font-semibold text-zinc-100">
                    {r.left}
                  </div>
                </div>

                {/* Tradicional */}
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5">
                  <div className="text-sm text-zinc-300 shrink-0">
                    Limitado
                  </div>
                  <X className="h-4 w-4 text-rose-400 shrink-0" />
                  <div className="text-sm text-zinc-500 text-right">
                    {r.mid}
                  </div>
                </div>

                {/* Mãos de Tesoura */}
                <div className="flex items-center justify-between gap-6 rounded-2xl border-primary/30 bg-primary/10 px-6 py-5">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-medium text-primary">
                      Avançado
                    </span>
                    <Check className="h-4 w-4 text-primary" />
                  </div>

                  <div className="text-sm leading-relaxed text-zinc-200 text-right">
                    {r.right}
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Footer highlight */}
        <GlowCard className="mt-12 p-10 text-center">
          <div className="text-sm font-bold text-zinc-100">
            💡 O diferencial do Mãos de Tesoura
          </div>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            Enquanto outras ferramentas automatizam tudo, nós combinamos o poder da IA
            com o controle criativo que você precisa.
            Resultado: clips únicos que realmente representam seu estilo.
          </p>
        </GlowCard>
      </div>
    </section>
  );
}