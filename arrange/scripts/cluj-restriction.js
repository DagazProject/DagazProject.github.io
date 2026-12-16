(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cluj-restriction") {
     checkVersion(design, name, value);
  }
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(board.moves, function(move) {
      if (move.mode != 0) return;
      var pos = move.actions[0][1][0];
      if (design.navigate(1, pos, 1) !== null) return;
      pos = move.actions[0][0][0];
      var x = board.getPiece(pos);
      if (x === null) return;
      pos = design.navigate(1, pos, 1);
      if (pos === null) return;
      var y = board.getPiece(pos);
      if (y === null) return;
      if (x.type - 2 == y.type) {
          move.failed = true;
          return;
      }
  });
  CheckInvariants(board);
}

})();
