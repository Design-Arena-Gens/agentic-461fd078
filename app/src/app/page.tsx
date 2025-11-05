"use client";

import { useMemo, useState } from "react";

type MiniRitual = {
  title: string;
  detail: string;
  time: string;
};

type Mood = {
  id: string;
  label: string;
  headline: string;
  description: string;
  gradient: string;
  accent: string;
  beats: string;
  rituals: MiniRitual[];
  prompts: string[];
  chaiPairing: string;
};

const moodPalette: Mood[] = [
  {
    id: "sukoon",
    label: "Sukoon",
    headline: "Soft focus, deep breaths, kal ki fikr kal.",
    description:
      "Let the day flow at your pace. Wrap yourself in something snuggly and let a chilled lo-fi loop anchor your breathing.",
    gradient:
      "radial-gradient(circle at 20% 20%, rgba(52, 211, 153, 0.5), rgba(5, 6, 15, 0.35) 60%), radial-gradient(circle at 80% 0%, rgba(14, 165, 233, 0.4), rgba(5, 6, 15, 0.1) 65%), linear-gradient(140deg, rgba(15, 118, 110, 0.6), rgba(15, 23, 42, 0.7))",
    accent: "rgba(45, 212, 191, 0.75)",
    beats: "Instrumental sitar x lofi rain mix · 68 bpm",
    rituals: [
      {
        title: "Sunset stretch on the balcony",
        detail: "Match your inhale to the evening azaan or traffic hums.",
        time: "6:15 pm",
      },
      {
        title: "Slow chai, no screens",
        detail: "Notice the first sip, track the steam, hum Kishore if it fits.",
        time: "8:00 pm",
      },
      {
        title: "Journal a gratitude trio",
        detail: "One win, one person, one intention for tomorrow.",
        time: "10:05 pm",
      },
    ],
    prompts: [
      "Today I felt light when…",
      "A small detail that made me smile was…",
      "Tonight my body is asking me for…",
    ],
    chaiPairing: "Tulsi ginger chai with a dash of jaggery",
  },
  {
    id: "josh",
    label: "Josh",
    headline: "Volume up, posture tall, hero entry unlocked.",
    description:
      "Channel your inner DDLJ train scene. Shake off the slump, hype the playlist, take bold steps and louder laughs.",
    gradient:
      "radial-gradient(circle at 0% 110%, rgba(245, 158, 11, 0.55), rgba(5, 6, 15, 0.2) 50%), radial-gradient(circle at 100% 0%, rgba(239, 68, 68, 0.45), transparent 55%), linear-gradient(125deg, rgba(249, 115, 22, 0.7), rgba(5, 6, 15, 0.65))",
    accent: "rgba(249, 115, 22, 0.85)",
    beats: "Pan-India workout mix · 102 bpm",
    rituals: [
      {
        title: "Micro victory dance",
        detail: "Loop your favourite hook-step each time a task completes.",
        time: "Every hour",
      },
      {
        title: "Hype call",
        detail: "Ping the friend who always says, “bolo, kya plan hai?”",
        time: "5:45 pm",
      },
      {
        title: "Bold vision board",
        detail: "Screenshot three things you’re chasing and pin them.",
        time: "11:11 pm",
      },
    ],
    prompts: [
      "If today had a movie title, it would be…",
      "One daring step I could take before midnight…",
      "Who can borrow my josh right now?",
    ],
    chaiPairing: "Cutting chai with extra masala & a lemon splash",
  },
  {
    id: "jazba",
    label: "Jazba",
    headline: "Heart on sleeve, art on table, nazm in the air.",
    description:
      "Let the emotions breathe. Sketch, write, or voice note the story in your chest. Give it texture, colour, rhythm.",
    gradient:
      "radial-gradient(circle at 10% 10%, rgba(244, 114, 182, 0.5), rgba(5, 6, 15, 0.25) 55%), radial-gradient(circle at 80% 80%, rgba(165, 180, 252, 0.45), transparent 60%), linear-gradient(150deg, rgba(236, 72, 153, 0.65), rgba(79, 70, 229, 0.6))",
    accent: "rgba(236, 72, 153, 0.85)",
    beats: "Indie Urdu poetry + ambient keys · 74 bpm",
    rituals: [
      {
        title: "Creative burst session",
        detail: "20 minutes, one take. Doodle, write, record, don’t edit.",
        time: "9:30 pm",
      },
      {
        title: "Nazm break",
        detail: "Recite a Gulzar or Faiz couplet into your voice notes.",
        time: "11:00 pm",
      },
      {
        title: "Soft landing",
        detail: "Sit by a window, note three hues in the night sky.",
        time: "11:40 pm",
      },
    ],
    prompts: [
      "Tonight my heartspace feels like which colour, and why?",
      "If my day were a lyric, it would say…",
      "Someone I’d love to send a nazm to is…",
    ],
    chaiPairing: "Kashmiri noon chai with crushed pistachios",
  },
  {
    id: "nazaara",
    label: "Nazaara",
    headline: "Long drives in your mind, fresh horizons in your notebook.",
    description:
      "Zoom out and sketch the bigger picture. Map ideas, refresh your playlists, plan an escape with starry optimism.",
    gradient:
      "radial-gradient(circle at 85% 15%, rgba(96, 165, 250, 0.5), rgba(5, 6, 15, 0.25) 55%), radial-gradient(circle at 10% 80%, rgba(129, 140, 248, 0.4), transparent 65%), linear-gradient(135deg, rgba(56, 189, 248, 0.65), rgba(15, 118, 110, 0.55))",
    accent: "rgba(59, 130, 246, 0.8)",
    beats: "Driving sunset synthwave · 96 bpm",
    rituals: [
      {
        title: "Mind map sprint",
        detail: "Start with a wild dream, branch with questions not answers.",
        time: "4:00 pm",
      },
      {
        title: "Route plotting",
        detail: "Drop three pins on maps that deserve a future visit.",
        time: "8:20 pm",
      },
      {
        title: "Star-gaze meditation",
        detail: "Lie down, imagine constellations spelling your next step.",
        time: "12:00 am",
      },
    ],
    prompts: [
      "Where do I want to watch the next sunrise?",
      "What feels just outside my comfort zone… and thrilling?",
      "A person I’d love to road-trip with is…",
    ],
    chaiPairing: "Lemon mint iced chai with basil seeds",
  },
];

