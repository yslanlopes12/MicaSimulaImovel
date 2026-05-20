export function calculateSimulation(data) {
  const {
    valorImovel,
    subsidio,
    taxaAnual,
    entrada,
    mesesEntrada,
    mesesFinanciamento,
    lotes,
    valorDescontoAdimplencia
  } = data;

  const valorFinanciado = Math.max(0, valorImovel - subsidio - entrada);

  // Lotes (Atos Iniciais)
  const totalLotes = lotes.reduce((acc, curr) => acc + (Number(curr) || 0), 0);
  const restanteEntrada = Math.max(0, entrada - totalLotes);
  const parcelaEntrada = mesesEntrada > 0 ? restanteEntrada / mesesEntrada : 0;
  const parcelaEntradaComAdimplencia = Math.max(0, parcelaEntrada - valorDescontoAdimplencia);

  // Financiamento – Tabela PRICE (parcelas fixas)
  const taxaMensal = taxaAnual / 12 / 100;
  let parcelaFinanciamento = 0;
  if (taxaMensal > 0 && mesesFinanciamento > 0 && valorFinanciado > 0) {
    parcelaFinanciamento =
      valorFinanciado *
      (taxaMensal * Math.pow(1 + taxaMensal, mesesFinanciamento)) /
      (Math.pow(1 + taxaMensal, mesesFinanciamento) - 1);
  }

  const totalPagoFinanciamento = parcelaFinanciamento * mesesFinanciamento;
  const jurosTotais = totalPagoFinanciamento - valorFinanciado;

  return {
    valorFinanciado,
    totalLotes,
    parcelaEntrada,
    parcelaEntradaComAdimplencia,
    parcelaFinanciamento,
    totalPagoFinanciamento,
    jurosTotais,
  };
}

export function generateAmortizationSchedule(data) {
  const {
    valorImovel,
    subsidio,
    entrada,
    taxaAnual,
    mesesFinanciamento
  } = data;

  const valorFinanciado = Math.max(0, valorImovel - subsidio - entrada);
  const taxaMensal = taxaAnual / 12 / 100;

  if (taxaMensal <= 0 || mesesFinanciamento <= 0 || valorFinanciado <= 0) return [];

  const parcela =
    valorFinanciado *
    (taxaMensal * Math.pow(1 + taxaMensal, mesesFinanciamento)) /
    (Math.pow(1 + taxaMensal, mesesFinanciamento) - 1);

  const schedule = [];
  let saldo = valorFinanciado;

  for (let i = 1; i <= mesesFinanciamento; i++) {
    const juros = saldo * taxaMensal;
    const amortizacao = parcela - juros;
    saldo = Math.max(0, saldo - amortizacao);

    schedule.push({
      mes: i,
      prestacao: parcela,
      juros,
      amortizacao,
      saldoDevedor: saldo,
    });
  }

  return schedule;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}
