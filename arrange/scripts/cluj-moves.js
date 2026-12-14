(function() {

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "cluj-moves") {
     checkVersion(design, name, value);
  }
}

Dagaz.View.showPiece = function(view, ctx, frame, pos, piece, model, x, y) {
  var v = model.getValue(0);
  if ((v !== null) && (v == 1)) {
      ctx.save();
      ctx.globalAlpha = 0.75;
  }
  ctx.drawImage(piece.h, x, y, piece.dx, piece.dy);
  if ((v !== null) && (v == 1)) {
      ctx.restore();
  }
}

function isValidSrc(design, board, pos) {
  var piece = board.getPiece(pos);
  if (piece === null) return false;
  var v = piece.getValue(0);
  if ((v !== null) && (v == 1)) return false;
  if ((piece.type % 2) == 0) return false;
  var t = +piece.type;
  p = design.navigate(1, pos, 2);
  while (p !== null) {
      var x = board.getPiece(p);
      if (x === null) break;
      var u = x.getValue(0);
      if ((u !== null) && (u == 1)) return false;
      if (+t + 2 != x.type) return false;
      t = (x.type / 2) | 0;
      p = design.navigate(1, p, 2);
  }
  return true;
}

function isValidDst(design, board, pos, type) {
  if (board.getPiece(pos) !== null) return false;
  var p = design.navigate(1, pos, 1);
  if (p === null) return true;
  var piece = board.getPiece(p);
  if (piece === null) return false;
  var v = piece.getValue(0);
  if ((v !== null) && (v == 1)) return false;
  if (+piece.type + 2 != type) return false;
  return true;
}

var CheckInvariants = Dagaz.Model.CheckInvariants;

Dagaz.Model.CheckInvariants = function(board) {
  var design = Dagaz.Model.design;
  _.each(design.allPositions(), function(src) {
      if (!isValidSrc(design, board, src)) return;
      var piece = board.getPiece(src);
      if (piece === null) return;
      _.each(design.allPositions(), function(dst) {
          var chk = design.navigate(1, src, 2);
          if ((chk !== null) && (chk == dst)) return;
          if (!isValidDst(design, board, dst, +piece.type)) return;
          var m = Dagaz.Model.createMove(0);
          var p = src; var q = dst;
          while (p !== null) {
              m.movePiece(p, q, piece);
              p = design.navigate(1, p, 2);
              q = design.navigate(1, q, 2);
              if (q === null) return;
              var x = board.getPiece(p);
              if (x === null) break;
          }
          board.moves.push(m);
      });
  });
  CheckInvariants(board);
}

})();