const wordBank = [
  "yaaron",
  "ghumakad",
  "dil-se",
  "jugad",
  "mehfil",
  "afreen",
  "antakshari",
  "shanti",
  "raunak",
];

export default function Home() {
  const [selectedMoodId, setSelectedMoodId] = useState<Mood["id"]>("sukoon");

  const selectedMood = useMemo(
    () => moodPalette.find((mood) => mood.id === selectedMoodId) ?? moodPalette[0],
    [selectedMoodId],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(244,114,182,0.15),_transparent_50%)] pb-24 pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(15,23,42,0.9),rgba(2,6,23,0.92))]" />
      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 text-slate-100 md:px-12">
        <header className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Kya Haal Hai?
          </div>
          <div className="space-y-6">
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Tune into your vibe, hold space for the feels, craft a mini-ritual
              for tonight.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Every desi day carries its own soundtrack. Pick the vibe that
              matches your heartbeat right now, and we’ll queue affirmations,
              gentle rituals, and chai pairings to keep you grounded.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase text-slate-400">
            {wordBank.map((word) => (
              <span
                key={word}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 tracking-[0.25em]"
              >
                {word}
              </span>
            ))}
          </div>
        </header>

        <section className="space-y-8">
          <div className="flex flex-wrap gap-3">
            {moodPalette.map((mood) => {
              const isActive = mood.id === selectedMood.id;
              return (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMoodId(mood.id)}
                  className="group relative overflow-hidden rounded-full border border-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-200"
                  style={{
                    color: isActive ? "rgba(8, 145, 178, 0.95)" : undefined,
                    borderColor: isActive ? mood.accent : undefined,
                    background: isActive
                      ? "rgba(15, 23, 42, 0.55)"
                      : "rgba(15, 23, 42, 0.25)",
                    boxShadow: isActive
                      ? `0 0 35px ${mood.accent}`
                      : "0 0 0 rgba(0,0,0,0)",
                  }}
                  aria-pressed={isActive}
                >
                  <span className="relative z-10">{mood.label}</span>
                  <span
                    className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-30"
                    style={{ background: mood.gradient }}
                  />
                </button>
              );
            })}
          </div>

          <div
            className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_60px_rgba(59,130,246,0.15)]"
            style={{ background: selectedMood.gradient }}
          >
            <div className="absolute -top-8 right-12 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-24 w-24 translate-y-1/2 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />
            <div className="relative grid gap-12 bg-slate-950/50 p-10 backdrop-blur-lg lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
                  <span className="h-2 w-2 rounded-full bg-white/90" />
                  Tonight’s Pulse
                </div>
                <div className="space-y-5">
                  <p className="text-3xl font-semibold leading-tight sm:text-4xl">
                    {selectedMood.headline}
                  </p>
                  <p className="text-base leading-relaxed text-slate-200/85 sm:text-lg">
                    {selectedMood.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-slate-100/90 shadow-[0_15px_40px_rgba(15,23,42,0.35)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                    Soundtrack
                  </p>
                  <p className="mt-3 text-lg font-medium">{selectedMood.beats}</p>
                  <p className="mt-4 text-sm text-white/70">
                    Best served with <span className="font-semibold text-white">{selectedMood.chaiPairing}</span>.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                    Mini Rituals
                  </p>
                  <ul className="mt-4 space-y-4">
                    {selectedMood.rituals.map((ritual) => (
                      <li
                        key={`${selectedMood.id}-${ritual.title}`}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                      >
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/60">
                          <span>{ritual.time}</span>
                          <span className="h-[3px] w-10 rounded-full bg-white/25" />
                        </div>
                        <p className="mt-3 text-base font-semibold text-white/95">
                          {ritual.title}
                        </p>
                        <p className="mt-1 text-sm text-white/70">{ritual.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Check-in Prompts
                  </p>
                  <div className="mt-4 space-y-3">
                    {selectedMood.prompts.map((prompt) => (
                      <p
                        key={prompt}
                        className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white/75"
                      >
                        {prompt}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-slate-950/70 p-10 backdrop-blur-lg lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Pocket affirmations for tonight
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Whisper them while you hydrate, while you wait for the kettle, while you
              stare out of the metro window. Repeat until your shoulders drop.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/80 sm:text-base">
                I honour how I feel and let it guide my pace tonight.
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/80 sm:text-base">
                Every pause I take is an investment in the stories I will live tomorrow.
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/80 sm:text-base">
                I can be soft and powerful at the same time—proof is in my heartbeat.
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/80 sm:text-base">
                Tonight I choose presence over perfection, and that is enough.
              </li>
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent p-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
                How to use this space
              </p>
              <p className="text-base text-white/80">
                Check-in as soon as the “Kya haal hai?” hits your inbox or your group chat.
                Select the vibe, follow one ritual, share one prompt with a friend who needs it.
              </p>
            </div>
            <div className="mt-6 space-y-2 text-sm text-white/60">
              <p>Made for late-night creators, chai lovers, metro daydreamers.</p>
              <p>Powered by community energy + unapologetic rest.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
