import { motion } from 'framer-motion';
import {
  BookOpen,
  Flame,
  Grid3X3,
  Home,
  Layers,
  PlayCircle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getRankForXp } from '../data/agencies';
import type { AppScreen, PlayerProgress } from '../types/game';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  screen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  progress: PlayerProgress;
  onToggleSound: () => void;
}

const NAV_ITEMS: { id: AppScreen; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Sảnh Chính', icon: Home },
  { id: 'play', label: 'Luyện Tập', icon: PlayCircle },
  { id: 'campaign', label: '10 Chương', icon: Layers },
  { id: 'survival', label: 'Sinh Tồn', icon: Flame },
  { id: 'matrix', label: 'Ma Trận Sai', icon: Grid3X3 },
  { id: 'handbook', label: 'Cẩm Nang 2025', icon: BookOpen },
];

export function Navbar({ screen, onNavigate, progress, onToggleSound }: NavbarProps) {
  const { current } = getRankForXp(progress.xp);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/80 bg-[#FBF8F1]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => {
            soundEngine.playClick();
            onNavigate('home');
          }}
          className="group flex items-center gap-2.5 text-left"
        >
          <motion.div
            whileHover={{ rotate: [-4, 4, 0], scale: 1.06 }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-700 to-red-900 text-lg text-amber-200 shadow-md ring-2 ring-amber-400/60"
          >
            🏛️
          </motion.div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black tracking-tight text-red-900 sm:text-base">
                ĐÚNG CỬA CHƯA BÁC?
              </span>
              <span className="hidden rounded-md bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-800 ring-1 ring-amber-300 md:inline-block">
                2025–2026
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              300 Tình Huống • 18 Cơ Quan • Ma Trận Sai 18×18
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate(item.id);
                }}
                className={`relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'text-red-900'
                    : 'text-slate-600 hover:bg-amber-100/70 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-amber-200/80 ring-1 ring-amber-400/70"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Status: Rank + XP + Sound */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-amber-300/80 bg-white/90 px-2.5 py-1 shadow-xs sm:flex">
            <span className="text-base">{current.badge}</span>
            <div className="leading-none">
              <div className="text-[11px] font-bold text-slate-800">{current.title}</div>
              <div className="mt-0.5 font-mono text-[10px] font-bold text-amber-700">
                {progress.xp.toLocaleString()} XP • {progress.masteredIds.length}/300
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onToggleSound();
            }}
            title={progress.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-300/80 bg-white text-slate-700 shadow-xs transition hover:bg-amber-50 hover:text-red-800"
          >
            {progress.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-emerald-700" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex gap-1 overflow-x-auto border-t border-amber-200/60 px-2 py-1.5 lg:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playClick();
                onNavigate(item.id);
              }}
              className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                active
                  ? 'bg-red-800 text-amber-100 shadow-xs'
                  : 'bg-white/70 text-slate-700 hover:bg-amber-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
