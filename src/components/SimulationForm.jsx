import { Home, DollarSign, Percent, Calendar, PlusCircle, Trash2 } from 'lucide-react';

export default function SimulationForm({ formData, setFormData, onReset }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: name === 'nomeEmpreendimento' ? value : Number(value) || 0
      };

      // If Imovel changed, ensure Entrada is not greater than Imovel
      if (name === 'valorImovel' && prev.entrada > Number(value)) {
        updated.entrada = Number(value);
      }
      return updated;
    });
  };

  const handleLoteChange = (index, value) => {
    const newLotes = [...formData.lotes];
    newLotes[index] = Number(value) || 0;
    setFormData((prev) => ({ ...prev, lotes: newLotes }));
  };

  const addLote = () => {
    setFormData((prev) => ({ ...prev, lotes: [...prev.lotes, 0] }));
  };

  const removeLote = (index) => {
    const newLotes = formData.lotes.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, lotes: newLotes }));
  };

  const inputClasses = "w-full pl-9 pr-4 py-2 bg-neutral-50 dark:bg-zinc-900 text-black dark:text-white border border-neutral-200 dark:border-zinc-800 rounded-xl focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-transparent outline-none transition-all text-sm font-medium";

  return (
    <div className="bg-white dark:bg-zinc-950 rounded-3xl p-6 shadow-xl shadow-slate-100/50 dark:shadow-none border border-slate-100 dark:border-zinc-900 transition-all duration-300">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-zinc-900">
        <h3 className="text-lg font-bold tracking-tight text-black dark:text-white flex items-center gap-2">
          Parâmetros
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
        >
          Limpar Tudo
        </button>
      </div>

      <div className="space-y-6">
        {/* Empreendimento */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Empreendimento</label>
          <div className="relative">
            <Home className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              name="nomeEmpreendimento"
              value={formData.nomeEmpreendimento}
              onChange={handleChange}
              className={inputClasses}
              placeholder="Nome do Imóvel"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Valor do Imóvel</label>
            <div className="relative w-40">
              <DollarSign className="absolute left-2.5 top-2 h-3.5 w-3.5 text-neutral-400" />
              <input
                type="number"
                name="valorImovel"
                value={formData.valorImovel || ''}
                onChange={handleChange}
                className="w-full pl-7 pr-2 py-1 bg-neutral-50 dark:bg-zinc-900 text-black dark:text-white border border-neutral-200 dark:border-zinc-800 rounded-lg outline-none text-right text-xs font-bold"
                placeholder="0"
              />
            </div>
          </div>
          <input
            type="range"
            name="valorImovel"
            min="100000"
            max="500000"
            step="5000"
            value={formData.valorImovel}
            onChange={handleChange}
            className="w-full h-1.5 bg-neutral-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
          />
          <div className="flex justify-between text-[10px] font-bold text-neutral-400 dark:text-neutral-500">
            <span>R$ 100k</span>
            <span>R$ 500k</span>
          </div>
        </div>

        {/* Entrada Slider + Input */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Entrada</label>
            <div className="relative w-40">
              <DollarSign className="absolute left-2.5 top-2 h-3.5 w-3.5 text-neutral-400" />
              <input
                type="number"
                name="entrada"
                value={formData.entrada || ''}
                onChange={handleChange}
                className="w-full pl-7 pr-2 py-1 bg-neutral-50 dark:bg-zinc-900 text-black dark:text-white border border-neutral-200 dark:border-zinc-800 rounded-lg outline-none text-right text-xs font-bold"
                placeholder="0"
              />
            </div>
          </div>
          <input
            type="range"
            name="entrada"
            min="0"
            max={formData.valorImovel}
            step="1000"
            value={formData.entrada}
            onChange={handleChange}
            className="w-full h-1.5 bg-neutral-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
          />
          <div className="flex justify-between text-[10px] font-bold text-neutral-400 dark:text-neutral-500">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Grid for other parameters */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          {/* Prazo */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Prazo (meses)</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
              <input
                type="number"
                name="mesesFinanciamento"
                value={formData.mesesFinanciamento || ''}
                onChange={handleChange}
                className={inputClasses}
                placeholder="360"
              />
            </div>
          </div>

          {/* Taxa de Juros */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Juros Anual (%)</label>
            <div className="relative">
              <Percent className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
              <input
                type="number"
                name="taxaAnual"
                value={formData.taxaAnual || ''}
                onChange={handleChange}
                step="0.1"
                className={inputClasses}
                placeholder="5.5"
              />
            </div>
          </div>

          {/* Subsídio */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Subsídio (R$)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
              <input
                type="number"
                name="subsidio"
                value={formData.subsidio || ''}
                onChange={handleChange}
                className={inputClasses}
                placeholder="0"
              />
            </div>
          </div>

          {/* Meses Entrada */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Prazo Entrada</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
              <input
                type="number"
                name="mesesEntrada"
                value={formData.mesesEntrada || ''}
                onChange={handleChange}
                className={inputClasses}
                placeholder="36"
              />
            </div>
          </div>

          {/* Desconto Adimplência */}
          <div className="col-span-2 space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Desconto Adimplência (R$)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
              <input
                type="number"
                name="valorDescontoAdimplencia"
                value={formData.valorDescontoAdimplencia || ''}
                onChange={handleChange}
                className={inputClasses}
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Lotes Section */}
        <div className="pt-4 border-t border-slate-100 dark:border-zinc-900">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Lotes (Atos Iniciais)</span>
            <button
              onClick={addLote}
              className="text-xs font-bold text-neutral-900 dark:text-white flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <PlusCircle className="h-3.5 w-3.5" /> Adicionar
            </button>
          </div>

          {formData.lotes.length === 0 ? (
            <p className="text-xs text-neutral-400 dark:text-neutral-500 italic">Nenhum lote adicionado.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-36 overflow-y-auto pr-1">
              {formData.lotes.map((lote, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="relative flex-grow">
                    <DollarSign className="absolute left-2.5 top-2 h-3.5 w-3.5 text-neutral-400" />
                    <input
                      type="number"
                      value={lote || ''}
                      onChange={(e) => handleLoteChange(index, e.target.value)}
                      className="w-full pl-7 pr-2 py-1.5 bg-neutral-50 dark:bg-zinc-900 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-lg outline-none text-xs font-semibold"
                      placeholder={`Lote ${index + 1}`}
                    />
                  </div>
                  <button
                    onClick={() => removeLote(index)}
                    className="p-1.5 text-neutral-400 hover:text-red-500 transition-colors rounded-lg hover:bg-neutral-50 dark:hover:bg-zinc-900"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
