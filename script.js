function encryptRailFence(text, rails) {
  if (rails <= 1 || rails >= text.length) return { cipher: text, grid: [] };

  const grid = Array.from({ length: rails }, () => Array(text.length).fill(""));
  let row = 0;
  let dirDown = false;

  for (let col = 0; col < text.length; col++) {
    grid[row][col] = text[col];
    if (row === 0 || row === rails - 1) dirDown = !dirDown;
    row += dirDown ? 1 : -1;
  }

  let cipher = "";
  for (let r = 0; r < rails; r++) {
    for (let c = 0; c < text.length; c++) {
      if (grid[r][c] !== "") cipher += grid[r][c];
    }
  }

  return { cipher, grid };
}

function decryptRailFence(cipher, rails) {
  if (rails <= 1 || rails >= cipher.length) return { plain: cipher, grid: [] };

  const grid = Array.from({ length: rails }, () => Array(cipher.length).fill(""));
  let row = 0;
  let dirDown = false;

  for (let col = 0; col < cipher.length; col++) {
    grid[row][col] = "*";
    if (row === 0 || row === rails - 1) dirDown = !dirDown;
    row += dirDown ? 1 : -1;
  }

  let idx = 0;
  for (let r = 0; r < rails; r++) {
    for (let c = 0; c < cipher.length; c++) {
      if (grid[r][c] === "*" && idx < cipher.length) {
        grid[r][c] = cipher[idx++];
      }
    }
  }

  let plain = "";
  row = 0;
  dirDown = false;
  for (let col = 0; col < cipher.length; col++) {
    plain += grid[row][col];
    if (row === 0 || row === rails - 1) dirDown = !dirDown;
    row += dirDown ? 1 : -1;
  }

  return { plain, grid };
}

function renderGrid(grid) {
  const container = document.getElementById("grid");
  container.innerHTML = "";

  if (!grid.length) {
    container.innerHTML = "<span class='muted'>Grid will appear here for valid inputs (2+ rails).</span>";
    return;
  }

  grid.forEach((rowArr) => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "rail-row";
    rowArr.forEach((val) => {
      const cell = document.createElement("div");
      cell.className = val ? "cell filled" : "cell empty";
      cell.textContent = val || "·";
      rowDiv.appendChild(cell);
    });
    container.appendChild(rowDiv);
  });
}

document.getElementById("encryptBtn").addEventListener("click", () => {
  const msg = document.getElementById("message").value.replace(/\s+/g, "").toUpperCase();
  const rails = parseInt(document.getElementById("rails").value, 10);
  if (!msg || isNaN(rails) || rails < 2) {
    alert("Please enter a message and at least 2 rails.");
    return;
  }
  const { cipher, grid } = encryptRailFence(msg, rails);
  document.getElementById("result").textContent = cipher;
  document.getElementById("bruteSection").style.display = "none";
  renderGrid(grid);
});

document.getElementById("decryptBtn").addEventListener("click", () => {
  const msg = document.getElementById("message").value.replace(/\s+/g, "").toUpperCase();
  const rails = parseInt(document.getElementById("rails").value, 10);
  if (!msg || isNaN(rails) || rails < 2) {
    alert("Please enter a message and at least 2 rails.");
    return;
  }
  const { plain, grid } = decryptRailFence(msg, rails);
  document.getElementById("result").textContent = plain;
  document.getElementById("bruteSection").style.display = "none";
  renderGrid(grid);
});

document.getElementById("bruteBtn").addEventListener("click", () => {
  const msg = document.getElementById("message").value.replace(/\s+/g, "").toUpperCase();
  if (!msg) {
    alert("Please enter a ciphertext message first.");
    return;
  }
  const list = document.getElementById("bruteList");
  list.innerHTML = "";
  const maxKey = Math.min(10, msg.length - 1);

  for (let k = 2; k <= maxKey; k++) {
    const { plain } = decryptRailFence(msg, k);
    const li = document.createElement("li");
    li.textContent = `Key = ${k}: ${plain}`;
    list.appendChild(li);
  }
  document.getElementById("bruteSection").style.display = "block";
});