(function() {

const PATH = [ 0,  1,  2,  3,  4,  5,  6,  7,  8, 
              17, 16, 15, 14, 13, 12, 11, 10,  9, 
              18, 19, 20, 21, 22, 23, 24, 25, 26, 
              35, 34, 33, 32, 31, 30, 29, 28, 27];

var checkVersion = Dagaz.Model.checkVersion;

Dagaz.Model.checkVersion = function(design, name, value) {
  if (name != "pure-goal") {
     checkVersion(design, name, value);
  }
}

function isCompleted(board) {
  var piece = board.getPiece(0);
  if (piece === null) return false;
  for (var i = 1; i < PATH.length; i++) {
       var x = board.getPiece(PATH[i]);
       if (x === null) return false;
       if (x.player != piece.player) {
           if (x.type != 0) return false;
       } else {
           if (x.type - 1 != piece.type) return false;
       }
       piece = x;
  }
  return true;
}

var checkGoals = Dagaz.Model.checkGoals;

Dagaz.Model.checkGoals = function(design, board, player) {
  if (isCompleted(board)) return 1;
  return checkGoals(design, board, player);
}

})();
