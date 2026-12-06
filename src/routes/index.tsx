import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
// A imagem fica em /public/cabral_avatar.jpg (servida na raiz, funciona no Vercel).
const AVATAR_URL = "/cabral_avatar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cabral — Perfil Gamer" },
      { name: "description", content: "Conheça o Cabral: jogos que ele curte, o que quer jogar, atividade e onde encontrá-lo." },
      { property: "og:title", content: "Cabral — Perfil Gamer" },
      { property: "og:description", content: "Jogos favoritos, lista de desejos e atividade do Cabral." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Game = {
  title: string;
  sub: string;
  tag: string;
  genre: string;
  year: string;
  note: string;
};

const wantToPlay: Game = {
  title: "GTA VI",
  sub: "Grand Theft Auto",
  tag: "Quero jogar",
  genre: "Mundo aberto · Ação",
  year: "2026",
  note: "Vice City de volta. Esse é o jogo que o Cabral mais espera — dia de lançamento já está reservado.",
};

const favorites: Game[] = [
  {
    title: "GTA V",
    sub: "Grand Theft Auto",
    tag: "Favorito",
    genre: "Mundo aberto · Ação",
    year: "2013",
    note: "Los Santos é a segunda casa. Missões, corridas, GTA Online com a galera e muito caos.",
  },
  {
    title: "Red Dead II",
    sub: "Redemption",
    tag: "Favorito",
    genre: "Faroeste · Aventura",
    year: "2018",
    note: "A história do Arthur Morgan e da gangue Van der Linde. Cavalgar pelo pôr do sol nunca cansa.",
  },
  {
    title: "Roblox",
    sub: "Plataforma",
    tag: "Favorito",
    genre: "Sandbox · Multiplayer",
    year: "2006",
    note: "Milhares de mundos diferentes. Bom pra jogar com os amigos e zoar a noite inteira.",
  },
];

const activity = [
  { when: "Agora", what: "Online no Discord", icon: "●" },
  { when: "Hoje", what: "Jogou Roblox com amigos", icon: "▲" },
  { when: "Ontem", what: "Cavalgou por Red Dead Redemption II", icon: "✦" },
  { when: "Esta semana", what: "Assaltos no GTA Online", icon: "◆" },
  { when: "Sempre", what: "Assistindo trailers de GTA VI", icon: "★" },
];

const nav = [
  ["Sobre", "#sobre"],
  ["Mural", "#mural"],
  ["Atividade", "#mural"],
  ["Desejos", "#desejos"],
] as const;

function Index() {
  const [selected, setSelected] = useState<Game>(favorites[0] ?? wantToPlay);
  const [tab, setTab] = useState<"mural" | "atividade">("mural");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* fundo */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]" />
        <div className="grain absolute inset-0 opacity-40" />
      </div>

      {/* topo */}
      <header className="glass fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={AVATAR_URL} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-9 w-9 rounded-full object-cover ring-2 ring-primary" />
            <span className="font-display text-lg font-extrabold tracking-tight">CABRAL</span>
          </a>
          <nav className="hidden gap-1 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative">
        {/* HERO */}
        <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.1fr_0.9fr] md:pt-40">
          <div className="animate-rise">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Online agora
            </div>
            <h1 className="font-display text-7xl font-black leading-[0.9] tracking-tighter md:text-9xl">
              <span className="text-gradient">Cabral</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              💭 Sei que meu futuro é o meu presente que foi dado, então não desperdiço pensando no meu passado não 🧠 💬
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#mural" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition hover:-translate-y-0.5">
                Ver meus jogos
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:150ms]">
            <div className="absolute -inset-6 animate-spin-slow rounded-full border border-dashed border-primary/40" />
            <div className="absolute -inset-12 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative animate-floaty">
              <img
                src={AVATAR_URL}
                alt="Avatar do Cabral"
                fetchPriority="high"
                onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                className="aspect-square w-full rounded-[2.5rem] object-cover shadow-2xl ring-1 ring-foreground/10"
              />
              <div className="glass absolute -bottom-5 -left-5 rounded-2xl px-4 py-3">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Jogando</p>
                <p className="font-display text-sm font-bold">Roblox</p>
              </div>
              <div className="glass absolute -right-4 -top-4 rounded-2xl px-4 py-3">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Esperando</p>
                <p className="font-display text-sm font-bold text-accent">GTA VI</p>
              </div>
            </div>
          </div>
        </section>

        {/* faixa */}
        <div className="relative -rotate-1 border-y border-primary/30 bg-primary py-3">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg font-extrabold uppercase text-primary-foreground">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["GTA VI", "★", "GTA V", "★", "Red Dead Redemption II", "★", "Roblox", "★", "Cabral", "★", "Mundo aberto", "★"].map((t, i) => (
                <span key={`${k}-${i}`}>{t}</span>
              )),
            )}
          </div>
        </div>

        {/* SOBRE */}
        <section id="sobre" className="mx-auto max-w-6xl px-5 py-24">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Sobre</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">Quem é o Cabral?</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["🎮", "Estilo de jogo", "Mundo aberto acima de tudo. Liberdade pra explorar, fazer missões e criar as próprias histórias."],
              ["🌆", "Lugar favorito", "Entre as ruas de Los Santos e as planícies de New Hanover. Em breve: Vice City."],
              ["🤝", "Com a galera", "Curte jogar em grupo — servidores no Discord, partidas no Roblox e sessões no GTA Online."],
            ].map(([e, t, d]) => (
              <div key={t} className="glass group rounded-3xl p-7 transition hover:-translate-y-1 hover:border-primary/50">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-2xl">{e}</div>
                <h3 className="font-display text-lg font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MURAL */}
        <section id="mural" className="mx-auto max-w-6xl px-5 py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Mural</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">Jogos que eu gosto</h2>
            </div>
            <div className="glass flex rounded-full p-1">
              {(["mural", "atividade"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {tab === "mural" ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
              <ul className="flex flex-col justify-center gap-2">
                {favorites.map((g) => (
                  <li key={g.title}>
                    <button
                      onClick={() => setSelected(g)}
                      aria-pressed={selected.title === g.title}
                      className={`font-display text-left text-5xl font-black tracking-tight transition md:text-6xl ${selected.title === g.title ? "text-gradient" : "text-muted-foreground/50 hover:text-foreground"}`}
                    >
                      {g.title}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="glass flex flex-col justify-between rounded-3xl p-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{selected.genre}</p>
                  <h3 className="mt-2 font-display text-4xl font-black">{selected.title}</h3>
                  <p className="mt-4 text-lg text-muted-foreground">{selected.note}</p>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-3 sm:max-w-xs">
                  <div className="rounded-2xl bg-secondary p-4">
                    <p className="text-xs text-muted-foreground">Lançamento</p>
                    <p className="font-display text-xl font-bold">{selected.year}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <ol id="atividade" className="mt-10 space-y-3">
              {activity.map((a) => (
                <li key={a.what} className="glass grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">{a.icon}</span>
                  <span className="min-w-0 truncate font-medium">{a.what}</span>
                  <span className="shrink-0 text-sm text-muted-foreground">{a.when}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {/* DESEJOS */}
        <section id="desejos" className="mx-auto max-w-6xl px-5 py-24">
            <div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Quero jogar · Lista de desejos</p>
                <h2 className="mt-4 font-display text-6xl font-black leading-none md:text-8xl"><span className="text-gradient">GTA VI</span></h2>
                <p className="mt-6 max-w-md text-lg text-muted-foreground">{wantToPlay.note}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Vice City", "Mundo aberto", "Ação", "Dia 1"].map((t) => (
                    <span key={t} className="rounded-full border border-foreground/20 bg-background/40 px-4 py-1.5 text-sm backdrop-blur-sm">{t}</span>
                  ))}
                </div>
              </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted-foreground">
          <p className="font-display font-bold text-foreground">CABRAL</p>
          <p>© {new Date().getFullYear()} · Feito com 🎮 e muito café</p>
        </div>
      </footer>
    </div>
  );
}
