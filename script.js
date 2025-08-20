function getRandomColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return `#${hex.padStart(6, "0")}`;
}

function generatePalette() {
  const container = document.getElementById("paletteContainer");
  if (!container.hasChildNodes()) {
    // Create for first time
    for (let i = 0; i < 5; i++) {
      const colorBox = document.createElement("div");
      colorBox.className = "color-box";

      const colorDiv = document.createElement("div");
      colorDiv.className = "color";

      const infoDiv = document.createElement("div");
      infoDiv.className = "info";

      const hexSpan = document.createElement("span");
      hexSpan.className = "hex-code";

      const lockBtn = document.createElement("button");
      lockBtn.className = "lock-btn";
      lockBtn.textContent = "🔓";

      lockBtn.addEventListener("click", () => {
        lockBtn.classList.toggle("locked");
        lockBtn.textContent = lockBtn.classList.contains("locked") ? "🔒" : "🔓";
      });

      colorBox.appendChild(colorDiv);
      infoDiv.appendChild(hexSpan);
      infoDiv.appendChild(lockBtn);
      colorBox.appendChild(infoDiv);
      container.appendChild(colorBox);
    }
  }

  // Update colors (skip locked)
  document.querySelectorAll(".color-box").forEach((box) => {
    const lockBtn = box.querySelector(".lock-btn");
    if (!lockBtn.classList.contains("locked")) {
      const color = getRandomColor();
      box.querySelector(".color").style.backgroundColor = color;
      box.querySelector(".hex-code").textContent = color;

      // Copy on click
      box.onclick = () => {
        navigator.clipboard.writeText(color);
        alert(`Copied ${color} to clipboard!`);
      };
    }
  });
}

// Save palette
function savePalette() {
  const colors = Array.from(document.querySelectorAll(".hex-code")).map(
    (el) => el.textContent
  );
  const saved = JSON.parse(localStorage.getItem("palettes") || "[]");
  saved.push(colors);
  localStorage.setItem("palettes", JSON.stringify(saved));
  showSavedPalettes();
}

// Display saved palettes
function showSavedPalettes() {
  const container = document.getElementById("savedPalettes");
  container.innerHTML = "";
  const saved = JSON.parse(localStorage.getItem("palettes") || "[]");

  saved.forEach((palette) => {
    const div = document.createElement("div");
    div.className = "saved-palette";
    palette.forEach((color) => {
      const colorDiv = document.createElement("div");
      colorDiv.className = "saved-color";
      colorDiv.style.backgroundColor = color;
      div.appendChild(colorDiv);
    });
    container.appendChild(div);
  });
}

// On load
window.onload = () => {
  generatePalette();
  showSavedPalettes();
};
