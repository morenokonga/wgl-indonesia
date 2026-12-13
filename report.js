const report = {
  number: "WGL-73P615284B",
  photo: "wgl-001.png",
  fields: [
    ["Date", "17 September 2026"],
    ["Identification", "NATURAL PINK TOURMALINE"],
    ["Color", "Pink"],
    ["Weight", "6.35 ct"],
    ["Dimensions", "9.96 x 7.90 x 5.57 (mm)"],
    ["Shape & Cut", "Oval Mix Cut"],
    ["Hardness", "7.5 Mohs"],
    ["Comment", "No Treatment Detected"],
    ["Origin", "Mozambique"]
  ]
};
function renderReport(result) {
  const photo = new Image(148,148);
  photo.src = report.photo;
  photo.alt = "Natural pink tourmaline, " + report.number;
  const details = document.createElement("dl");
  for (const [label, value] of report.fields) {
    const term = document.createElement("dt");
    const data = document.createElement("dd");
    term.textContent = label;
    data.textContent = value;
    details.append(term, data);
  }
  result.append(photo, details);
}
