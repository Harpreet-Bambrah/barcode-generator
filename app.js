"use strict";

const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%*";
const patterns = [
  0x034, 0x121, 0x061, 0x160, 0x031, 0x130, 0x070, 0x025, 0x124, 0x064,
  0x109, 0x049, 0x148, 0x019, 0x118, 0x058, 0x00d, 0x10c, 0x04c, 0x01c,
  0x103, 0x043, 0x142, 0x013, 0x112, 0x052, 0x007, 0x106, 0x046, 0x016,
  0x181, 0x0c1, 0x1c0, 0x091, 0x190, 0x0d0, 0x085, 0x184, 0x0c4, 0x0a8,
  0x0a2, 0x08a, 0x02a, 0x094,
];
const input = document.querySelector("#label");
const height = document.querySelector("#height");
const canvas = document.querySelector("#barcode");
const context = canvas.getContext("2d");
const status = document.querySelector("#status");
const save = document.querySelector("#save");
const narrow = 3;
const quiet = 12 * narrow;

function render() {
  const raw = input.value;
  const valid = /^[A-Za-z0-9 .$\/+%\-]{1,32}$/.test(raw) && raw.trim() !== "";
  canvas.hidden = !valid;
  save.disabled = !valid;
  status.textContent = valid ? "" : "Enter a supported label with at least one non-space character.";
  if (!valid) return;

  const value = raw.toUpperCase();
  const symbols = "*" + value + "*";
  const barHeight = Number(height.value);
  // Each symbol has six narrow and three wide elements plus an inter-symbol gap.
  canvas.width = 2 * quiet + (16 * symbols.length - 1) * narrow;
  canvas.height = barHeight + 48;
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "black";
  let x = quiet;
  for (const symbol of symbols) {
    const pattern = patterns[alphabet.indexOf(symbol)];
    for (let i = 0; i < 9; i++) {
      const width = (pattern & (1 << (8 - i))) ? narrow * 3 : narrow;
      if (i % 2 === 0) context.fillRect(x, 12, width, barHeight);
      x += width;
    }
    x += narrow;
  }
  context.font = "16px monospace";
  context.textAlign = "center";
  context.fillText(value, canvas.width / 2, barHeight + 34);
  canvas.setAttribute("aria-label", "Code 39 barcode for " + value);
}

input.addEventListener("input", render);
height.addEventListener("change", render);
save.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "code39-barcode.png";
  link.click();
});
render();
