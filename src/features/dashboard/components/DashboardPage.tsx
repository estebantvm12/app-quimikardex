export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Dashboard General</h1>
        <p className="text-xs text-slate-500">Resumen operativo del estado del laboratorio de química.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
          <p className="text-xs font-medium text-slate-500">Reactivos Registrados</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">124</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
          <p className="text-xs font-medium text-slate-500">Alertas de Stock Bajo</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">8</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
          <p className="text-xs font-medium text-slate-500">Movimientos este mes</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">45</p>
        </div>
      </div>
    </div>
  );
}