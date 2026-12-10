import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Feather,
  Library,
  Moon,
  Plus,
  Sun,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { AddWorkModal } from './AddWorkModal';
import { InstallPwaButton } from './InstallPwaButton';

const NAV_ITEMS = [
  { to: '/', label: 'Lectura', icon: BookOpen, end: true },
  { to: '/lexico', label: 'Léxico', icon: Feather, end: false },
  { to: '/constelacion', label: 'Constelación', icon: Compass, end: false },
  { to: '/biblioteca', label: 'Biblioteca', icon: Library, end: false },
];

export function Layout() {
  const { theme, toggleTheme } = useAppStore();
  const [addModalOpen, setAddModalOpen] = useState(false);

  return (
    <div className="paper-grain min-h-screen flex flex-col bg-paper text-ink transition-colors duration-300">
      {/* Top editorial masthead */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <NavLink
            to="/"
            className="group flex items-baseline gap-3 focus:outline-none"
          >
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-ink transition-colors group-hover:text-accent-terracotta sm:text-[1.65rem]">
              AMAWTA
            </span>
            <span className="hidden font-sans text-[11px] uppercase tracking-[0.2em] text-ink-subtle lg:inline">
              Filosofía · Poesía · Arte · Léxico
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium tracking-wide transition-all',
                    isActive
                      ? 'bg-ink text-paper shadow-sm'
                      : 'text-ink-muted hover:bg-elevated hover:text-ink',
                  )
                }
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <InstallPwaButton />
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent-terracotta/40 bg-accent-terracotta/10 px-3 py-1.5 font-sans text-xs font-medium text-accent-terracotta transition-colors hover:bg-accent-terracotta hover:text-paper"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Añadir obra</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Cambiar a modo papel claro'
                  : 'Cambiar a modo noche obsidiana'
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink-muted transition-colors hover:border-accent-terracotta/40 hover:text-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-accent-gold" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-6 sm:px-6 sm:pt-8 md:pb-12">
        <Outlet />
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Navegación móvil"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 px-2 py-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 font-sans text-[11px] font-medium transition-colors',
                  isActive
                    ? 'text-accent-terracotta'
                    : 'text-ink-subtle hover:text-ink',
                )
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <AddWorkModal open={addModalOpen} onClose={() => setAddModalOpen(false)} />
    </div>
  );
}
