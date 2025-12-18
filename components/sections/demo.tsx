export function Demo() {
  return (
    <section className="mt-24">
      <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
        Assista a demonstração <span className="text-grad">completa</span> da nossa aplicação
      </h2>
      <p className="mt-3 text-center text-sm text-zinc-400">
        Veja como gerar cortes de vídeos longos com Inteligência Artificial
      </p>

      <div className="mt-10 rounded-3xl border border-emerald-400/20 bg-black/30 p-4 neon-ring">
        <div className="aspect-video overflow-hidden rounded-2xl bg-black">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Mãos de Tesoura — Demonstração"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}