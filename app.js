const $ = selector => document.querySelector(selector); 
const toggle = $("#toggle"), menu = $("#menu");
function dropdown(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
}
toggle.onclick = () => dropdown(menu.hidden);
document.addEventListener("click", e => {
  if (!e.target.closest(".reports")) dropdown(false);
});
document.addEventListener("focusin", e => {
  if (!e.target.closest(".reports")) dropdown(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !menu.hidden) {dropdown(false); toggle.focus()}
});
document.querySelectorAll("[data-panel]").forEach(button => {
  button.onclick = () => {
    if (!menu.hidden) {dropdown(false);toggle.focus()}
    const panel = $("#"+button.dataset.panel); panel.showModal(); panel.scrollTop=0;
  };
});
document.querySelectorAll("dialog").forEach(panel => {
  const close = document.createElement("button");
  close.className = "close";
  close.textContent = "×";
  close.setAttribute("aria-label","Close");
  panel.prepend(close);
  panel.onclick = e => {
    if (e.target.closest("a,.close")) panel.close();
  };
});



const result = $("#result");
const reportPages = new Map([
  ["WGL-81S467295E", "draft-81s467295e.html"],
  ["WGL-58T392641D", "draft-58t392641d.html"],
  ["WGL-26G581734C", "draft-26g581734c.html"],
  ["WGL-73P615284B", "wgl73p615284b.html"],
  ["WGL-001", "wgl73p615284b.html"],
  ["WGL-49Y824938A", "wgl49y824938a.html"],
  ["WGL-26P583714C", "wgl26p583714c.html"],
  ["WGL-26S704829B", "wgl26s704829b.html"]
]);
const numberInput = $("#number");
$("#verify form").onsubmit = event => {
  event.preventDefault();
  result.replaceChildren();
  const page = reportPages.get(numberInput.value.trim().toUpperCase());
  if (!page) {
    result.textContent = "Report not found. Please check the report number.";
    return;
  }
  location.assign(page);
};
numberInput.oninput = () => result.replaceChildren();
if (location.hash === "#lab" && !$("#lab")) location.replace("lab.html");

const requestedPanel = new URLSearchParams(location.search).get('panel');
if (['about','verify','clarity'].includes(requestedPanel)) {
  const dialog = document.getElementById(requestedPanel);
  dialog.showModal();
  if (requestedPanel === 'verify') numberInput.focus();
  history.replaceState(null, '', location.pathname);
}
