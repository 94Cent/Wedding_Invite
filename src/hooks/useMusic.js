import { useRef, useState, useEffect, useCallback } from "react";
import C from "../config";

export default function useMusic() {
  const [on, setOn] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    const a = new Audio(C.music);
    a.loop = true;
    a.volume = 0.7;
    a.addEventListener("error", () =>
      console.error("Music failed to load:", C.music, a.error?.message)
    );
    audio.current = a;
    return () => a.pause();
  }, []);

  const play = useCallback(() => {
    audio.current
      ?.play()
      .then(() => setOn(true))
      .catch((e) => console.error("Music could not play:", e.name, e.message));
  }, []);

  const stop = useCallback(() => {
    audio.current?.pause();
    setOn(false);
  }, []);

  return { on, play, stop, toggle: () => (on ? stop() : play()) };
}