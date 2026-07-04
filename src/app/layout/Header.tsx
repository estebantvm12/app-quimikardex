export function Header() {
  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2 py-0.5 rounded border border-emerald-200/60 font-mono">
          Centro de Biotecnología
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs font-medium text-slate-700">Usuario SENA</p>
          <p className="text-[10px] font-mono text-slate-400 capitalize">Instructor / Alumno</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
          U
        </div>
      </div>
    </header>
  );
}