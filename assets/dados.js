(() => {
  'use strict';
  const form = document.querySelector('#dados-calculator');
  if (!form) return;
  const ids = ['dados-horas', 'dados-pessoas', 'dados-custo', 'dados-reducao'];
  const fields = ids.map(id => document.getElementById(id));
  const money = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'});
  const number = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:2});
  const result = document.getElementById('dados-valor');
  const summary = document.getElementById('dados-resumo');
  const current = document.getElementById('dados-atual');
  function update() {
    if (fields.some(field => !field.validity.valid || !Number.isFinite(field.valueAsNumber))) {
      result.value = '—'; summary.textContent = 'Preencha os campos com valores válidos.'; current.textContent = ''; return;
    }
    const [hours, people, cost, reduction] = fields.map(field => field.valueAsNumber);
    const baseline = hours * people * cost;
    const savedHours = hours * people * reduction / 100;
    const saved = savedHours * cost;
    result.value = money.format(saved);
    summary.textContent = `${number.format(savedHours)} horas/mês · ${money.format(saved * 12)} em 12 meses`;
    current.textContent = `Custo mensal estimado da rotina: ${money.format(baseline)}.`;
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  update();
})();
