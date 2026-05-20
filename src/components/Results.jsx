import { formatCurrency } from '../utils/formulas';
import { Wallet, CheckCircle, Percent, ArrowUpRight, ShieldCheck, Flame } from 'lucide-react';

export default function Results({ results, formData }) {
  if (!results) return null;

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Valor Financiado */}
        <div className="relative overflow-hidden bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300 hover:shadow-lg">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Valor Financiado</span>
            <Wallet className="h-4 w-4 text-indigo-500" />
          </div>
          <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight">
            {formatCurrency(results.valorFinanciado)}
          </span>
        </div>

        {/* Benefício MCMV (Subsídio) */}
        <div className="relative overflow-hidden bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300 hover:shadow-lg">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Benefício MCMV</span>
            <span className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Subsídio Estimado
            </span>
          </div>
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
            {formatCurrency(formData.subsidio)}
          </span>
        </div>

        {/* Taxa de Juros */}
        <div className="relative overflow-hidden bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300 hover:shadow-lg">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Taxa de Juros (a.a.)</span>
            <Percent className="h-4 w-4 text-amber-500" />
          </div>
          <span className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white tracking-tight">
            {formData.taxaAnual}%
          </span>
        </div>

        {/* Primeira Parcela (Glow/Featured KPI Card) */}
        <div className="relative overflow-hidden bg-white dark:bg-zinc-950 p-6 rounded-3xl border-l-[5px] border-l-black dark:border-l-white border-y border-r border-slate-100 dark:border-zinc-900 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5">
              Primeira Parcela <Flame className="h-3.5 w-3.5 text-black dark:text-white animate-pulse" />
            </span>
            <ArrowUpRight className="h-4 w-4 text-black dark:text-white" />
          </div>
          <span className="text-3xl sm:text-4xl font-black text-black dark:text-white tracking-tighter">
            {formatCurrency(results.parcelaFinanciamento)}
          </span>
        </div>
      </div>

      {/* Details Grid: Entrada & Financiamento summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resumo da Entrada */}
        <div className="bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300">
          <h4 className="text-sm font-bold text-black dark:text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-indigo-500" />
            Fluxo da Entrada
          </h4>
          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Total em Lotes (Sem Juros)</span>
              <span className="font-bold text-black dark:text-white">{formatCurrency(results.totalLotes)}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Restante da Entrada</span>
              <span className="font-bold text-black dark:text-white">{formatCurrency(Math.max(0, formData.entrada - results.totalLotes))}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Parcela Original ({formData.mesesEntrada}x)</span>
              <span className="font-semibold text-neutral-400 dark:text-neutral-500 line-through">{formatCurrency(results.parcelaEntrada)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                Com Adimplência
              </span>
              <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {formatCurrency(results.parcelaEntradaComAdimplencia)}
              </span>
            </div>
          </div>
        </div>

        {/* Resumo Financeiro Geral */}
        <div className="bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300">
          <h4 className="text-sm font-bold text-black dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-500" />
            Custo Efetivo Total
          </h4>
          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Valor do Imóvel</span>
              <span className="font-bold text-black dark:text-white">{formatCurrency(formData.valorImovel)}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Total Pago Financiamento</span>
              <span className="font-bold text-black dark:text-white">{formatCurrency(results.totalPagoFinanciamento)}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
              <span className="text-neutral-600 dark:text-neutral-400 font-medium">Juros Totais Corridos</span>
              <span className="font-semibold text-rose-500">{formatCurrency(results.jurosTotais)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <span className="font-bold text-black dark:text-white">Total do Investimento</span>
              <span className="text-xl font-extrabold text-black dark:text-white">
                {formatCurrency(results.totalPagoFinanciamento + formData.subsidio + formData.entrada)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
