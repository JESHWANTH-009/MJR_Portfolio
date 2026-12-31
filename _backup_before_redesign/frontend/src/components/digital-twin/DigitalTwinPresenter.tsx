import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  Mic,
  MicOff,
  Presentation,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { CitationSource, ProjectItem, TwinMode, TwinState } from '@/types/portfolio';
import { streamChat } from '@/services/api/client';
import {
  createSpeechRecognizer,
  isSTTSupported,
  isTTSSupported,
  speakText,
  stopSpeaking,
} from '@/services/ai/voiceService';
import { AvatarCanvas } from './AvatarCanvas';

interface DigitalTwinPresenterProps {
  externalProject?: ProjectItem | null;
  onClearExternalProject?: () => void;
}

const MODE_LABELS: { id: TwinMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'explore', label: 'Explore Portfolio', icon: Compass },
  { id: 'project', label: 'Project Presenter', icon: Presentation },
  { id: 'ask', label: 'Ask MJ', icon: HelpCircle },
];

const QUICK_PROMPTS: Record<TwinMode, string[]> = {
  explore: [
    'Introduce MJ and highlight key strengths',
    'Walk me through MJ’s technical expertise',
    'How can I contact MJ for a role or project?',
  ],
  project: [
    'Explain the RAG architecture in this project',
    'What problem does this project solve?',
    'What technologies and challenges were involved?',
  ],
  ask: [
    'Who is MJ?',
    'What Generative AI projects has MJ developed?',
    'What is MJ’s experience with RAG and AI agents?',
  ],
};

