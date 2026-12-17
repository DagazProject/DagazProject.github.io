(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cluj-goal") {
     checkVersion(design, name, value);
  }
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  var cnt = 0;
  _.each(design.allPositions(), function(pos) {
      var piece = board.getPiece(pos);
      if (piece === null) return;
      if ((piece.type % 2) == 0) return;
      cnt++;
  });
  if (cnt == 0) return 1;
  return checkGoals(design, board, player);
}

function isFull(design, board, pos) {
  for (var t = 1; pos !== null; t += 2) {
      if (t > 17) break;
      var piece = board.getPiece(pos);
      if (piece === null) return false;
      if (piece.type != t) return false;
      pos = design.navigate(1, pos, 2);
  }
  return true;
}

function closeCard(board, move, pos) {
  for (var i = 0; i < move.actions.length; i++) {
       if (move.actions[i][1][0] == pos) {
           move.actions[i][2] = [move.actions[i][2][0].promote(move.actions[i][2][0].type - 1)];
           return;
       }
  }
  var piece = board.getPiece(pos);
  if (piece !== null) {
      move.movePiece(pos, pos, piece.promote(piece.type - 1));
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if (move.mode == 1) return;
      var pos = move.actions[0][1][0];
      var p = design.navigate(1, pos, 1);
      while (p !== null) {
          pos = p;
          p = design.navigate(1, pos, 1);
      }
      var b = board.apply(move);
      if (!isFull(design, b, pos)) return;
      while (pos !== null) {
          closeCard(board, move, pos);
          pos = design.navigate(1, pos, 2);
      }
  });
  CheckInvariants(board);
}

})();
