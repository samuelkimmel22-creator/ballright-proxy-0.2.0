
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  const apps = [
    ["YouTube", "▶️", "Videos & music", "https://www.youtube.com"],
    ["TikTok", "♪", "Short videos", "https://www.tiktok.com"],
    ["Roblox", "🎮", "Games & experiences", "https://www.roblox.com"],
    ["Spotify", "🎧", "Music & podcasts", "https://open.spotify.com"],
    ["Google", "🔎", "Search the web", "https://google.com"],
    ["Twitch", "🟣", "Live streams", "https://twitch.tv"],
    ["Discord", "💬", "Communities", "https://discord.com/app"],
    ["Reddit", "👽", "Discussions", "https://reddit.com"],
    ["Instagram", "📸", "Photos & reels", "https://instagram.com"],
    ["Netflix", "🎬", "Movies & shows", "https://netflix.com"],
    ["Pinterest", "📌", "Ideas", "https://pinterest.com"],
    ["Wikipedia", "📚", "Knowledge", "https://wikipedia.org"]
  ];

  const appHTML = (app) => `
    <a class="app" target="_blank" rel="noopener noreferrer" href="${app[3]}">
      <i>${app[1]}</i>
      <span>
        <b>${app[0]}</b>
        <small>${app[2]}</small>
      </span>
    </a>
  `;

  if ($("#quick")) {
    $("#quick").innerHTML = apps.slice(0, 8).map(appHTML).join("");
  }

  if ($("#all")) {
    $("#all").innerHTML = apps.map(appHTML).join("");
  }

  // Navigation buttons
  function showTab(id) {
    document.querySelectorAll(".view").forEach(view => {
      view.classList.toggle("active", view.id === id);
    });
  }

  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => showTab(button.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach(button => {
    button.addEventListener("click", () => showTab(button.dataset.jump));
  });

  // Logout
  const logout = $("#lock");

  if (logout) {
    logout.addEventListener("click", async () => {
      try {
        await fetch("/api/logout", { method: "POST" });
        location.href = "/login";
      } catch (error) {
        location.href = "/login";
      }
    });
  }

  // Search
  const searchForm = $("#sf");

  if (searchForm) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();

      const engine = $("#engine");
      const query = $("#q");

      if (!engine || !query || !query.value.trim()) return;

      window.open(
        engine.value + encodeURIComponent(query.value.trim()),
        "_blank",
        "noopener"
      );
    });
  }

  // Games
  const game = $("#game");

  function renderGame(type) {
    if (!game) return;

    if (type === "click") {
      game.innerHTML = `
        <h2>⭐ Star Clicker</h2>
        <p>Tap the star to score!</p>
        <div class="score" id="clickScore">0</div>
        <button id="tap">CLICK ⭐</button>
        <button id="reset">Reset</button>
      `;

      let score = 0;

      $("#tap").addEventListener("click", () => {
        score++;
        $("#clickScore").textContent = score;
      });

      $("#reset").addEventListener("click", () => {
        score = 0;
        $("#clickScore").textContent = 0;
      });
    }

    if (type === "guess") {
      let answer = Math.ceil(Math.random() * 30);

      game.innerHTML = `
        <h2>🎯 Number Guess</h2>
        <p>Guess a number from 1 to 30.</p>
        <input id="guessInput" type="number" min="1" max="30">
        <button id="checkGuess">Guess</button>
        <p id="guessMessage">Good luck!</p>
        <button id="newNumber">New number</button>
      `;

      $("#checkGuess").addEventListener("click", () => {
        const guess = Number($("#guessInput").value);
        const message = $("#guessMessage");

        if (!guess || guess < 1 || guess > 30) {
          message.textContent = "Enter a number from 1 to 30!";
        } else if (guess === answer) {
          message.textContent = "🎉 Correct! You won!";
        } else if (guess < answer) {
          message.textContent = "Too low!";
        } else {
          message.textContent = "Too high!";
        }
      });

      $("#newNumber").addEventListener("click", () => renderGame("guess"));
    }

    if (type === "memory") {
      const values = ["🍓", "🚀", "🐸", "🎧", "🍕", "🌈", "⚽", "🦄"];

      const deck = [...values, ...values].sort(() => Math.random() - 0.5);

      let first = null;
      let locked = false;
      let found = 0;

      game.innerHTML = `
        <h2>🧠 Memory Match</h2>
        <p>Match all 8 pairs.</p>
        <p id="matches">0 / 8 pairs</p>
        <div id="tiles" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:360px;margin:auto">
          ${deck.map((value, index) =>
            `<button data-index="${index}" style="height:60px">?</button>`
          ).join("")}
        </div>
        <button id="shuffle">Shuffle</button>
      `;

      $("#tiles").querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
          if (locked || button.disabled || button.textContent !== "?") return;

          const index = Number(button.dataset.index);
          button.textContent = deck[index];

          if (!first) {
            first = button;
            return;
          }

          if (first.textContent === button.textContent) {
            first.disabled = true;
            button.disabled = true;
            first = null;
            found++;
            $("#matches").textContent = found + " / 8 pairs";
            return;
          }

          locked = true;
          const previous = first;
          first = null;

          setTimeout(() => {
            previous.textContent = "?";
            button.textContent = "?";
            locked = false;
          }, 650);
        });
      });

      $("#shuffle").addEventListener("click", () => renderGame("memory"));
    }

    if (type === "ttt") {
      let squares = Array(9).fill("");
      let turn = "X";
      let over = false;

      const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];

      game.innerHTML = `
        <h2>⭕ Tic-Tac-Toe</h2>
        <p id="gameStatus">X goes first</p>
        <div id="board" style="display:grid;grid-template-columns:repeat(3,75px);gap:7px;justify-content:center">
          ${squares.map((_, index) =>
            `<button data-index="${index}" style="height:75px;font-size:25px"></button>`
          ).join("")}
        </div>
        <button id="newGame">New game</button>
      `;

      $("#board").querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
          const index = Number(button.dataset.index);

          if (over || squares[index]) return;

          squares[index] = turn;
          button.textContent = turn;

          if (wins.some(line => line.every(i => squares[i] === turn))) {
            $("#gameStatus").textContent = turn + " wins!";
            over = true;
          } else if (squares.every(Boolean)) {
            $("#gameStatus").textContent = "Draw!";
            over = true;
          } else {
            turn = turn === "X" ? "O" : "X";
            $("#gameStatus").textContent = turn + "'s turn";
          }
        });
      });

      $("#newGame").addEventListener("click", () => renderGame("ttt"));
    }
  }

  document.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
      renderGame(button.dataset.game);
    });
  });

  renderGame("click");
});

