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
const numberInput = $("#number");
$("#verify form").onsubmit = event => {
  event.preventDefault();
  result.replaceChildren();
  if (numberInput.value.trim().toUpperCase() !== report.number) {
    result.textContent = "No matching demo record. Try WGL-001.";
    return;
  }
  renderReport(result);
  const link = document.createElement("a");
  link.href = "qr.html";
  link.textContent = "QR code";
  photoLink(result,link);
  result.scrollIntoView({block:"nearest"});
};
numberInput.oninput = () => result.replaceChildren();
if (location.hash === "#lab" && !$("#lab")) location.replace("lab.html");

function photoLink(container, link) {
  const group = document.createElement("div");
  group.className="photo-links";
  container.prepend(group);
  group.append(container.querySelector("img"),link);
}
