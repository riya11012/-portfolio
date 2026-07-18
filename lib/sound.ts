"use client";

export type SoundName = "paper" | "sticky" | "click" | "typing";

const SOUND_FILES: Record<SoundName, string> = {
  paper: "/sounds/paper-pickup.wav",
  sticky: "/sounds/sticky-drop.wav",
  click: "/sounds/button-click.wav",
  typing: "/sounds/keyboard-typing.wav",
};

const VOLUMES: Record<SoundName, number> = {
  paper: 0.16,
  sticky: 0.18,
  click: 0.14,
  typing: 0.07,
};

const pool: Partial<Record<SoundName, HTMLAudioElement>> = {};

function getBaseAudio(name: SoundName): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;

  if (!pool[name]) {
    const audio = new Audio(SOUND_FILES[name]);
    audio.preload = "auto";
    audio.volume = VOLUMES[name];
    pool[name] = audio;
  }

  return pool[name] ?? null;
}

/**
 * Plays a very subtle UI sound effect. Safe to call rapidly (e.g. per
 * keystroke) since it clones the underlying audio node so overlapping
 * calls don't cut each other off. Silently no-ops if playback is blocked
 * (e.g. before any user interaction) or on the server.
 */
export function playSound(name: SoundName) {
  if (typeof window === "undefined") return;
  if (window.location.pathname !== "/") return;
  if (document.visibilityState !== "visible") return;

  const base = getBaseAudio(name);
  if (!base) return;

  const node = base.cloneNode(true) as HTMLAudioElement;
  node.volume = base.volume;
  node.play().catch(() => {
    // Autoplay can be blocked before the user has interacted with the page.
  });
}