export const DigitalTwinPresenter: React.FC<DigitalTwinPresenterProps> = ({
  externalProject,
}) => {
  const [mode, setMode] = useState<TwinMode>('explore');
  const [twinState, setTwinState] = useState<TwinState>('greeting');
  const [projectIndex, setProjectIndex] = useState(0);
  const [input, setInput] = useState('');
  const [responseText, setResponseText] = useState(
    "Hello! I'm MJ's Interactive Digital Twin. Choose a mode above—Explore Portfolio, Project Presenter, or Ask MJ—to begin."
  );
  const [citations, setCitations] = useState<CitationSource[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sessionId = useMemo(() => `twin-${Math.random().toString(36).slice(2, 10)}`, []);
  const abortRef = useRef<AbortController | null>(null);
  const currentProject = PROJECTS[projectIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
      setTwinState((prev) => (prev === 'greeting' ? 'idle' : prev));
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (externalProject) {
      const idx = PROJECTS.findIndex((p) => p.id === externalProject.id);
      if (idx >= 0) {
        setProjectIndex(idx);
        setMode('project');
        setTwinState('transitioning');
        void askTwin(
          `Present the project "${externalProject.title}". Explain what it does, the problem it solves, and its architecture.`,
          'project',
          externalProject.id
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalProject]);

  const askTwin = async (
    query: string,
    overrideMode?: TwinMode,
    overrideProjectId?: string
  ) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const activeMode = overrideMode || mode;
    const activeProjectId =
      activeMode === 'project' ? overrideProjectId || currentProject.id : undefined;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    stopSpeaking();
    setErrorMsg('');
    setCitations([]);
    setResponseText('');
    setTwinState('thinking');

    let accumulated = '';
    await streamChat(
      {
        message: trimmed,
        session_id: sessionId,
        mode: activeMode,
        project_id: activeProjectId,
      },
      {
        onToken: (token) => {
          accumulated += token;
          setResponseText(accumulated);
          setTwinState(activeMode === 'project' ? 'explaining' : 'speaking');
        },
        onCitations: (sources) => setCitations(sources),
        onDone: () => {
          if (voiceEnabled && accumulated) {
            speakText(accumulated, {
              onStart: () => setTwinState(activeMode === 'project' ? 'explaining' : 'speaking'),
              onEnd: () => setTwinState('idle'),
            });
          } else {
            setTwinState('idle');
          }
        },
        onError: (err) => {
          setErrorMsg(err);
          setTwinState('idle');
        },
      },
      controller.signal
    );
  };

  const handleModeSwitch = (nextMode: TwinMode) => {
    setMode(nextMode);
    setTwinState('transitioning');
    setTimeout(() => setTwinState('idle'), 500);
  };

  const handleCycleProject = (delta: number) => {
    const nextIdx = (projectIndex + delta + PROJECTS.length) % PROJECTS.length;
    setProjectIndex(nextIdx);
    const proj = PROJECTS[nextIdx];
    void askTwin(`Present "${proj.title}" and walk through its architecture.`, 'project', proj.id);
  };

  const handleVoiceInput = () => {
    if (!isSTTSupported()) {
      setErrorMsg('Voice input is not supported in this browser. Please type your question.');
      return;
    }
    if (isListening) return;

    setIsListening(true);
    setTwinState('listening');
    const recognizer = createSpeechRecognizer(
      (transcript) => {
        setInput(transcript);
        void askTwin(transcript);
      },
      (err) => {
        setErrorMsg(`Microphone error: ${err}`);
        setIsListening(false);
        setTwinState('idle');
      },
      () => {
        setIsListening(false);
      }
    );
    recognizer?.start();
  };

  return (
    <div className="glass-panel rounded-3xl p-4 sm:p-5">
      {/* Top Bar: Status + Voice Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-accent" />
          <span className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-soft">
            Digital Twin • {twinState}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {isTTSSupported() && (
            <button
              type="button"
              onClick={() => {
                if (voiceEnabled) stopSpeaking();
                setVoiceEnabled((v) => !v);
              }}
              aria-label={voiceEnabled ? 'Mute voice output' : 'Enable voice output'}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                voiceEnabled
                  ? 'border-cyan-accent/50 bg-cyan-accent/15 text-cyan-soft'
                  : 'border-slate-700/70 bg-navy-950/70 text-ink-muted hover:text-ink-primary'
              }`}
            >
              {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              {voiceEnabled ? 'Audio On' : 'Muted'}
            </button>
          )}
        </div>
      </div>

      {/* 3D Avatar Viewport */}
      <AvatarCanvas twinState={twinState} />

      {/* 3 Interaction Modes */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-navy-950/80 p-1">
        {MODE_LABELS.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeSwitch(m.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-medium transition ${
                active
                  ? 'bg-electric/25 text-cyan-soft shadow-sm'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Project Presenter Controls (Mode B) */}
      {mode === 'project' && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-electric/30 bg-navy-900/70 px-3 py-2">
          <button
            type="button"
            onClick={() => handleCycleProject(-1)}
            aria-label="Previous project"
            className="rounded-md p-1 text-ink-secondary hover:bg-navy-800 hover:text-ink-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0 text-center">
            <span className="block text-[10px] uppercase tracking-wider text-cyan-accent">
              Presenting Project {projectIndex + 1} of {PROJECTS.length}
            </span>
            <span className="block truncate font-display text-xs font-semibold text-ink-primary">
              {currentProject.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleCycleProject(1)}
            aria-label="Next project"
            className="rounded-md p-1 text-ink-secondary hover:bg-navy-800 hover:text-ink-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Twin Output Bubble */}
      <div className="mt-3 max-h-36 overflow-y-auto rounded-xl border border-slate-800/90 bg-navy-950/80 p-3 text-xs leading-relaxed text-ink-secondary">
        {errorMsg ? (
          <p className="text-rose-300">{errorMsg}</p>
        ) : (
          <p className="whitespace-pre-wrap">{responseText || 'Thinking...'}</p>
        )}

        {citations.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-800 pt-2">
            {citations.map((c, idx) => (
              <span
                key={`${c.source}-${idx}`}
                className="rounded bg-cyan-accent/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-soft"
              >
                Source: {c.source}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {QUICK_PROMPTS[mode].map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void askTwin(prompt)}
            className="rounded-full border border-slate-700/70 bg-navy-900/70 px-2.5 py-1 text-[11px] text-ink-secondary transition hover:border-cyan-accent/40 hover:text-cyan-soft"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input + Voice Controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void askTwin(input);
          setInput('');
        }}
        className="mt-3 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          aria-label="Speak to Digital Twin"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
            isListening
              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
              : 'border-slate-700/80 bg-navy-950/80 text-ink-secondary hover:border-cyan-accent/50 hover:text-cyan-accent'
          }`}
        >
          {isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            mode === 'project'
              ? `Ask about ${currentProject.title}...`
              : 'Ask MJ’s Digital Twin...'
          }
          className="h-9 flex-1 rounded-xl border border-slate-700/80 bg-navy-950/80 px-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-cyan-accent focus:outline-none"
        />

        <button
          type="submit"
          aria-label="Send question to Digital Twin"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-electric to-cyan-accent text-obsidian transition hover:opacity-90"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
