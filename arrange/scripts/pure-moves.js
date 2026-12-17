(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pure-moves") {
     checkVersion(design, name, value);
  }
}

function isValidDst(design, board, pos, piece) {
  var f = false;
  _.each([1, 2, 3, 4], function(dir) {
      if (f) return;
      var p = design.navigate(1, pos, dir);
      if (p == null) return;
      var x = board.getPiece(p);
      if (x === null) return;
      if (x.player != piece.player) return;
      if (Math.abs(x.type - piece.type) != 1) return;
      f = true;
  });
  return f;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(design.allPositions(), function(src) {
      if (src == 0) return;
      var piece = board.getPiece(src);
      _.each(design.allPositions(), function(dst) {
          if (dst == 0) return;
          if (src == dst) return;          
          var target = board.getPiece(dst);
          if (!isValidDst(design, board, dst, piece)) return;
          if (!isValidDst(design, board, src, target)) return;
          var m = Dagaz.Model.createMove(0, 0);
          m.movePiece(src, dst, piece);
          m.movePiece(dst, src, target);
          board.moves.push(m);
      });
  });
  CheckInvariants(board);
}

})();
