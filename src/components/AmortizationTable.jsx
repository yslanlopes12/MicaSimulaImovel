import { useState } from 'react';
import { formatCurrency } from '../utils/formulas';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, ListOrdered } from 'lucide-react';

export default function AmortizationTable({ schedule }) {
  const [showAll, setShowAll] = useState(false);

  if (!schedule || schedule.length === 0) return null;

  const displayLimit = 6; // Standard list size in fintech dashboards
  const displayedSchedule = showAll ? schedule : schedule.slice(0, displayLimit);

  // Filter chart data to show ~15 points for maximum fidelity and smooth lines
  const step = Math.max(1, Math.floor(schedule.length / 15));
  const chartData = schedule.filter((_, idx) => idx % step === 0 || idx === schedule.length - 1).map(item => ({
    mes: item.mes,
    saldo: Math.round(item.saldoDevedor),
    amortizacao: Math.round(item.amortizacao),
    juros: Math.round(item.juros)
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {/* Chart Card */}
      <div className="bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300">
        <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
          <TrendingDown className="h-4 w-4 text-indigo-500" />
          Evolução do Saldo Devedor
        </h4>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradientSaldo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-zinc-900" />
              <XAxis 
                dataKey="mes" 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                dy={8}
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `R$ ${(value / 1000)}k`}
                dx={-8}
              />
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                labelFormatter={(label) => `Mês ${label}`}
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
                  backgroundColor: '#0f172a',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: '600'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="saldo" 
                name="Saldo Devedor" 
                stroke="#6366f1" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#gradientSaldo)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-slate-100 dark:border-zinc-900 shadow-md shadow-slate-100/30 dark:shadow-none transition-all duration-300 flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
            <ListOrdered className="h-4 w-4 text-emerald-500" />
            Tabela de Amortização
          </h4>

          <div className="overflow-x-auto select-none rounded-2xl border border-slate-100 dark:border-zinc-900">
            <table className="w-full text-xs text-left">
              <thead className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase bg-slate-50 dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-900">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mês</th>
                  <th className="px-4 py-3 font-semibold">Prestação</th>
                  <th className="px-4 py-3 font-semibold">Juros</th>
                  <th className="px-4 py-3 font-semibold">Amortiz.</th>
                  <th className="px-4 py-3 font-semibold">Saldo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-900">
                {displayedSchedule.map((row) => (
                  <tr 
                    key={row.mes} 
                    className="hover:bg-slate-50/50 dark:hover:bg-zinc-900/50 transition-colors"
                  >
                    <td className="px-4 py-2.5 font-medium text-neutral-500">{row.mes}</td>
                    <td className="px-4 py-2.5 font-bold text-black dark:text-white">{formatCurrency(row.prestacao)}</td>
                    <td className="px-4 py-2.5 text-rose-500 font-medium">{formatCurrency(row.juros)}</td>
                    <td className="px-4 py-2.5 text-emerald-600 dark:text-emerald-400 font-medium">{formatCurrency(row.amortizacao)}</td>
                    <td className="px-4 py-2.5 font-bold text-black dark:text-white">{formatCurrency(row.saldoDevedor)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {schedule.length > displayLimit && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-4 w-full py-2.5 text-xs font-bold text-black dark:text-white border border-neutral-200 dark:border-zinc-800 hover:bg-neutral-50 dark:hover:bg-zinc-900 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
          >
            {showAll ? 'Ver Menos' : `Ver Tabela Completa →`}
          </button>
        )}
      </div>
    </div>
  );
}
