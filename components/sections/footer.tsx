export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="text-xl font-extrabold tracking-tight">
            mãos<span className="text-grad">de</span>tesoura
          </div>
          <p className="mt-4 text-sm text-zinc-400">
            A ferramenta que combina IA com personalização total para criar vídeos únicos.
          </p>
          <div className="mt-6 flex gap-3 text-xs text-zinc-500">
            <span className="rounded-full border border-white/10 px-3 py-1">Instagram</span>
            <span className="rounded-full border border-white/10 px-3 py-1">YouTube</span>
            <span className="rounded-full border border-white/10 px-3 py-1">LinkedIn</span>
            <span className="rounded-full border border-white/10 px-3 py-1">WhatsApp</span>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-zinc-200">Produto</div>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <div>Como Funciona</div>
            <div>Preços</div>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-zinc-200">Recursos</div>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <div>Blog</div>
            <div>Tutoriais</div>
            <div>Comunidade</div>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-zinc-200">Suporte</div>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <div>Contato</div>
            <div>contato@maosdetesoura.com</div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 pb-10 text-xs text-zinc-500">
        <div>© {new Date().getFullYear()} Mãos de Tesoura. Todos os direitos reservados.</div>
        <div className="flex gap-4">
          <span>Privacidade</span>
          <span>Termos</span>
          <span>Cookies</span>
        </div>
      </div>
    </footer>
  );
}