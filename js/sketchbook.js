"use strict";

const count = 60;
const radius = 139;
const slider = document.getElementById("multiplier");
const threads = document.getElementById("threads");
const dots = document.getElementById("dots");
const presets = document.querySelectorAll("[data-factor]");
const colours = ["#91afff", "#68e2df", "#f3a1f5", "#b7a5ff"];
const ns = "http://www.w3.org/2000/svg";
const points = Array.from({length: count}, (_, i) => {
  const angle = 2 * Math.PI * i / count - Math.PI / 2;
  return {x: radius * Math.cos(angle), y: radius * Math.sin(angle)};
});

function svgElement(name, attributes) {
  const element = document.createElementNS(ns, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

const lines = points.map(({x, y}, i) => {
  dots.append(svgElement("circle", {cx: x, cy: y, r: i === 7 ? 3.5 : 1.7, fill: i === 7 ? "#fff" : "#a9cef8"}));
  const line = svgElement("line", {x1: x, y1: y, stroke: colours[i % colours.length], "stroke-width": 1.1, opacity: .79});
  threads.append(line);
  return line;
});

function draw() {
  const factor = Number(slider.value);
  lines.forEach((line, i) => {
    const point = points[(i * factor) % count];
    line.setAttribute("x2", point.x);
    line.setAttribute("y2", point.y);
  });
  const product = 7 * factor;
  document.getElementById("factor").textContent = "×" + factor;
  document.getElementById("example").textContent = "Follow dot 7: 7 × " + factor + " = " + product
    + ". " + (product >= count ? "Wrap around to dot " : "Connect to dot ") + product % count + ".";
  document.getElementById("plot-name").textContent = "Multiplication by " + factor + " on a circle with 60 points";
  for (const button of presets) button.setAttribute("aria-pressed", Number(button.dataset.factor) === factor);
}
slider.addEventListener("input", draw);
for (const button of presets) button.onclick = () => {
  slider.value = button.dataset.factor;
  draw();
};
draw();
