"use strict";

const byId = id => document.getElementById(id);
const labIds = ["logic", "code", "robot"];
const storageKey = "ramal-site1101-stamps-v1";
let stamps = new Set();

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) stamps = new Set(saved.filter(id => labIds.includes(id)));
} catch { /* A private browser can keep progress for this visit. */ }

function updateProgress() {
  byId("progress").textContent = stamps.size === 3
    ? "3 of 3 completed · Semester complete!"
    : stamps.size + " of 3 completed";
  byId("restart").hidden = stamps.size === 0;
  for (const id of labIds) {
    const link = document.querySelector('.passport a[href="#lab-' + id + '"]');
    byId("note-" + id).hidden = !stamps.has(id);
    const label = {logic:"Circuit", code:"Code", robot:"Robot"}[id];
    link.textContent = label + (stamps.has(id) ? " ✓" : "");
  }
  try { localStorage.setItem(storageKey, JSON.stringify([...stamps])); } catch { /* Optional storage. */ }
}
function complete(id, message) {
  stamps.add(id);
  byId(id + "-feedback").textContent = message;
  updateProgress();
}
byId("restart").addEventListener("click", () => {
  stamps.clear();
  updateProgress();
  byId("a").checked = false;
  byId("b").checked = false;
  byId("gate").value = "AND";
  renderGate();
  clearProgram();
  resetRobot();
  for (const id of labIds) byId(id + "-feedback").textContent = "";
  byId("gate").focus();
});
updateProgress();

function renderGate() {
  const gate = byId("gate").value;
  const a = byId("a").checked;
  const b = byId("b").checked;
  const outputs = { AND: a && b, OR: a || b, XOR: a !== b, NOT: !a };
  const output = outputs[gate];
  byId("b").disabled = gate === "NOT";
  byId("b-label").hidden = gate === "NOT";
  byId("led").innerHTML = '<span class="signal' + (output ? " on" : "") + '"></span>LED ' + (output ? "ON · 1" : "OFF · 0");
  byId("logic-feedback").textContent = "";
}
for (const id of ["gate", "a", "b"]) byId(id).addEventListener("change", renderGate);
byId("check-gate").addEventListener("click", () => {
  if (byId("gate").value === "AND" && byId("a").checked && byId("b").checked) {
    complete("logic", "Circuit stamp earned. Both inputs are 1, so AND outputs 1.");
  } else if (byId("gate").value === "XOR" && byId("a").checked !== byId("b").checked) {
    complete("logic", "Circuit stamp earned. The inputs differ, so XOR outputs 1.");
  } else {
    byId("logic-feedback").textContent = "For AND, turn on both inputs. For XOR, turn on exactly one.";
  }
});
renderGate();

const moves = [];
const blocked = new Set([1, 7]);
let position = 6;
function drawGrid() {
  const grid = byId("grid");
  grid.replaceChildren();
  for (let cell = 0; cell < 9; cell++) {
    const square = document.createElement("span");
    const here = cell === position;
    square.classList.toggle("current", here);
    square.textContent = here ? "●" : blocked.has(cell) ? "×" : cell === 2 ? "◇" : "";
    grid.append(square);
  }
  grid.setAttribute("aria-label", "Cursor at row " + (Math.floor(position / 3) + 1)
    + ", column " + (position % 3 + 1) + ". Goal at row 1 column 3. Top and bottom centre blocked.");
  byId("sequence").textContent = moves.length ? moves.join(" → ") : "No steps yet.";
  byId("undo").disabled = byId("clear").disabled = moves.length === 0;
  byId("up").disabled = byId("right").disabled = moves.length >= 4;
}
function clearProgram() {
  moves.length = 0;
  position = 6;
  byId("code-feedback").textContent = "";
  drawGrid();
}
function editProgram(action) {
  action();
  position = 6;
  byId("code-feedback").textContent = "";
  drawGrid();
}
byId("up").onclick = () => editProgram(() => moves.push("Up"));
byId("right").onclick = () => editProgram(() => moves.push("Right"));
byId("undo").onclick = () => editProgram(() => moves.pop());
byId("clear").onclick = clearProgram;
byId("run-code").onclick = () => {
  position = 6;
  for (const [index, move] of moves.entries()) {
    const next = position + (move === "Up" ? -3 : 1);
    if (next < 0 || (move === "Right" && position % 3 === 2) || blocked.has(next)) {
      byId("code-feedback").textContent = "Stopped at step " + (index + 1) + ". That move hits a wall or leaves the grid.";
      drawGrid();
      return;
    }
    position = next;
  }
  drawGrid();
  if (position === 2) complete("code", "Code stamp earned. Your four commands reached the diamond.");
  else byId("code-feedback").textContent = "The cursor still needs a route to the diamond. Add or revise a step.";
};
drawGrid();

const samples = [[18,true],[72,false],[29,true],[63,false],[24,true],[78,false]];
let timer;
function placeRobot(fraction) {
  const route = byId("route");
  const point = route.getPointAtLength(route.getTotalLength() * fraction);
  byId("bot").setAttribute("cx", point.x);
  byId("bot").setAttribute("cy", point.y);
}
function resetRobot() {
  clearTimeout(timer);
  byId("cutoff").value = 15;
  byId("value").textContent = "15";
  byId("cutoff").disabled = byId("run-robot").disabled = false;
  placeRobot(0);
}
byId("cutoff").oninput = () => {
  byId("value").textContent = byId("cutoff").value;
  byId("robot-feedback").textContent = "";
  placeRobot(0);
};
byId("run-robot").onclick = () => {
  const threshold = Number(byId("cutoff").value);
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320;
  byId("cutoff").disabled = byId("run-robot").disabled = true;
  let index = 0;
  function advance() {
    const [reading, tape] = samples[index];
    placeRobot((index + 1) / samples.length);
    if ((reading < threshold) !== tape) {
      byId("robot-feedback").textContent = "Reading " + reading + " is " + (tape ? "dark tape" : "light floor")
        + ". Your threshold called it " + (tape ? "floor" : "tape") + ". Adjust and try again.";
    } else if (index === samples.length - 1) {
      complete("robot", "Robotics stamp earned. All six readings were classified correctly.");
    } else {
      byId("robot-feedback").textContent = "Sample " + (index + 1) + " · " + reading + " · " + (tape ? "tape" : "floor");
      index++;
      timer = setTimeout(advance, delay);
      return;
    }
    byId("cutoff").disabled = byId("run-robot").disabled = false;
  }
  placeRobot(0);
  advance();
};
