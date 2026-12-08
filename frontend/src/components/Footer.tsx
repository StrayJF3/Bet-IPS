export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-10 text-center text-xs text-slate-500 sm:px-6">
      {/* Marca institucional UIDE */}
      <div className="mb-6 flex flex-col items-center gap-3">
        <img src="/brand/uide-logo-oscuro.png" alt="UIDE · Powered by Arizona State University" className="h-14 w-auto" />
      </div>
      <p>Bet-IPS · Proyecto universitario. Las probabilidades son estimaciones estadísticas, no garantías.</p>
      <p className="mt-1">
        Datos: histórico de partidos internacionales y ranking FIFA. Modelo: KNN · UIDE · Isaac Bonilla, Juan Fernández
        y Anderson Granda.
      </p>
    </footer>
  );
}
