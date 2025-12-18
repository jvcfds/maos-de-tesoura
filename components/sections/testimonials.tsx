import { GlowCard } from "@/components/ui/glow-card";

const items = [
  { name: "Paulo", role: "Agência Digital", text: "A ferramenta reduziu em 50% ou mais o volume de trabalho. O corte inicial já vem quase automático, economizando muito tempo." },
  { name: "Marcelo Teichmann", role: "Creator", text: "A IA integrada identifica automaticamente os melhores cortes. Isso facilita muito o fluxo de trabalho e agiliza a produção." },
  { name: "Deivid", role: "TikTok Creator", text: "Ferramenta fácil e prática de usar. Os cortes gerados foram precisos e não precisaram de edição adicional." },
  { name: "Caio", role: "Investidores.vc", text: "Muito bom não precisar baixar um aplicativo. Consigo gerar clips direto do YouTube, mesmo sem ter o arquivo." },
  { name: "Monnaliza", role: "Content Creator", text: "A ferramenta fez muito sentido pela qualidade dos cortes entregues. Identificou exatamente os melhores momentos do meu conteúdo." },
  { name: "Edy", role: "Digital Marketing", text: "A facilidade é o principal ponto positivo. O plano gratuito já gera bons resultados e desperta interesse real na versão premium." },
];

export function Testimonials() {
  return (
    <section className="mt-24">
      <h2 className="text-center text-2xl font-extrabold md:text-3xl">
        O que nossos <span className="text-grad">clientes</span> dizem
      </h2>
      <p className="mt-3 text-center text-sm text-zinc-400">
        Faça como os melhores e implemente IA no seu processo de conteúdo!
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((t) => (
          <GlowCard key={t.name} className="p-7">
            <div className="mb-4 text-emerald-300">★★★★★</div>
            <p className="text-sm leading-relaxed text-zinc-300">“{t.text}”</p>
            <div className="mt-6 text-sm font-semibold text-zinc-100">{t.name}</div>
            <div className="text-xs text-zinc-500">{t.role}</div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}