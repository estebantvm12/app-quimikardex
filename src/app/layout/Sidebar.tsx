import { NavLink } from 'react-router-dom';

export function Sidebar() {
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/reactivos', label: 'Inventario', icon: '🧪' },
    { to: '/kardex', label: 'Movimientos Kardex', icon: '📋' },
  ];

  return (
    <aside className="w-60 border-r border-slate-200 bg-white flex flex-col shrink-0 select-none">
      {/* Logo */}
      <div className="h-14 border-b border-slate-200 px-5 flex items-center gap-2">
        <span className="text-base font-bold tracking-tight text-slate-900">
          Quimi<span className="text-emerald-600">Kardex</span>
        </span>
      </div>

      {/* Navegación */}
      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 text-xs font-medium rounded transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <span className="text-sm">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer del Sidebar */}
      <div className="p-3 border-t border-slate-100">
        <button className="w-full text-left px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded transition-colors flex items-center gap-3">
          <span>🚪</span> Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}