"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./aki-film.module.css";

const copy = {
  pt: {
    label: "Filme: a Aki acompanha um pedido de agendamento",
    listen: "Ouvir", mute: "Silenciar", play: "Reproduzir", pause: "Pausar",
    caption: "Aki · simulação de um agendamento, com dados de exemplo",
  },
  en: {
    label: "Film: Aki follows a booking request",
    listen: "Listen", mute: "Mute", play: "Play", pause: "Pause",
    caption: "Aki · simulated booking with sample data",
  },
};

type Film = { src: string; poster: string; captions: string };
type Cue = { who: string; text: string };

// "<v Aki>Texto" → { who: "Aki", text: "Texto" }
function parseCue(raw: string): Cue {
  const m = raw.match(/^<v\s+([^>]+)>([\s\S]*)$/);
  return m ? { who: m[1].trim(), text: m[2].replace(/<\/v>/g, "").trim() } : { who: "", text: raw.trim() };
}

const toSec = (s: string) => s.split(":").reduce((acc, p) => acc * 60 + parseFloat(p), 0);

function parseVtt(txt: string) {
  return txt.replace(/\r/g, "").split(/\n\n+/).flatMap((block) => {
    const lines = block.split("\n");
    const i = lines.findIndex((l) => l.includes("-->"));
    if (i < 0) return [];
    const [a, b] = lines[i].split("-->").map((x) => toSec(x.trim().split(/\s+/)[0]));
    return [{ a, b, cue: parseCue(lines.slice(i + 1).join(" ")) }];
  });
}

export function AkiFilm({ locale, film }: { locale: Locale; film: Film }) {
  const t = copy[locale];
  const video = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLTrackElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [cue, setCue] = useState<Cue | null>(null);
  // o usuário pausou: não retomar sozinho ao voltar à tela
  const userPaused = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const auto = !reduce && !saveData;
    if (!auto) userPaused.current = true;

    // legendas desenhadas pela página a partir do próprio .vtt (não depende do tipo MIME que o servidor envia)
    const tt = track.current?.track;
    if (tt) tt.mode = "hidden";
    let cues: { a: number; b: number; cue: Cue }[] = [];
    let alive = true;
    fetch(film.captions).then((r) => r.text()).then((txt) => { if (alive) cues = parseVtt(txt); }).catch(() => {});
    let last: Cue | null = null;
    const onTime = () => {
      const now = v.currentTime;
      const hit = cues.find((c) => now >= c.a && now < c.b)?.cue ?? null;
      if (hit !== last) { last = hit; setCue(hit); }
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("seeked", onTime);

    // só toca enquanto estiver visível
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!userPaused.current) void v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => { alive = false; io.disconnect(); v.removeEventListener("timeupdate", onTime); v.removeEventListener("seeked", onTime); };
  }, [film.captions]);

  function toggleSound() {
    const v = video.current;
    if (!v) return;
    if (v.muted) {
      // ao pedir para ouvir, recomeça para o diálogo fazer sentido
      v.muted = false; setMuted(false);
      v.currentTime = 0; userPaused.current = false;
      void v.play().catch(() => {});
    } else {
      v.muted = true; setMuted(true);
    }
  }

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; void v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  }

  return (
    <figure className={s.film} aria-label={t.label}>
      <div className={s.frame}>
        <video
          ref={video}
          className={s.video}
          poster={film.poster}
          preload="metadata"
          muted
          loop
          playsInline
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
          width={720}
          height={1232}
        >
          <source src={film.src} type="video/mp4" />
          <track ref={track} kind="captions" src={film.captions} srcLang={locale === "pt" ? "pt-BR" : "en"} label={locale === "pt" ? "Português" : "English"} default />
        </video>
        <p className={s.cue} aria-hidden={!cue} data-on={cue ? "" : undefined}>
          {cue && (<>{cue.who && <span className={s.who}>{cue.who}</span>}{cue.text}</>)}
        </p>
        <div className={s.controls}>
          <button type="button" className={s.btn} onClick={toggleSound} aria-pressed={!muted}>
            <svg viewBox="0 0 20 20" aria-hidden="true" width="18" height="18">
              <path d="M3 8v4h3l4 3V5L6 8H3z" fill="currentColor" />
              {muted
                ? <path d="M13 8l4 4m0-4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                : <path d="M13 7.5a3.5 3.5 0 010 5M15 5.5a6.5 6.5 0 010 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />}
            </svg>
            <span>{muted ? t.listen : t.mute}</span>
          </button>
          <button type="button" className={`${s.btn} ${s.icon}`} onClick={togglePlay} aria-label={playing ? t.pause : t.play}>
            <svg viewBox="0 0 20 20" aria-hidden="true" width="18" height="18">
              {playing
                ? <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />
                : <path d="M6 4l10 6-10 6z" fill="currentColor" />}
            </svg>
          </button>
        </div>
      </div>
      <figcaption className={s.caption}>{t.caption}</figcaption>
    </figure>
  );
}
