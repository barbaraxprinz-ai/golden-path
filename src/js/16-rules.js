/* ===================== RULES ===================== */
function renderRules() {
  $("#ruleFields").innerHTML = Object.entries(T)
    .map(([k, t]) => `<li><b>${t.name}</b> – ${DESC[k]}</li>`)
    .join("");
  $("#ruleArch").innerHTML = D.archetypes
    .map(
      (a) =>
        `<li><b>${esc(a.name)}</b> – ${esc(a.essence)} ${(D3.archMantra || {})[a.id] ? "<i>“" + esc(D3.archMantra[a.id]) + "”</i> " : ""}${esc(a.ability)}</li>`,
    )
    .join("");
}
