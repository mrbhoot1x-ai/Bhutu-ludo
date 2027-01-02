
/* BHUTU LUDO - CLASSIC RULE ENGINE */

(function (root) {
  "use strict";

  const HOME = -1;
  const FINISH = 57;
  const TRACK = 52;

  const START = [0, 13, 26, 39];

  const SAFE = new Set([
    0, 8, 13, 21, 26, 34, 39, 47
  ]);

  class BhutuLudoRules {

    constructor(players) {
      if (!Array.isArray(players) ||
          players.length < 2 ||
          players.length > 4) {
        throw new Error("2 to 4 players required");
      }

      this.players = players.map((p, i) => ({
        id: String(p.id ?? i),
        name: p.name || `Player ${i + 1}`,
        color: p.color || ["green","yellow","red","blue"][i],
        tokens: [HOME, HOME, HOME, HOME],
        sixCount: 0
      }));

      this.turn = 0;
      this.dice = null;
      this.rolled = false;
      this.legalTokens = [];
      this.winner = null;
      this.lastMove = null;
    }

    getState() {
      return JSON.parse(JSON.stringify({
        players: this.players,
        turn: this.turn,
        currentPlayer: this.players[this.turn],
        dice: this.dice,
        rolled: this.rolled,
        legalTokens: this.legalTokens,
        winner: this.winner,
        lastMove: this.lastMove
      }));
    }

    playerIndex(id) {
      return this.players.findIndex(
        p => p.id === String(id)
      );
    }

    globalPosition(playerIndex, progress) {
      return (START[playerIndex] + progress) % TRACK;
    }

    isSafe(playerIndex, progress) {
      if (progress < 0 || progress >= TRACK) return false;
      return SAFE.has(this.globalPosition(playerIndex, progress));
    }

    canMove(playerIndex, tokenIndex, dice) {
      const pos = this.players[playerIndex].tokens[tokenIndex];

      if (pos === FINISH) return false;

      if (pos === HOME) return dice === 6;

      return pos + dice <= FINISH;
    }

    getLegalTokens(playerId) {
      const i = this.playerIndex(playerId);

      if (i < 0 || i !== this.turn ||
          !this.rolled || this.winner) return [];

      return this.players[i].tokens
        .map((_, index) => index)
        .filter(index => this.canMove(i, index, this.dice));
    }

    roll(playerId, diceValue) {
      const i = this.playerIndex(playerId);

      if (i < 0 || i !== this.turn ||
          this.rolled || this.winner) {
        return {
          ok: false,
          reason: "not-your-turn",
          state: this.getState()
        };
      }

      if (!Number.isInteger(diceValue) ||
          diceValue < 1 || diceValue > 6) {
        return {
          ok: false,
          reason: "invalid-dice",
          state: this.getState()
        };
      }

      const player = this.players[i];

      // Three consecutive sixes cancel the turn.
      if (diceValue === 6 && player.sixCount === 2) {
        player.sixCount = 0;
        this.nextTurn();

        return {
          ok: true,
          reason: "three-sixes",
          extraTurn: false,
          legalTokens: [],
          state: this.getState()
        };
      }

      player.sixCount =
        diceValue === 6 ? player.sixCount + 1 : 0;

      this.dice = diceValue;
      this.rolled = true;
      this.legalTokens = this.getLegalTokens(playerId);

      if (this.legalTokens.length === 0) {
        const extraTurn = diceValue === 6;

        if (extraTurn) {
          this.rolled = false;
          this.dice = null;
        } else {
          this.nextTurn();
        }

        return {
          ok: true,
          reason: "no-legal-move",
          extraTurn,
          legalTokens: [],
          state: this.getState()
        };
      }

      return {
        ok: true,
        reason: "choose-token",
        legalTokens: [...this.legalTokens],
        state: this.getState()
      };
    }

    move(playerId, tokenIndex) {
      const i = this.playerIndex(playerId);

      if (i < 0 || i !== this.turn ||
          !this.rolled || this.winner) {
        return {
          ok: false,
          reason: "not-your-move",
          state: this.getState()
        };
      }

      if (!this.legalTokens.includes(tokenIndex)) {
        return {
          ok: false,
          reason: "illegal-token",
          state: this.getState()
        };
      }

      const player = this.players[i];
      const oldPosition = player.tokens[tokenIndex];

      const newPosition =
        oldPosition === HOME ? 0 : oldPosition + this.dice;

      player.tokens[tokenIndex] = newPosition;

      // Capture opponent tokens except on safe squares.
      const captured = [];

      if (newPosition < TRACK &&
          !this.isSafe(i, newPosition)) {

        const landing = this.globalPosition(i, newPosition);

        this.players.forEach((opponent, oi) => {
          if (oi === i) return;

          opponent.tokens.forEach((pos, ti) => {
            if (pos >= 0 && pos < TRACK &&
                this.globalPosition(oi, pos) === landing) {

              opponent.tokens[ti] = HOME;

              captured.push({
                playerId: opponent.id,
                tokenIndex: ti
              });
            }
          });
        });
      }

      const finished = newPosition === FINISH;

      if (player.tokens.every(p => p === FINISH)) {
        this.winner = player.id;
      }

      const extraTurn =
        !this.winner &&
        (this.dice === 6 || captured.length > 0 || finished);

      this.lastMove = {
        playerId: player.id,
        tokenIndex,
        from: oldPosition,
        to: newPosition,
        captured
      };

      this.dice = null;
      this.rolled = false;
      this.legalTokens = [];

      if (!extraTurn && !this.winner) {
        this.nextTurn();
      }

      return {
        ok: true,
        captured,
        finished,
        extraTurn,
        winner: this.winner,
        state: this.getState()
      };
    }

    nextTurn() {
      this.dice = null;
      this.rolled = false;
      this.legalTokens = [];

      this.turn = (this.turn + 1) % this.players.length;
    }
  }

  root.BhutuLudoRules = BhutuLudoRules;

})(window);
