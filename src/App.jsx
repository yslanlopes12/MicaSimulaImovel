import { useEffect } from 'react';
import Header from './components/Header';
import SimulationForm from './components/SimulationForm';
import Results from './components/Results';
import AmortizationTable from './components/AmortizationTable';
import { useLocalStorage } from './hooks/useLocalStorage';
import { calculateSimulation, generateAmortizationSchedule, formatCurrency } from './utils/formulas';

const INITIAL_DATA = {
  nomeEmpreendimento: 'Ideal Liberdade',
  valorImovel: 250000,
  subsidio: 15400,
  taxaAnual: 5.5,
  entrada: 50000,
  mesesEntrada: 36,
  mesesFinanciamento: 360,
  lotes: [1000, 1000, 1000],
  valorDescontoAdimplencia: 166.67
};

export default function App() {
  const [formData, setFormData] = useLocalStorage('simulador-imovel-data-v2', INITIAL_DATA);
  const [isDark, setIsDark] = useLocalStorage('simulador-theme-dark-v2', false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja redefinir os dados para o padrão?')) {
      setFormData(INITIAL_DATA);
    }
  };

  const results = calculateSimulation(formData);
  const schedule = generateAmortizationSchedule(formData);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      {/* Decorative Blur Shapes */}
      <div className="absolute top-0 left-0 right-0 h-[600px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] rounded-full bg-blue-200/20 dark:bg-zinc-900/20 blur-[120px]" />
        <div className="absolute top-[10%] right-[-10%] w-[45%] h-[55%] rounded-full bg-indigo-200/20 dark:bg-zinc-900/10 blur-[120px]" />
      </div>

      <Header toggleTheme={toggleTheme} isDark={isDark} />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4 leading-tight">
            Simule seu <span className="underline decoration-indigo-500/50 underline-offset-4">financiamento</span> com clareza e precisão
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed">
            Explore as melhores opções para realizar o sonho da casa própria com as condições do programa <span className="font-semibold text-neutral-800 dark:text-neutral-200">Minha Casa Minha Vida</span>.
          </p>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Parameters */}
          <div className="lg:col-span-5 space-y-6">
            <SimulationForm
              formData={formData}
              setFormData={setFormData}
              onReset={handleReset}
            />
          </div>

          {/* Right Column: Dynamic Fintech Results & Charts */}
          <div className="lg:col-span-7 space-y-6">
            <Results results={results} formData={formData} />
            <AmortizationTable schedule={schedule} />
          </div>
        </div>
      </main>

      {/* Premium Footer */}
      <footer className="mt-auto border-t border-slate-200/50 dark:border-zinc-800/50 bg-white/30 dark:bg-zinc-950/30 backdrop-blur-md py-6 text-center text-xs text-neutral-500 dark:text-neutral-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-medium">© {new Date().getFullYear()} Simulador MCMV. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-neutral-400 dark:text-neutral-600">
            <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">FAQ</a>
            <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
