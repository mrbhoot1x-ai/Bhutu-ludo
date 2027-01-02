/* BHUTU LUDO - COMPUTER MATCH / FINDING PLAYERS */
(function () {
  const asset = "ludo-assets/match/";
  let matchScreen = null;
  let timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function addStyles() {
    if (document.getElementById("bhutuMatchStyles")) return;
    const style = document.createElement("style");
    style.id = "bhutuMatchStyles";
    style.textContent = `
      #bhutuMatch {
        position:fixed; inset:0; z-index:1000; overflow:auto;
        display:flex; align-items:center; justify-content:center;
        padding:18px 14px; color:#fff; font-family:Arial,Helvetica,sans-serif;
        background:linear-gradient(145deg,#123b72,#176db0 55%,#0c2d59);
      }
      #bhutuMatch * { box-sizing:border-box; }
      #bhutuMatch .bm-shell {
        width:min(100%,440px); min-height:min(690px,94dvh);
        display:flex; flex-direction:column; align-items:center;
        justify-content:space-between; gap:14px; position:relative;
        padding:12px 4px 8px;
      }
      #bhutuMatch .bm-top {
        width:100%; display:flex; align-items:center; justify-content:space-between;
      }
      #bhutuMatch .bm-back {
        border:1px solid #b9e0ff; border-radius:12px; padding:9px 13px;
        background:linear-gradient(#5eb7f3,#1766b4); color:#fff;
        font-weight:900; box-shadow:0 3px 0 #083768;
      }
      #bhutuMatch .bm-title {
        font-size:clamp(18px,5vw,24px); font-weight:1000; letter-spacing:1px;
        color:#fff4c8; text-shadow:0 3px 0 #70400b,0 5px 8px #001b3b;
      }
      #bhutuMatch .bm-count {
        border-radius:20px; padding:7px 10px; background:#ffffff24;
        border:1px solid #ffffff65; font-size:11px; font-weight:900;
      }
      #bhutuMatch .bm-heading { text-align:center; margin-top:3px; }
      #bhutuMatch .bm-heading h2 {
        margin:0 0 7px; font-size:clamp(21px,6vw,28px); font-weight:1000;
        text-shadow:0 2px 5px #05244a;
      }
      #bhutuMatch .bm-heading p { margin:0; color:#d8edff; font-size:13px; }
      #bhutuMatch .bm-stage {
        width:100%; border-radius:24px; padding:18px 13px 20px;
        background:
          linear-gradient(#123d72c9,#123d72d9),
          url('${asset}general_blue_grid_bg.webp') center/cover;
        border:2px solid #8dcfff; box-shadow:0 8px 22px #061d3c88;
        position:relative; overflow:hidden;
      }
      #bhutuMatch .bm-flag {
        display:block; width:min(48%,190px); max-height:54px; object-fit:contain;
        margin:0 auto 12px;
      }
      #bhutuMatch .bm-slots {
        display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px;
      }
      #bhutuMatch .bm-slot {
        min-height:150px; border-radius:18px; padding:12px 7px 10px;
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        background:linear-gradient(155deg,#ffffff25,#ffffff0b);
        border:1.5px solid #ffffff65; position:relative; text-align:center;
      }
      #bhutuMatch .bm-slot.found {
        background:linear-gradient(155deg,#ffffff3d,#ffffff17);
        border-color:#ffe18a; box-shadow:inset 0 0 18px #ffe18a22;
      }
      #bhutuMatch .bm-avatar-wrap {
        width:76px; height:76px; position:relative; display:grid; place-items:center;
        margin-bottom:8px;
      }
      #bhutuMatch .bm-avatar {
        width:58px; height:58px; border-radius:50%; object-fit:cover;
        background:#d9eaff; border:3px solid #fff; box-shadow:0 3px 8px #001b3b88;
      }
      #bhutuMatch .bm-frame {
        position:absolute; inset:0; width:100%; height:100%; object-fit:contain;
        pointer-events:none;
      }
      #bhutuMatch .bm-question {
        width:58px; height:58px; display:grid; place-items:center;
        border-radius:50%; background:#ffffff1b; border:2px dashed #d9edff;
        color:#fff; font-size:30px; font-weight:900;
      }
      #bhutuMatch .bm-slot-name { font-size:14px; font-weight:1000; }
      #bhutuMatch .bm-slot-state { font-size:11px; color:#cfeaff; margin-top:5px; }
      #bhutuMatch .bm-searching .bm-question { animation:bmPulse 1s infinite ease-in-out; }
      #bhutuMatch .bm-vs {
        display:block; width:66px; height:54px; object-fit:contain;
        margin:12px auto; filter:drop-shadow(0 3px 5px #001a38);
      }
      #bhutuMatch .bm-center {
        display:block; width:52px; height:52px; object-fit:contain;
        margin:0 auto 8px;
      }
      #bhutuMatch .bm-status {
        min-height:42px; text-align:center; font-size:13px; font-weight:900;
        color:#fff4c8; text-shadow:0 2px 4px #00254b; padding:4px;
      }
      #bhutuMatch .bm-dots:after { content:""; animation:bmDots 1.2s steps(4,end) infinite; }
      #bhutuMatch .bm-play {
        display:none; width:min(100%,280px); height:54px; border:0;
        border-radius:16px; color:#fff; font-size:19px; font-weight:1000;
        letter-spacing:1px; background:linear-gradient(#ffd66a,#f18a08);
        text-shadow:0 2px 2px #9c4c00; box-shadow:0 5px 0 #9b4b00,0 8px 16px #001b3b77;
      }
      #bhutuMatch .bm-play:active { transform:translateY(2px); box-shadow:0 3px 0 #9b4b00; }
      #bhutuMatch .bm-foot { color:#c7e4ff; font-size:10px; text-align:center; }
      #bhutuMatch .bm-countdown {
        position:absolute; inset:0; z-index:5; display:none; place-items:center;
        background:#06264bdc; font-size:clamp(90px,30vw,150px); font-weight:1000;
        color:#ffe28a; text-shadow:0 5px 0 #9a4b00,0 10px 25px #000;
      }
      @keyframes bmPulse { 50% { transform:scale(1.12); opacity:.55; } }
      @keyframes bmDots { 0%{content:""} 25%{content:"."} 50%{content:".."} 75%,100%{content:"..."} }
      @media(max-width:360px) {
        #bhutuMatch .bm-slot { min-height:132px; }
        #bhutuMatch .bm-avatar-wrap { width:66px;height:66px; }
        #bhutuMatch .bm-avatar { width:51px;height:51px; }
        #bhutuMatch .bm-question { width:51px;height:51px; }
        #bhutuMatch .bm-stage { padding:13px 9px 16px; }
      }
    `;
    document.head.appendChild(style);
  }

  function makeSlot(index, player, color) {
    const slot = document.createElement("div");
    slot.className = "bm-slot " + (player ? "found" : "bm-searching");
    slot.innerHTML = `
      <div class="bm-avatar-wrap">
        ${player
          ? `<img class="bm-avatar" src="${asset}ic_profile_default_avatar.png" alt="">`
          : `<div class="bm-question">?</div>`}
        ${player ? `<img class="bm-frame" src="${asset}ic_default_avatar_frame.png" alt="">` : ""}
      </div>
      <div class="bm-slot-name"></div>
      <div class="bm-slot-state"></div>
    `;
    slot.querySelector(".bm-slot-name").textContent = player ? player.name : "Finding player";
    slot.querySelector(".bm-slot-state").textContent = player ? (index === 0 ? "YOU" : "COMPUTER") : "Searching...";
    if (player) slot.style.borderColor = color;
    return slot;
  }

  function startComputerMatch(playerCount) {
    const count = Math.max(2, Math.min(4, Number(playerCount) || 3));
    clearTimers();
    if (matchScreen) matchScreen.remove();
    addStyles();

    const names = ["You", "Computer 1", "Computer 2", "Computer 3"];
    const palette = ["#ff6b6b", "#62d98a", "#ffd45c", "#66b9ff"];
    const found = [{ name: names[0] }];
    const screen = document.createElement("section");
    screen.id = "bhutuMatch";
    screen.innerHTML = `
      <div class="bm-shell">
        <div class="bm-top">
          <button class="bm-back" type="button">← BACK</button>
          <div class="bm-title">BHUTU LUDO</div>
          <div class="bm-count">${count} PLAYERS</div>
        </div>
        <div class="bm-heading">
          <h2>FINDING PLAYERS</h2>
          <p>Getting your game ready...</p>
        </div>
        <div class="bm-stage">
          <img class="bm-flag" src="${asset}ic_game_match_top_flag.png" alt="">
          <img class="bm-center" src="${asset}ic_game_match_center.png" alt="">
          <div class="bm-slots"></div>
          <img class="bm-vs" src="${asset}ic_game_match_vs.png" alt="">
          <div class="bm-status">Finding opponents<span class="bm-dots"></span></div>
          <div class="bm-countdown"></div>
        </div>
        <button class="bm-play" type="button">PLAY</button>
        <div class="bm-foot">All players are being prepared for your match</div>
      </div>
    `;
    document.body.appendChild(screen);
    matchScreen = screen;

    const slots = screen.querySelector(".bm-slots");
    const status = screen.querySelector(".bm-status");
    const play = screen.querySelector(".bm-play");
    const countdown = screen.querySelector(".bm-countdown");

    function renderSlots() {
      slots.innerHTML = "";
      for (let i = 0; i < count; i++) {
        slots.appendChild(makeSlot(i, found[i] || null, palette[i]));
      }
      if (count === 2) {
        slots.style.gridTemplateColumns = "repeat(2,minmax(0,1fr))";
      }
    }
    renderSlots();

    screen.querySelector(".bm-back").addEventListener("click", () => {
      clearTimers();
      screen.remove();
      matchScreen = null;
      const home = document.getElementById("homePage");
      if (home) home.style.display = "block";
    });

    for (let i = 1; i < count; i++) {
      timers.push(setTimeout(() => {
        found.push({ name: names[i] });
        renderSlots();
        status.textContent = i === count - 1
          ? "All players found!"
          : "Player found! Finding next opponent...";
        if (i === count - 1) {
          play.style.display = "block";
          play.animate(
            [{ transform: "scale(.92)", opacity: .5 }, { transform: "scale(1)", opacity: 1 }],
            { duration: 350, easing: "ease-out" }
          );
        }
      }, 1300 + (i - 1) * 1250));
    }

    play.addEventListener("click", () => {
      if (found.length !== count) return;
      play.disabled = true;
      play.style.display = "none";
      countdown.style.display = "grid";
      let number = 3;
      countdown.textContent = number;
      const tick = () => {
        number--;
        if (number > 0) {
          countdown.textContent = number;
          timers.push(setTimeout(tick, 1000));
          return;
        }
        countdown.textContent = "GO!";
        timers.push(setTimeout(() => {
          clearTimers();
          screen.remove();
          matchScreen = null;
          const seats = [1, 2, 3, 4];
          const boardPlayers = found.map((p, i) => ({
            player_name: p.name,
            seat: seats[i]
          }));
          if (typeof window.showLudoBoard === "function") {
            window.showLudoBoard(boardPlayers, count);
          } else {
            alert("Game board could not be opened. Please refresh and try again.");
            const home = document.getElementById("homePage");
            if (home) home.style.display = "block";
          }
        }, 500));
      };
      timers.push(setTimeout(tick, 1000));
    });
  }

  window.startComputerMatch = startComputerMatch;
})();
