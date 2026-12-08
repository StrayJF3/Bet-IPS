import { z } from 'zod';
import { useAsync } from '../hooks/useAsync';
import { request } from '../services/apiClient';

const healthSchema = z.object({ status: z.literal('ok'), model_version: z.string().max(40) });

/** Barra superior: marca UIDE a la izquierda, navegación y estado de la API. */
export function Header() {
  const health = useAsync((signal) => request('/api/health', healthSchema, { signal, timeoutMs: 5000 }));
  const online = health.status === 'success';
  const label = online ? 'Modelo en línea' : health.status === 'loading' ? 'Conectando…' : 'Sin conexión';
  const dot = online ? 'bg-emerald-400' : health.status === 'loading' ? 'bg-slate-500' : 'bg-rose-500';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/75 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-6xl items-center gap-6 px-4 sm:px-6 lg:h-24 lg:px-8">
        {/* Marca UIDE pegada a la izquierda */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-3 text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          <img src="/brand/uide-logo-oscuro.png" alt="UIDE" className="h-10 w-auto lg:h-12" />
          <span className="border-l border-white/20 pl-3">Bet-IPS</span>
        </a>

        {/* Navegación y estado, fluyendo desde la izquierda */}
        <div className="flex items-center gap-5 text-base font-medium text-slate-300 sm:gap-8 lg:text-lg">
          <a href="#pronostico" className="hidden transition hover:text-white sm:inline">
            Pronóstico
          </a>
          <a href="#modelo" className="hidden transition hover:text-white md:inline">
            El modelo
          </a>
          <a href="#equipo" className="transition hover:text-white">
            Equipo
          </a>
          <span className="flex items-center gap-2 text-sm lg:text-base" title={label}>
            <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
            <span className="hidden lg:inline">{label}</span>
          </span>
        </div>
      </nav>
    </header>
  );
}
