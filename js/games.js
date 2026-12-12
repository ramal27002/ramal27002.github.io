"use strict";

function drawLamps(output, value) {
  const bits = value.toString(2).padStart(4, "0");
  output.setAttribute("aria-label", bits.split("").join(" "));
  output.replaceChildren();
  for (const bit of bits) {
    const lamp = document.createElement("span");
    lamp.className = bit === "1" ? "lamp on" : "lamp";
    lamp.textContent = bit;
    output.append(lamp);
  }
}

function drawDial(svg, current, target) {
  for (const item of svg.querySelectorAll("g")) item.remove();
  const ns = svg.namespaceURI;
  for (let n = 0; n < 12; n++) {
    const angle = n * Math.PI / 6;
    const group = document.createElementNS(ns, "g");
    group.setAttribute("transform", "translate(" + (100 + 78 * Math.sin(angle)) + " " + (100 - 78 * Math.cos(angle)) + ")");
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("r", 13);
    circle.setAttribute("fill", n === current ? "#9cead9" : "#263456");
    circle.setAttribute("stroke", n === target ? "#e7bcff" : "#647699");
    circle.setAttribute("stroke-width", n === target ? 3 : 1);
    const label = document.createElementNS(ns, "text");
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("y", 4.5);
    label.setAttribute("fill", n === current ? "#101c32" : "#f0f3ff");
    label.setAttribute("font-size", 13);
    label.textContent = n;
    group.append(circle, label);
    svg.append(group);
  }
  svg.setAttribute("aria-label", "Position " + current + " on a twelve-position dial. Goal " + target + ".");
}

function mountGame(section, levels, move, paint) {
  if (!section) return;
  const find = selector => section.querySelector(selector);
  const controls = [...section.querySelectorAll("[data-play]")];
  let index = 0;
  let history = [levels[0].start];
  function render() {
    const level = levels[index];
    const current = history[history.length - 1];
    const used = history.length - 1;
    const solved = current === level.goal;
    const exhausted = used === level.limit;
    find("[data-round]").textContent = "Level " + (index + 1) + " / " + levels.length;
    find("[data-moves]").textContent = "Moves " + used + " / " + level.limit;
    paint(section, current, level.goal, history);
    for (const button of controls) button.disabled = solved || exhausted;
    find("[data-undo]").disabled = !used;
    find("[data-reset]").disabled = !used;
    find("[data-next]").hidden = !solved;
    find("[data-next]").textContent = index === levels.length - 1 ? "Play again" : "Next level";
    let message = "Choose your next move.";
    if (solved) message = index === levels.length - 1 ? "All levels solved. Play again for another run." : "Target matched! Your next level is ready.";
    else if (exhausted) message = "Out of moves. Undo one to try a different route.";
    find("[data-message]").textContent = message;
  }
  for (const button of controls) button.onclick = () => {
    history.push(move(history[history.length - 1], Number(button.dataset.play)));
    render();
  };
  find("[data-undo]").onclick = () => {history.pop();render();};
  find("[data-reset]").onclick = () => {history = [levels[index].start];render();};
  find("[data-next]").onclick = () => {
    index = (index + 1) % levels.length;
    history = [levels[index].start];
    render();
    controls[0].focus();
  };
  render();
}

mountGame(document.getElementById("switchboard"), [
  {start: 0, goal: 12, limit: 1},
  {start: 0, goal: 10, limit: 2},
  {start: 9, goal: 12, limit: 2},
  {start: 5, goal: 12, limit: 3}
], (state, key) => state ^ [12, 6, 3][key], (section, current, target) => {
  drawLamps(section.querySelector("[data-target]"), target);
  drawLamps(section.querySelector("[data-current]"), current);
});

mountGame(document.getElementById("orbit"), [
  {start: 1, goal: 7, limit: 2},
  {start: 3, goal: 9, limit: 3},
  {start: 8, goal: 5, limit: 4},
  {start: 0, goal: 11, limit: 5}
], (state, key) => (key === 0 ? state + 5 : state * 2) % 12, (section, current, target, history) => {
  section.querySelector("[data-target]").textContent = target;
  section.querySelector("[data-current]").textContent = current;
  section.querySelector("[data-trail]").textContent = history.join(" → ");
  drawDial(section.querySelector("svg"), current, target);
});
