import React, { useState, useEffect, useRef } from 'react';
import {
  Dumbbell,
  Sparkles,
  Play,
  Printer,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Timer,
  RotateCcw,
  ExternalLink,
  UserCheck,
  Edit3,
  Download,
  Search,
  Info,
  X,
  Activity,
  ChevronRight
} from 'lucide-react';

const EXERCISE_KNOWLEDGE_BASE = [
  {
    keywords: ['nordic', 'hamstring', 'femorali'],
    name: 'Nordic Hamstring Curl',
    category: 'Prevenzione & Forza Eccentrica',
    cues: [
      'Mantieni bacino in retroversione e linea retta ginocchia-spalle senza flettere l’anca.',
      'Controlla la discesa per 3-5 secondi frenando con i bicipiti femorali.',
      'Usa le mani per attutire il contatto a terra e spingiti leggermente nella fase di risalita.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=nordic+hamstring+curl+esecuzione+corretta+biomeccanica'
  },
  {
    keywords: ['drop jump', 'pliometria', 'balzi', 'reattività'],
    name: 'Drop Jump (Pliometria Reattiva)',
    category: 'Preparazione Atletica / Esplosività',
    cues: [
      'Scendi dal box (30-45 cm) senza saltare verso l’alto: lascia cadere il baricentro.',
      'Contatto al suolo rapidissimo (< 200 ms) con caviglie rigide e minimo piegamento del ginocchio.',
      'Rimbalza immediatamente verso l’alto estendendo completamente anca, ginocchio e caviglia.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=drop+jump+plyometrics+technique+tutorial'
  },
  {
    keywords: ['copenhagen', 'adduttori', 'groin'],
    name: 'Copenhagen Plank',
    category: 'Core & Prevenzione Pubalgia',
    cues: [
      'Appoggia l’interno del ginocchio (versione base) o della caviglia (avanzata) su una panca stabile.',
      'Solleva il bacino allineando testa, tronco e arto superiore in decubito laterale.',
      'Evita la rotazione del bacino in avanti e mantieni l’addome attivo per tutta l’isometria.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=copenhagen+plank+esecuzione+adduttori'
  },
  {
    keywords: ['squat', 'back squat', 'front squat'],
    name: 'Barbell Squat',
    category: 'Forza Fondamentale Arti Inferiori',
    cues: [
      'Inspira profondamente (manovra di Valsalva) prima di iniziare la discesa per stabilizzare il rachide.',
      'Spingi le ginocchia in linea con la punta dei piedi mantenendo il peso distribuito su tutto il piede.',
      'Risali guidando con il petto e mantenendo il bilanciere sulla verticale del mesopiede.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=squat+bilanciere+tecnica+esecuzione+corretta'
  },
  {
    keywords: ['stacco', 'deadlift', 'rumeno', 'rdl'],
    name: 'Stacco Rumeno (RDL)',
    category: 'Catena Cinetica Posteriore',
    cues: [
      'Sblocca leggermente le ginocchia e mantieni l’angolo fisso per tutta l’esecuzione.',
      'Spingi il bacino indietro (hip hinge) facendo scorrere il bilanciere a contatto con le cosce.',
      'Fermati appena termina l’estensione dell’anca senza arrotondare la zona lombare.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=stacco+rumeno+rdl+esecuzione+corretta'
  },
  {
    keywords: ['panca', 'bench', 'spinte'],
    name: 'Panca Piana con Bilanciere',
    category: 'Spinta Orizzontale',
    cues: [
      'Adduci e deprimi le scapole mantenendo un leggero arco toracico naturale e glutei a contatto con la panca.',
      'Porta il bilanciere allo sterno inferiore con gomiti a circa 45-60° rispetto al busto.',
      'Spingi i piedi a terra (leg drive) durante la risalita esplosiva.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=panca+piana+bilanciere+esecuzione+corretta'
  },
  {
    keywords: ['trazioni', 'pull up', 'lat'],
    name: 'Trazioni alla Sbarra (Pull-Up)',
    category: 'Tirata Verticale',
    cues: [
      'Inizia il movimento deprimendo le scapole prima di flettere i gomiti.',
      'Porta il petto verso la sbarra mantenendo il core attivo e le gambe tese leggermente avanti (hollow body).',
      'Controlla la fase eccentrica fino alla completa distensione delle braccia.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=trazioni+alla+sbarra+pull+up+tecnica+corretta'
  },
  {
    keywords: ['bulgaro', 'split squat', 'affondi'],
    name: 'Bulgarian Split Squat',
    category: 'Forza Monopodalica & Stabilità',
    cues: [
      'Posiziona il dorso del piede posteriore su una panca e trova una distanza che permetta al ginocchio anteriore di muoversi liberamente.',
      'Scendi verticalmente mantenendo il busto leggermente inclinato in avanti per attivare gluteo e quadricipite.',
      'Spingi con tutta la pianta del piede anteriore evitando il valgismo del ginocchio.'
    ],
    videoUrl: 'https://www.youtube.com/results?search_query=bulgarian+split+squat+esecuzione+corretta'
  }
];

const INITIAL_WORKOUT = {
  title: 'Preparazione Atletica & Forza Funzionale',
  athlete: 'Marco Rossi',
  goal: 'Forza Esplosiva, Prevenzione Infortuni & Condizionamento',
  duration: '4 Settimane — Mesociclo 1',
  coachNotes: 'Riscaldamento generale 10 min (mobilità articolare + attivazione glutei/core) prima di ogni seduta. Rispettare rigorosamente i tempi di recupero.',
  days: [
    {
      id: 'day-1',
      name: 'Seduta A — Forza Arti Inferiori & Pliometria',
      exercises: [
        {
          id: 'ex-1',
          name: 'Barbell Squat',
          sets: '4',
          reps: '6',
          load: '78% 1RM / RPE 8',
          rest: 150,
          notes: 'Discesa controllata 3", risalita esplosiva.',
          videoUrl: 'https://www.youtube.com/results?search_query=squat+bilanciere+tecnica+esecuzione+corretta',
          cues: [
            'Inspira profondamente prima di iniziare la discesa per stabilizzare il rachide.',
            'Spingi le ginocchia in linea con la punta dei piedi mantenendo il peso su tutto il piede.',
            'Risali guidando con il petto.'
          ],
          completed: false
        },
        {
          id: 'ex-2',
          name: 'Drop Jump (Pliometria Reattiva)',
          sets: '4',
          reps: '5',
          load: 'Box 40 cm',
          rest: 120,
          notes: 'Massima rapidità di contatto al suolo.',
          videoUrl: 'https://www.youtube.com/results?search_query=drop+jump+plyometrics+technique+tutorial',
          cues: [
            'Scendi dal box senza saltare verso l’alto.',
            'Contatto al suolo rapidissimo (< 200 ms) con caviglie rigide.',
            'Rimbalza immediatamente verso l’alto.'
          ],
          completed: false
        },
        {
          id: 'ex-3',
          name: 'Nordic Hamstring Curl',
          sets: '3',
          reps: '5',
          load: 'Corpo libero',
          rest: 120,
          notes: 'Focus eccentrico 4-5 secondi.',
          videoUrl: 'https://www.youtube.com/results?search_query=nordic+hamstring+curl+esecuzione+corretta+biomeccanica',
          cues: [
            'Mantieni bacino in retroversione e linea retta ginocchia-spalle.',
            'Controlla la discesa frenando con i bicipiti femorali.'
          ],
          completed: false
        }
      ]
    },
    {
      id: 'day-2',
      name: 'Seduta B — Parte Superiore, Core & Prevenzione',
      exercises: [
        {
          id: 'ex-4',
          name: 'Panca Piana con Bilanciere',
          sets: '4',
          reps: '6-8',
          load: 'RPE 8',
          rest: 120,
          notes: 'Fermo al petto di 1 secondo.',
          videoUrl: 'https://www.youtube.com/results?search_query=panca+piana+bilanciere+esecuzione+corretta',
          cues: [
            'Adduci e deprimi le scapole mantenendo glutei a contatto con la panca.',
            'Gomiti a circa 45-60° rispetto al busto.'
          ],
          completed: false
        },
        {
          id: 'ex-5',
          name: 'Copenhagen Plank',
          sets: '3',
          reps: '25" x lato',
          load: 'Panca',
          rest: 60,
          notes: 'Bacino perfettamente allineato.',
          videoUrl: 'https://www.youtube.com/results?search_query=copenhagen+plank+esecuzione+adduttori',
          cues: [
            'Solleva il bacino allineando testa, tronco e arto superiore.',
            'Evita la rotazione del bacino in avanti.'
          ],
          completed: false
        }
      ]
    }
  ]
};

function analyzeExerciseAI(exerciseName) {
  const clean = exerciseName.trim().toLowerCase();
  const matched = EXERCISE_KNOWLEDGE_BASE.find((item) =>
    item.keywords.some((kw) => clean.includes(kw))
  );

  if (matched) {
    return {
      cues: matched.cues,
      videoUrl: matched.videoUrl,
      category: matched.category
    };
  }

  const encodedQuery = encodeURIComponent(`${exerciseName.trim()} esecuzione corretta tutorial tecnica`);
  return {
    category: 'Analisi Biomeccanica AI',
    cues: [
      `Mantieni il controllo posturale e l'allineamento articolare durante tutto il ROM di ${exerciseName.trim()}.`,
      'Controlla la fase eccentrica (2-3 secondi) evitando compensi lombari o slanci inerziali.',
      'Espira nella fase concentrica di massimo sforzo mantenendo il core attivo.'
    ],
    videoUrl: `https://www.youtube.com/results?search_query=${encodedQuery}`
  };
}

export default function App() {
  const [workout, setWorkout] = useState(() => {
    try {
      const saved = localStorage.getItem('coachforge_workout_v1');
      return saved ? JSON.parse(saved) : INITIAL_WORKOUT;
    } catch {
      return INITIAL_WORKOUT;
    }
  });

  const [mode, setMode] = useState('coach'); // 'coach' | 'client'
  const [activeDayId, setActiveDayId] = useState(workout.days[0]?.id || 'day-1');
  const [searchingExId, setSearchingExId] = useState(null);
  const [selectedModalEx, setSelectedModalEx] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(true);

  // Timer state
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerInitial, setTimerInitial] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('coachforge_workout_v1', JSON.stringify(workout));
    } catch {
      // ignore storage quota
    }
  }, [workout]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if (timerRunning && timerSeconds > 0) {
      timerRef.current = setTimeout(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && timerSeconds === 0) {
      setTimerRunning(false);
      playBeep();
    }
    return () => clearTimeout(timerRef.current);
  }, [timerRunning, timerSeconds]);

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // ignore audio block
    }
  };

  const startRestTimer = (seconds) => {
    const sec = Number(seconds) || 90;
    setTimerInitial(sec);
    setTimerSeconds(sec);
    setTimerRunning(true);
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      alert(
        'Per installare l’app sul telefono:\n\n' +
        '• iPhone (Safari): tocca Condividi (quadrato con freccia) → "Aggiungi a schermata Home".\n' +
        '• Android (Chrome): tocca il menu ⋮ in alto a destra → "Installa app" o "Aggiungi a schermata Home".'
      );
    }
  };

  const activeDay = workout.days.find((d) => d.id === activeDayId) || workout.days[0];

  const updateWorkoutField = (field, value) => {
    setWorkout((prev) => ({ ...prev, [field]: value }));
  };

  const addDay = () => {
    const newId = `day-${Date.now()}`;
    const nextLetter = String.fromCharCode(65 + workout.days.length);
    setWorkout((prev) => ({
      ...prev,
      days: [
        ...prev.days,
        {
          id: newId,
          name: `Seduta ${nextLetter} — Nuova Sessione`,
          exercises: []
        }
      ]
    }));
    setActiveDayId(newId);
  };

  const removeDay = (dayId) => {
    if (workout.days.length <= 1) return;
    const filtered = workout.days.filter((d) => d.id !== dayId);
    setWorkout((prev) => ({ ...prev, days: filtered }));
    if (activeDayId === dayId) {
      setActiveDayId(filtered[0].id);
    }
  };

  const updateDayName = (dayId, name) => {
    setWorkout((prev) => ({
      ...prev,
      days: prev.days.map((d) => (d.id === dayId ? { ...d, name } : d))
    }));
  };

  const addExercise = (dayId) => {
    const newEx = {
      id: `ex-${Date.now()}`,
      name: '',
      sets: '3',
      reps: '10',
      load: 'RPE 8',
      rest: 90,
      notes: '',
      videoUrl: '',
      cues: [],
      completed: false
    };
    setWorkout((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.id === dayId ? { ...d, exercises: [...d.exercises, newEx] } : d
      )
    }));
  };

  const updateExercise = (dayId, exId, field, value) => {
    setWorkout((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.map((ex) =>
                ex.id === exId ? { ...ex, [field]: value } : ex
              )
            }
          : d
      )
    }));
  };

  const removeExercise = (dayId, exId) => {
    setWorkout((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.id === dayId
          ? { ...d, exercises: d.exercises.filter((ex) => ex.id !== exId) }
          : d
      )
    }));
  };

  const triggerAIVideoSearch = (dayId, ex) => {
    if (!ex.name.trim()) return;
    setSearchingExId(ex.id);
    setTimeout(() => {
      const aiResult = analyzeExerciseAI(ex.name);
      setWorkout((prev) => ({
        ...prev,
        days: prev.days.map((d) =>
          d.id === dayId
            ? {
                ...d,
                exercises: d.exercises.map((item) =>
                  item.id === ex.id
                    ? {
                        ...item,
                        videoUrl: aiResult.videoUrl,
                        cues: aiResult.cues
                      }
                    : item
                )
              }
            : d
        )
      }));
      setSearchingExId(null);
    }, 450);
  };

  const toggleExerciseComplete = (dayId, exId) => {
    setWorkout((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.map((ex) =>
                ex.id === exId ? { ...ex, completed: !ex.completed } : ex
              )
            }
          : d
      )
    }));
  };

  const totalExercises = activeDay?.exercises.length || 0;
  const completedExercises = activeDay?.exercises.filter((e) => e.completed).length || 0;
  const progressPercent = totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0;

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 md:pb-12">
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-white leading-none">
                CoachForge <span className="text-orange-400">AI</span>
              </h1>
              <p className="text-[11px] text-slate-400 mt-0.5">Preparazione Atletica & Schede</p>
            </div>
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-2">
            <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center">
              <button
                onClick={() => setMode('coach')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                  mode === 'coach'
                    ? 'bg-orange-500 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Edit3 className="w-4 h-4" />
                Editor Coach
              </button>
              <button
                onClick={() => setMode('client')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                  mode === 'client'
                    ? 'bg-cyan-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                Vista Atleta
              </button>
            </div>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-medium border border-slate-700 transition"
            >
              <Printer className="w-4 h-4 text-orange-400" />
              Esporta PDF
            </button>
          </div>

          <button
            onClick={handleInstallClick}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-500/15 hover:bg-orange-500/25 text-orange-400 border border-orange-500/30 text-xs font-semibold transition"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Installa App</span>
            <span className="sm:hidden">App</span>
          </button>
        </div>
      </header>

      {/* PWA Install Banner on Mobile */}
      {showInstallBanner && (
        <div className="no-print md:hidden bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700/80 px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
            <span>Aggiungi alla schermata Home per usarla a schermo intero in palestra.</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleInstallClick}
              className="px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-semibold"
            >
              Come fare
            </button>
            <button
              onClick={() => setShowInstallBanner(false)}
              className="p-1 text-slate-400 hover:text-white"
              aria-label="Chiudi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Screen Content (Hidden when printing) */}
      <main className="no-print max-w-5xl mx-auto px-4 pt-5 space-y-5">
        {/* Program Metadata Card */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
          {mode === 'coach' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Titolo Programma / Scheda
                </label>
                <input
                  type="text"
                  value={workout.title}
                  onChange={(e) => updateWorkoutField('title', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Atleta / Cliente
                </label>
                <input
                  type="text"
                  value={workout.athlete}
                  onChange={(e) => updateWorkoutField('athlete', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Durata / Mesociclo
                </label>
                <input
                  type="text"
                  value={workout.duration}
                  onChange={(e) => updateWorkoutField('duration', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Obiettivo Tecnico
                </label>
                <input
                  type="text"
                  value={workout.goal}
                  onChange={(e) => updateWorkoutField('goal', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Indicazioni Generali & Riscaldamento
                </label>
                <input
                  type="text"
                  value={workout.coachNotes}
                  onChange={(e) => updateWorkoutField('coachNotes', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 mb-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    Scheda Interattiva Atleta
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">{workout.title}</h2>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Atleta: <span className="text-slate-200 font-medium">{workout.athlete}</span> •{' '}
                    {workout.duration}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Completamento Seduta</span>
                  <span className="text-2xl font-bold text-cyan-400">{progressPercent}%</span>
                </div>
              </div>

              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {workout.coachNotes && (
                <p className="text-xs sm:text-sm text-slate-300 bg-slate-950/80 border border-slate-800/80 rounded-xl p-3">
                  <strong className="text-orange-400">Note Coach:</strong> {workout.coachNotes}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Rest Timer Bar (Visible in Client Mode or whenever active) */}
        {(mode === 'client' || timerRunning || timerSeconds > 0) && (
          <section className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center">
                <Timer className={`w-6 h-6 text-cyan-400 ${timerRunning ? 'animate-pulse' : ''}`} />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Timer Recupero</span>
                <span className="text-2xl font-mono font-bold text-white">
                  {formatTime(timerSeconds)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {[60, 90, 120, 180].map((sec) => (
                <button
                  key={sec}
                  onClick={() => startRestTimer(sec)}
                  className="px-2.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 transition"
                >
                  {sec}s
                </button>
              ))}
              <button
                onClick={() => setTimerRunning(!timerRunning)}
                disabled={timerSeconds === 0}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-semibold transition"
              >
                {timerRunning ? 'Pausa' : 'Avvia'}
              </button>
              <button
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(timerInitial);
                }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* Session Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {workout.days.map((day) => (
            <button
              key={day.id}
              onClick={() => setActiveDayId(day.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border transition ${
                activeDay?.id === day.id
                  ? 'bg-orange-500 text-white border-orange-400 shadow-lg shadow-orange-500/20'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {day.name}
            </button>
          ))}
          {mode === 'coach' && (
            <button
              onClick={addDay}
              className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-slate-900 hover:bg-slate-800 text-orange-400 border border-dashed border-slate-700 whitespace-nowrap transition"
            >
              <Plus className="w-4 h-4" />
              Seduta
            </button>
          )}
        </div>

        {/* Active Session Content */}
        {activeDay && (
          <section className="space-y-4">
            {mode === 'coach' && (
              <div className="flex items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                <input
                  type="text"
                  value={activeDay.name}
                  onChange={(e) => updateDayName(activeDay.id, e.target.value)}
                  className="bg-transparent font-semibold text-white text-sm sm:text-base focus:outline-none w-full"
                />
                {workout.days.length > 1 && (
                  <button
                    onClick={() => removeDay(activeDay.id)}
                    className="p-2 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition shrink-0"
                    title="Elimina seduta"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Exercises List */}
            <div className="space-y-3.5">
              {activeDay.exercises.map((ex, index) => (
                <div
                  key={ex.id}
                  className={`bg-slate-900 border rounded-2xl p-4 transition ${
                    mode === 'client' && ex.completed
                      ? 'border-emerald-500/40 bg-emerald-950/10'
                      : 'border-slate-800'
                  }`}
                >
                  {mode === 'coach' ? (
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        <div className="flex items-center gap-2 flex-1">
                          <span className="w-7 h-7 rounded-lg bg-slate-800 text-orange-400 font-bold text-xs flex items-center justify-center shrink-0">
                            {index + 1}
                          </span>
                          <input
                            type="text"
                            placeholder="Nome esercizio (es. Nordic Hamstring Curl, Drop Jump...)"
                            value={ex.name}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'name', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white focus:outline-none focus:border-orange-500"
                          />
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => triggerAIVideoSearch(activeDay.id, ex)}
                            disabled={!ex.name.trim() || searchingExId === ex.id}
                            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 disabled:opacity-40 text-white text-xs font-bold shadow transition"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            {searchingExId === ex.id ? 'Ricerca AI...' : 'Trova Video & Info AI'}
                          </button>

                          <button
                            onClick={() => removeExercise(activeDay.id, ex.id)}
                            className="p-2.5 rounded-xl bg-slate-950 hover:bg-rose-500/15 text-slate-400 hover:text-rose-400 border border-slate-800 transition"
                            title="Rimuovi esercizio"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Serie</label>
                          <input
                            type="text"
                            value={ex.sets}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'sets', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Ripetizioni / Tempo
                          </label>
                          <input
                            type="text"
                            value={ex.reps}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'reps', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Carico / Intensità
                          </label>
                          <input
                            type="text"
                            value={ex.load}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'load', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Recupero (sec)
                          </label>
                          <input
                            type="number"
                            value={ex.rest}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'rest', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Link Video Dimostrativo (YouTube / URL)
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="url"
                              placeholder="https://www.youtube.com/..."
                              value={ex.videoUrl}
                              onChange={(e) =>
                                updateExercise(activeDay.id, ex.id, 'videoUrl', e.target.value)
                              }
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-cyan-400"
                            />
                            {ex.videoUrl && (
                              <a
                                href={ex.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 shrink-0"
                                title="Apri video"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Note Esecuzione Coach
                          </label>
                          <input
                            type="text"
                            placeholder="Es. Controllo eccentrico 3s, fermo in buca..."
                            value={ex.notes}
                            onChange={(e) =>
                              updateExercise(activeDay.id, ex.id, 'notes', e.target.value)
                            }
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                          />
                        </div>
                      </div>

                      {ex.cues && ex.cues.length > 0 && (
                        <div className="bg-slate-950/90 border border-orange-500/20 rounded-xl p-3">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-400 mb-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Punti Chiave Biomeccanici (Generati da AI)
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                            {ex.cues.map((cue, i) => (
                              <li key={i}>{cue}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Mobile-First Client Card View */
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          onClick={() => toggleExerciseComplete(activeDay.id, ex.id)}
                          className="flex items-start gap-3 text-left flex-1"
                        >
                          {ex.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <h3
                              className={`font-bold text-base sm:text-lg leading-snug ${
                                ex.completed ? 'line-through text-slate-400' : 'text-white'
                              }`}
                            >
                              {ex.name || 'Esercizio senza nome'}
                            </h3>
                            {ex.notes && (
                              <p className="text-xs text-orange-300 mt-0.5">{ex.notes}</p>
                            )}
                          </div>
                        </button>

                        <button
                          onClick={() => setSelectedModalEx(ex)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 text-xs font-semibold shrink-0"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Video & Tecnica
                        </button>
                      </div>

                      <div className="grid grid-cols-4 gap-2 pt-1">
                        <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-2 text-center">
                          <span className="block text-[10px] uppercase text-slate-400">Serie</span>
                          <span className="font-bold text-sm text-white">{ex.sets}</span>
                        </div>
                        <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-2 text-center">
                          <span className="block text-[10px] uppercase text-slate-400">Reps</span>
                          <span className="font-bold text-sm text-white">{ex.reps}</span>
                        </div>
                        <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-2 text-center">
                          <span className="block text-[10px] uppercase text-slate-400">Carico</span>
                          <span className="font-bold text-xs sm:text-sm text-orange-400 truncate block">
                            {ex.load || '-'}
                          </span>
                        </div>
                        <button
                          onClick={() => startRestTimer(ex.rest)}
                          className="bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/30 rounded-xl p-2 text-center transition"
                        >
                          <span className="block text-[10px] uppercase text-cyan-300">Rec</span>
                          <span className="font-bold text-sm text-cyan-400 flex items-center justify-center gap-1">
                            <Timer className="w-3 h-3" />
                            {ex.rest}s
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {mode === 'coach' && (
                <button
                  onClick={() => addExercise(activeDay.id)}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-dashed border-slate-700 hover:border-orange-500/50 text-slate-300 hover:text-orange-400 font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Plus className="w-5 h-5" />
                  Aggiungi Esercizio
                </button>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Bottom Mobile Navigation Bar */}
      <nav className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur border-t border-slate-800 px-3 py-2 flex items-center justify-around">
        <button
          onClick={() => setMode('coach')}
          className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-semibold transition ${
            mode === 'coach' ? 'text-orange-400 bg-orange-500/10' : 'text-slate-400'
          }`}
        >
          <Edit3 className="w-5 h-5" />
          Editor Coach
        </button>
        <button
          onClick={() => setMode('client')}
          className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-semibold transition ${
            mode === 'client' ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-400'
          }`}
        >
          <UserCheck className="w-5 h-5" />
          Vista Atleta
        </button>
        <button
          onClick={() => window.print()}
          className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition"
        >
          <Printer className="w-5 h-5 text-orange-400" />
          Esporta PDF
        </button>
      </nav>

      {/* Video & Biomechanics Modal */}
      {selectedModalEx && (
        <div className="no-print fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-slate-900 border border-slate-700 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
                  Guida Tecnica & Video
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{selectedModalEx.name}</h3>
              </div>
              <button
                onClick={() => setSelectedModalEx(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedModalEx.cues && selectedModalEx.cues.length > 0 && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400">
                  <Info className="w-4 h-4" />
                  Esecuzione Corretta & Biomeccanica
                </div>
                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-4">
                  {selectedModalEx.cues.map((cue, idx) => (
                    <li key={idx}>{cue}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <a
                href={
                  selectedModalEx.videoUrl ||
                  `https://www.youtube.com/results?search_query=${encodeURIComponent(
                    selectedModalEx.name + ' esecuzione corretta'
                  )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg transition"
              >
                <Play className="w-4 h-4 fill-current" />
                Guarda Video su YouTube
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setSelectedModalEx(null)}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clean A4 Printable Layout (Visible ONLY when printing/saving PDF) */}
      <div className="hidden print-only text-slate-900 bg-white">
        <div className="border-b-2 border-slate-900 pb-4 mb-5 flex justify-between items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
              CoachForge AI • Programma di Allenamento
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-1">{workout.title}</h1>
            <p className="text-sm text-slate-600 mt-1">
              <strong>Atleta:</strong> {workout.athlete} | <strong>Durata:</strong>{' '}
              {workout.duration}
            </p>
            <p className="text-sm text-slate-600">
              <strong>Obiettivo:</strong> {workout.goal}
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            Scheda generata con CoachForge AI
          </div>
        </div>

        {workout.coachNotes && (
          <div className="bg-slate-100 border border-slate-300 rounded-lg p-3 mb-5 text-xs text-slate-800">
            <strong>Indicazioni Generali:</strong> {workout.coachNotes}
          </div>
        )}

        <div className="space-y-6">
          {workout.days.map((day) => (
            <div key={day.id} className="break-inside-avoid">
              <h2 className="text-base font-bold bg-slate-900 text-white px-3 py-1.5 rounded-t-md">
                {day.name}
              </h2>
              <table className="w-full border-collapse border border-slate-300 text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-800">
                    <th className="border border-slate-300 p-2 text-left">Esercizio</th>
                    <th className="border border-slate-300 p-2 text-center w-14">Serie</th>
                    <th className="border border-slate-300 p-2 text-center w-20">Reps</th>
                    <th className="border border-slate-300 p-2 text-center w-24">Carico</th>
                    <th className="border border-slate-300 p-2 text-center w-16">Rec</th>
                    <th className="border border-slate-300 p-2 text-left">Note & Video</th>
                  </tr>
                </thead>
                <tbody>
                  {day.exercises.map((ex) => (
                    <tr key={ex.id}>
                      <td className="border border-slate-300 p-2 font-semibold">{ex.name}</td>
                      <td className="border border-slate-300 p-2 text-center">{ex.sets}</td>
                      <td className="border border-slate-300 p-2 text-center">{ex.reps}</td>
                      <td className="border border-slate-300 p-2 text-center">{ex.load}</td>
                      <td className="border border-slate-300 p-2 text-center">{ex.rest}s</td>
                      <td className="border border-slate-300 p-2">
                        <div>{ex.notes}</div>
                        {ex.videoUrl && (
                          <a
                            href={ex.videoUrl}
                            className="text-blue-700 underline text-[11px] block mt-0.5"
                          >
                            Guarda Video Esecuzione
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
