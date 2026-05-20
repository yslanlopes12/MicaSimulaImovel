import { Moon, Sun, Settings, Bell } from 'lucide-react';
import { useState } from 'react';

export default function Header({ toggleTheme, isDark }) {
  const [activeTab, setActiveTab] = useState('Simulador');

  const tabs = ['Simulador', 'Taxas', 'Minha Conta', 'Suporte'];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border-b border-slate-200/40 dark:border-zinc-800/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
              Simulador <span className="bg-black dark:bg-white text-white dark:text-black px-1.5 py-0.5 rounded text-xs font-black ml-1">MCMV</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg hover:text-neutral-900 dark:hover:text-white ${
                  activeTab === tab 
                    ? 'text-neutral-900 dark:text-white' 
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-black dark:bg-white rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              aria-label="Alternar tema"
            >
              {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
              <Settings className="h-4.5 w-4.5" />
            </button>

            <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors relative">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-neutral-900 dark:bg-white rounded-full" />
            </button>

            <button className="ml-2 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-200 shadow-sm">
              Entrar
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

