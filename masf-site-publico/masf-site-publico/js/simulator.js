// Parâmetros de referência do simulador — AJUSTE com os custos reais da MASF.
const SIM = { baseFixo: 1500, staffPorPessoa: 150, margemMin: 0.9, margemMax: 1.2 };
const $ = id => document.getElementById(id);
const fmt = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
function calcSim() {
  const participantes = +$("sim-participantes").value;
  const kit = +$("sim-kit").value;
  const estrutura = +$("sim-estrutura").value;
  const staff = +$("sim-staff").value;
  $("sim-participantes-out").textContent = participantes;
  $("sim-staff-out").textContent = staff;
  const total = SIM.baseFixo + participantes * kit + estrutura + staff * SIM.staffPorPessoa;
  const min = total * SIM.margemMin, max = total * SIM.margemMax;
  $("sim-total").textContent = fmt(min) + " – " + fmt(max);
  $("sim-detalhe").textContent = `${participantes} participantes · kit ${fmt(kit)}/pessoa · estrutura ${fmt(estrutura)} · ${staff} de staff. Estimativa inicial, não é preço final.`;
  const campo = $("estimate-field");
  if (campo) campo.value = `${fmt(min)} – ${fmt(max)} (${participantes} participantes)`;
  const part = document.querySelector('[name="participants"]');
  if (part && !part.value) part.value = participantes;
}
["sim-participantes","sim-kit","sim-estrutura","sim-staff"].forEach(id => $(id)?.addEventListener("input", calcSim));
calcSim();
