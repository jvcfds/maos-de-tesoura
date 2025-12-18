import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "FREE",
    price: "Grátis",
    subtitle: "Para começar a experimentar",
    cta: "Começar Grátis",
    highlight: false,
    items: [
      "60 minutos de processamento por mês",
      "Até 5 cortes exportados por mês",
      "Com marca d’água",
      "Sem acesso ao editor avançado",
      "Suporte básico por email",
    ],
  },
  {
    name: "STARTER",
    price: "R$ 49,90",
    subtitle: "Ideal para começar com qualidade",
    cta: "Experimente Agora",
    highlight: false,
    items: [
      "3 horas de processamento",
      "Cortes ilimitados por mês",
      "Recomendações personalizadas da IA",
      "Acesso ao AutoEditor",
      "Sem marca d’água",
      "Suporte por email",
    ],
  },
  {
    name: "PLUS",
    price: "R$ 99,90",
    subtitle: "Para criadores em crescimento",
    cta: "Experimente Agora",
    highlight: true,
    items: [
      "6 horas de processamento",
      "Cortes ilimitados por mês",
      "Todas as funcionalidades do Starter",
      "Salvar até 1 layout de legenda",
      "Reprompt de projetos (10 créditos)",
      "Suporte prioritário",
      "Exportação em HD+",
    ],
  },
  {
    name: "PRO+",
    price: "R$ 149,90",
    subtitle: "Para profissionais e agências",
    cta: "Experimente Agora",
    highlight: false,
    items: [
      "12 horas de processamento",
      "Cortes ilimitados por mês",
      "Todas as funcionalidades do Plus",
      "Salvar até 5 layouts de legenda",
      "Reprompt de projetos (20 créditos)",
      "Suporte VIP dedicado",
      "Exportação 4K",
      "API de integração",
    ],
  },
];

export function Pricing() {
  return (
    <section id="precos" className="relative mt-28 pb-28">
      <h2 className="text-center text-3xl font-extrabold md:text-5xl">
        Invista no seu <span className="text-primary">futuro criativo</span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-text-muted">
        Pare de desperdiçar tempo com edição manual. Comece a criar conteúdo que realmente converte.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-4">
        {plans.map((p) => (
          <GlowCard
            key={p.name}
            className={`
              flex h-full flex-col p-7
              ${
                p.highlight
                  ? "border-primary/40 bg-primary/[0.05] shadow-glow"
                  : "border border-borderSoft"
              }
            `}
          >
            {/* Badge */}
            {p.highlight && (
              <div className="-mt-10 mb-4 flex justify-center">
                <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-black">
                  Mais Popular
                </span>
              </div>
            )}

            {/* Header */}
            <div className="text-center">
              <div className="text-xs font-semibold tracking-widest text-text-muted">
                {p.name}
              </div>

              <div className="mt-3 text-3xl font-extrabold text-primary">
                {p.price}
              </div>

              {p.price !== "Grátis" && (
                <div className="text-xs text-text-muted">/mês</div>
              )}

              <p className="mt-2 text-xs text-text-muted">
                {p.subtitle}
              </p>
            </div>

            {/* LISTA */}
            <ul className="mt-8 space-y-3 text-sm text-text-muted">
              {p.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* BOTÃO — SEMPRE ALINHADO */}
            <div className="mt-auto pt-8">
              <Button
                className={`
                  w-full font-semibold
                  ${
                    p.highlight
                      ? "bg-primary text-black shadow-[0_0_80px_rgba(124,108,255,0.6)] hover:scale-[1.03]"
                      : "bg-white/5 text-text-primary hover:bg-white/10"
                  }
                `}
              >
                {p.cta}
              </Button>
            </div>
          </GlowCard>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-text-muted">
        🚀 Teste grátis por 7 dias • Cancele quando quiser
      </p>
    </section>
  );
}