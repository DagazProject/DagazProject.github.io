(function() {

const RANK_MULTIPLIER = 100;
const UNBALANCED_HAND_PENALTY = 200;
const MANY_CARDS_PENALTY = 600;
const OUT_OF_PLAY = 30000;

const BONUSES = [0.0, 0.0, 0.5, 0.75, 1.25];

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "simple-fool-ai") {
     checkVersion(design, name, value);
  }
}

function getRanks(board, move, trump) {
  var r = 0;
  for (var i = 0; i < move.actions.length; i++) {
       var a = move.actions[i];
       if (a[0] === null) continue;
       if (a[1] === null) continue;
       var piece = board.getPiece(a[0][0]);
       if (piece === null) continue;
       var n = (piece.type / 4) | 0;
       if ((piece.type % 4) == trump) {
           n = n * TRUMP_COEFF;
       }
       r = r + n;
  }
  return r;
}

function getLowestRank(design, board) {
  let r = null;
  _.each(design.allPositions(), function (pos) {
      if (pos == 115) return;
      const piece = board.getPiece(pos);
      if (piece === null) return;
      const rankValue = (+piece.type / 4) | 0;
      if ((r === null) || (rankValue < r)) r = rankValue;
  });
  return r;
}

function relativeCardValue(design, board, v) {
  const rankValue = (v / 4) | 0;
  let lowestRank = getLowestRank(design, board);
  if (lowestRank === null) lowestRank = 0;
  const ranksInPlay = ((14 - lowestRank) % 13) + 1;
  const maxValue = (ranksInPlay / 2) | 0;
  return (rankValue == 1) ? maxValue : rankValue + maxValue - 14;
}

Dagaz.AI.eval = function(x, y, board, player) {
  const design = Dagaz.Model.design;
  const trump = Dagaz.Model.getTrump(board);
  let res = 0;
  const countsByRank = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const countsBySuit = [0, 0, 0, 0];
  let avgS = 0;
  let cardsInPlay = 0;
  let handSize = 0;
  _.each(design.allPositions(), function(pos) {  
      const piece = board.getPiece(pos);
      if (piece === null) return;
      if (piece.player != player) {
          cardsInPlay++;
          return;
      }
      handSize++;
      const r = (+piece.type / 4) | 0;
      const s = piece.type % 4;
      res += relativeCardValue(design, board, r) * RANK_MULTIPLIER;
      if (s == trump) {
          res += 13 * RANK_MULTIPLIER;
      } else {
          avgS++;
      }
      countsByRank[r]++;
      countsBySuit[s]++;
  });
  for (let i = 0; i < 13; i++) {
      res += Math.max(relativeCardValue(design, board, i), 1.0) * BONUSES[countsByRank[i]];
  }
  avgS = avgS / 3.0;
  for (let s = 0; s < 4; s++) {
      if (s != trump) {
          const dev = Math.abs((countsBySuit[s] - avgS) / avgS);
          res -= UNBALANCED_HAND_PENALTY * dev;
      }
  }
  const cardRatio = (cardsInPlay != 0) ? (handSize / cardsInPlay) : 10.0;
  res += (0.25 - cardRatio) * MANY_CARDS_PENALTY;
  return res;
}


Dagaz.AI.heuristic = function(ai, design, board, move) {
  var r = 1;
  return r;
}

})();
