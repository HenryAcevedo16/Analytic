'use client';

export default function Sidebar({ activeSection, onSectionChange }) {
  const navItems = [
    { id: 'overview', label: 'Resumen', icon: 'dashboard' },
    { id: 'engagement', label: 'Engagement', icon: 'analytics' },
    { id: 'demographics', label: 'Audiencia', icon: 'group' },
    { id: 'content', label: 'Contenido', icon: 'grid_view' },
    { id: 'analysis', label: 'Análisis', icon: 'psychology' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[200px] bg-surface-container-low/80 backdrop-blur-xl border-r border-outline-variant/10 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 pb-8">
        <h1 className="font-headline text-xl font-bold">
          <span className="bg-gradient-to-r from-primary via-tertiary to-secondary bg-clip-text text-transparent">
            SocialIQ
          </span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200 group relative
                    ${isActive
                      ? 'bg-primary/15 text-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50'
                    }`}
                >
                  {/* Active indicator bar */}
                  {isActive && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-l-full" />
                  )}
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Settings */}
      <div className="px-3 mb-2">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50 transition-all duration-200">
          <span className="material-symbols-outlined text-[20px]">settings</span>
          <span className="font-medium">Ajustes</span>
        </button>
      </div>

      {/* Upgrade button */}
      <div className="p-4 pt-2">
        <button className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary/80 to-tertiary/80 text-white text-sm font-semibold glow-purple hover:from-primary hover:to-tertiary transition-all duration-300 shadow-lg shadow-primary/20">
          Mejorar a Pro
        </button>
      </div>
    </aside>
  );
}
