import React, { useEffect, useRef, useState } from "react";
import * as Tone from "tone";

const STEPS = 16;

const TRACKS = [
  { id: "kick", label: "kick", color: "#ff2d55" },
  { id: "rim", label: "rim shot", color: "#ff2d8a" },
  { id: "hihat", label: "hi-hat", color: "#ffd60a" },
  { id: "tamb", label: "tambourine", color: "#2cff8f" },
  { id: "harmonium", label: "harmonium", color: "#9d7bff" },
] as const;

type TrackId = (typeof TRACKS)[number]["id"];

export default function BeatSequencer() {
  const [bpm, setBpm] = useState(120);
  const [playing, setPlaying] = useState(false);
  const stepRef = useRef(0);

  const [grid, setGrid] = useState<Record<TrackId, boolean[]>>({
    kick: Array(STEPS).fill(false),
    rim: Array(STEPS).fill(false),
    hihat: Array(STEPS).fill(false),
    tamb: Array(STEPS).fill(false),
    harmonium: Array(STEPS).fill(false),
  });

  const [muted, setMuted] = useState<Record<TrackId, boolean>>({
    kick: false,
    rim: false,
    hihat: false,
    tamb: false,
    harmonium: false,
  });

  // === SYNTH REFS ===
  const kick = useRef<Tone.MembraneSynth>();
  const rim = useRef<Tone.NoiseSynth>();
  const hihat = useRef<Tone.MetalSynth>();
  const tamb = useRef<Tone.MetalSynth>();
  const harmonium = useRef<Tone.PolySynth>();

  // === INIT AUDIO ===
  useEffect(() => {
    kick.current = new Tone.MembraneSynth({
      pitchDecay: 0.02,
      octaves: 6,
    }).toDestination();

    rim.current = new Tone.NoiseSynth({
      envelope: { attack: 0.001, decay: 0.15, sustain: 0 },
    }).toDestination();

    hihat.current = new Tone.MetalSynth({
      frequency: 250,
      envelope: { attack: 0.001, decay: 0.08, release: 0.01 },
      harmonicity: 5.1,
      resonance: 4000,
    }).toDestination();

    tamb.current = new Tone.MetalSynth({
      frequency: 800,
      envelope: { attack: 0.001, decay: 0.2, release: 0.02 },
      harmonicity: 8,
      resonance: 6000,
    }).toDestination();

    harmonium.current = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sawtooth" },
      envelope: {
        attack: 0.02,
        decay: 0.1,
        sustain: 0.7,
        release: 0.4,
      },
    }).toDestination();

    Tone.Transport.scheduleRepeat((time) => {
      const step = stepRef.current;

      if (grid.kick[step] && !muted.kick)
        kick.current?.triggerAttackRelease("C1", "8n", time);

      if (grid.rim[step] && !muted.rim)
        rim.current?.triggerAttackRelease("16n", time);

      if (grid.hihat[step] && !muted.hihat)
        hihat.current?.triggerAttackRelease("16n", time);

      if (grid.tamb[step] && !muted.tamb)
        tamb.current?.triggerAttackRelease("16n", time);

      if (grid.harmonium[step] && !muted.harmonium)
        harmonium.current?.triggerAttackRelease("C4", "8n", time);

      stepRef.current = (step + 1) % STEPS;
    }, "16n");

    return () => Tone.Transport.cancel();
  }, [grid, muted]);

  // === BPM ===
  useEffect(() => {
    Tone.Transport.bpm.value = bpm;
  }, [bpm]);

  // === PLAY / STOP ===
  const togglePlay = async () => {
    await Tone.start();

    if (!playing) {
      stepRef.current = 0;
      Tone.Transport.start();
    } else {
      Tone.Transport.stop();
    }
    setPlaying(!playing);
  };

  // === GRID CONTROLS ===
  const toggleStep = (track: TrackId, step: number) => {
    setGrid((g) => ({
      ...g,
      [track]: g[track].map((v, i) => (i === step ? !v : v)),
    }));
  };

  const clearTrack = (track: TrackId) => {
    setGrid((g) => ({ ...g, [track]: Array(STEPS).fill(false) }));
  };

  const toggleMute = (track: TrackId) => {
    setMuted((m) => ({ ...m, [track]: !m[track] }));
  };

  // === UI ===
  return (
    <div style={{ background: "#000", color: "#fff", padding: 20 }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>beats</div>
        <div>{bpm} BPM</div>
      </div>

      {/* TRACKS */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {TRACKS.map((track) => (
          <div key={track.id}>
            <div style={{ marginBottom: 6 }}>{track.label}</div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 28px)",
                gap: 6,
              }}
            >
              {grid[track.id].map((on, i) => (
                <div
                  key={i}
                  onClick={() => toggleStep(track.id, i)}
                  style={{
                    width: 28,
                    height: 28,
                    border: "2px solid #444",
                    background: on ? track.color : "#000",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
              }}
            >
              <button onClick={() => clearTrack(track.id)}>DEL</button>
              <button onClick={() => toggleMute(track.id)}>
                {muted[track.id] ? "UNMUTE" : "MUTE"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* TRANSPORT */}
      <button
        onClick={togglePlay}
        style={{
          width: "100%",
          marginTop: 40,
          padding: 16,
          fontSize: 18,
          background: "#fff",
          color: "#000",
        }}
      >
        {playing ? "STOP BEAT" : "START BEAT"}
      </button>
    </div>
  );
}
