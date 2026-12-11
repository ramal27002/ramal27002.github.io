"use strict";

// Constant wheel speeds, no wheel slip. Coordinates use the starting axle centre as the origin.
const axleWidth = 10;
const seconds = 4;
const left = document.getElementById("left-wheel");
const right = document.getElementById("right-wheel");
const steeringPresets = {straight: [8, 8], arc: [9, 5], pivot: [0, 8]};

function positionAt(speed, angularSpeed, time) {
  if (angularSpeed === 0) return [0, -speed * time];
  const angle = angularSpeed * time;
  const radius = speed / angularSpeed;
  return [radius * (1 - Math.cos(angle)), -radius * Math.sin(angle)];
}

function plotDrive() {
  const l = Number(left.value);
  const r = Number(right.value);
  const speed = (l + r) / 2;
  const turn = (l - r) / axleWidth;
  const angle = turn * seconds * 180 / Math.PI;
  const points = [];
  for (let step = 0; step <= 80; step++) {
    const [x, y] = positionAt(speed, turn, seconds * step / 80);
    points.push((step === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2));
  }
  const [x, y] = positionAt(speed, turn, seconds);
  document.getElementById("wheel-path").setAttribute("d", points.join(" "));
  document.getElementById("wheel-robot").setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + angle + ")");
  document.getElementById("left-speed").textContent = l + " cm/s";
  document.getElementById("right-speed").textContent = r + " cm/s";
  const direction = angle > 0 ? "right" : "left";
  let result = "The robot stays at the start.";
  if (speed > 0) {
    const distance = speed * seconds;
    result = angle === 0 ? "Straight ahead · " + distance + " cm travelled."
      : Math.round(Math.abs(angle)) + "° " + direction + " · axle centre travels " + distance + " cm.";
  }
  document.getElementById("drive-reading").textContent = result;
  document.getElementById("drive-description").textContent = "Predicted track. " + result;
  for (const button of document.querySelectorAll("[data-drive]")) {
    const speeds = steeringPresets[button.dataset.drive];
    button.setAttribute("aria-pressed", l === speeds[0] && r === speeds[1]);
  }
}
for (const control of [left, right]) control.addEventListener("input", plotDrive);
for (const button of document.querySelectorAll("[data-drive]")) {
  button.addEventListener("click", () => {
    [left.value, right.value] = steeringPresets[button.dataset.drive];
    plotDrive();
  });
}
plotDrive();
