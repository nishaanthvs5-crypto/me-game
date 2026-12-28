const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

function init() {
  if (!canvas || !ctx) {
    return;
  }

  ctx.fillStyle = "#162c42";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f4e8c1";
  ctx.font = "24px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Galleon Capstan", canvas.width / 2, canvas.height / 2);
}

window.addEventListener("DOMContentLoaded", init);
