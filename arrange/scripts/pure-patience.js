Dagaz.Controller.persistense = "none";
Dagaz.Controller.UNDO_ONCE   = true;
Dagaz.Model.NO_SOUND         = true;

Dagaz.View.MARK_R = 20;

ZRF = {
    JUMP:          0,
    IF:            1,
    FORK:          2,
    FUNCTION:      3,
    IN_ZONE:       4,
    FLAG:          5,
    SET_FLAG:      6,
    POS_FLAG:      7,
    SET_POS_FLAG:  8,
    ATTR:          9,
    SET_ATTR:      10,
    PROMOTE:       11,
    MODE:          12,
    ON_BOARD_DIR:  13,
    ON_BOARD_POS:  14,
    PARAM:         15,
    LITERAL:       16,
    VERIFY:        20
};

if (!_.isUndefined(Dagaz.Controller.addSound)) {
    Dagaz.Controller.addSound(0, "../sounds/card.ogg", true);
    Dagaz.Controller.addSound(2,  "../sounds/win.wav", true);
    Dagaz.Controller.addSound(3,  "../sounds/loss.wav", true);
}

Dagaz.Model.BuildDesign = function(design) {
    design.checkVersion("z2j", "2");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("show-blink", "false");
    design.checkVersion("shared-pieces", "true");

    design.addDirection("next"); // 0
    design.addDirection("s");    // 1
    design.addDirection("e");    // 2
    design.addDirection("w");    // 3
    design.addDirection("n");    // 4

    design.addPlayer("Diamonds", [0, 1, 2, 3, 4]);
    design.addPlayer("Clubs", [0, 1, 2, 3, 4]);
    design.addPlayer("Hearts", [0, 1, 2, 3, 4]);
    design.addPlayer("Spades", [0, 1, 2, 3, 4]);
    design.addPlayer("You", [0, 1, 2, 3, 4]);
    design.addTurn(5);

    design.addPosition("a4", [1, 9, 1, 0, 0]);   // 0
    design.addPosition("b4", [1, 9, 1, -1, 0]);
    design.addPosition("c4", [1, 9, 1, -1, 0]);
    design.addPosition("d4", [1, 9, 1, -1, 0]);
    design.addPosition("e4", [1, 9, 1, -1, 0]);
    design.addPosition("f4", [1, 9, 1, -1, 0]);
    design.addPosition("g4", [1, 9, 1, -1, 0]);
    design.addPosition("h4", [1, 9, 1, -1, 0]);
    design.addPosition("i4", [1, 9, 0, -1, 0]);  // 8

    design.addPosition("a3", [1, 9, 1, 0, -9]);  // 9
    design.addPosition("b3", [1, 9, 1, -1, -9]);
    design.addPosition("c3", [1, 9, 1, -1, -9]);
    design.addPosition("d3", [1, 9, 1, -1, -9]);
    design.addPosition("e3", [1, 9, 1, -1, -9]);
    design.addPosition("f3", [1, 9, 1, -1, -9]);
    design.addPosition("g3", [1, 9, 1, -1, -9]);
    design.addPosition("h3", [1, 9, 1, -1, -9]);
    design.addPosition("i3", [1, 9, 0, -1, -9]); // 17

    design.addPosition("a2", [1, 9, 1, 0, -9]);  // 18
    design.addPosition("b2", [1, 9, 1, -1, -9]);
    design.addPosition("c2", [1, 9, 1, -1, -9]);
    design.addPosition("d2", [1, 9, 1, -1, -9]);
    design.addPosition("e2", [1, 9, 1, -1, -9]);
    design.addPosition("f2", [1, 9, 1, -1, -9]);
    design.addPosition("g2", [1, 9, 1, -1, -9]);
    design.addPosition("h2", [1, 9, 1, -1, -9]);
    design.addPosition("i2", [1, 9, 0, -1, -9]); // 26

    design.addPosition("a1", [1, 0, 1, 0, -9]);  // 27
    design.addPosition("b1", [1, 0, 1, -1, -9]);
    design.addPosition("c1", [1, 0, 1, -1, -9]);
    design.addPosition("d1", [1, 0, 1, -1, -9]);
    design.addPosition("e1", [1, 0, 1, -1, -9]);
    design.addPosition("f1", [1, 0, 1, -1, -9]);
    design.addPosition("g1", [1, 0, 1, -1, -9]);
    design.addPosition("h1", [1, 0, 1, -1, -9]);
    design.addPosition("i1", [0, 0, 0, -1, -9]); // 35

    design.addPiece("O1", 0);
    design.addPiece("O13", 1);
    design.addPiece("O12", 2);
    design.addPiece("O11", 3);
    design.addPiece("O10", 4);
    design.addPiece("O9", 5);
    design.addPiece("O8", 6);
    design.addPiece("O7", 7);
    design.addPiece("O6", 8);
}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("DiamondsO1", "Diamonds O1");
    view.defPiece("ClubsO1", "Clubs O1");
    view.defPiece("HeartsO1", "Hearts O1");
    view.defPiece("SpadesO1", "Spades O1");
    view.defPiece("DiamondsO13", "Diamonds O13");
    view.defPiece("ClubsO13", "Clubs O13");
    view.defPiece("HeartsO13", "Hearts O13");
    view.defPiece("SpadesO13", "Spades O13");
    view.defPiece("DiamondsO12", "Diamonds O12");
    view.defPiece("ClubsO12", "Clubs O12");
    view.defPiece("HeartsO12", "Hearts O12");
    view.defPiece("SpadesO12", "Spades O12");
    view.defPiece("DiamondsO11", "Diamonds O11");
    view.defPiece("ClubsO11", "Clubs O11");
    view.defPiece("HeartsO11", "Hearts O11");
    view.defPiece("SpadesO11", "Spades O11");
    view.defPiece("DiamondsO10", "Diamonds O10");
    view.defPiece("ClubsO10", "Clubs O10");
    view.defPiece("HeartsO10", "Hearts O10");
    view.defPiece("SpadesO10", "Spades O10");
    view.defPiece("DiamondsO9", "Diamonds O9");
    view.defPiece("ClubsO9", "Clubs O9");
    view.defPiece("HeartsO9", "Hearts O9");
    view.defPiece("SpadesO9", "Spades O9");
    view.defPiece("DiamondsO8", "Diamonds O8");
    view.defPiece("ClubsO8", "Clubs O8");
    view.defPiece("HeartsO8", "Hearts O8");
    view.defPiece("SpadesO8", "Spades O8");
    view.defPiece("DiamondsO7", "Diamonds O7");
    view.defPiece("ClubsO7", "Clubs O7");
    view.defPiece("HeartsO7", "Hearts O7");
    view.defPiece("SpadesO7", "Spades O7");
    view.defPiece("DiamondsO6", "Diamonds O6");
    view.defPiece("ClubsO6", "Clubs O6");
    view.defPiece("HeartsO6", "Hearts O6");
    view.defPiece("SpadesO6", "Spades O6");
 
    view.defPosition("a4", 4, 4, 62, 82);
    view.defPosition("b4", 68, 4, 62, 82);
    view.defPosition("c4", 132, 4, 62, 82);
    view.defPosition("d4", 196, 4, 62, 82);
    view.defPosition("e4", 260, 4, 62, 82);
    view.defPosition("f4", 324, 4, 62, 82);
    view.defPosition("g4", 388, 4, 62, 82);
    view.defPosition("h4", 452, 4, 62, 82);
    view.defPosition("i4", 516, 4, 62, 82);
    view.defPosition("a3", 4, 88, 62, 82);
    view.defPosition("b3", 68, 88, 62, 82);
    view.defPosition("c3", 132, 88, 62, 82);
    view.defPosition("d3", 196, 88, 62, 82);
    view.defPosition("e3", 260, 88, 62, 82);
    view.defPosition("f3", 324, 88, 62, 82);
    view.defPosition("g3", 388, 88, 62, 82);
    view.defPosition("h3", 452, 88, 62, 82);
    view.defPosition("i3", 516, 88, 62, 82);
    view.defPosition("a2", 4, 172, 62, 82);
    view.defPosition("b2", 68, 172, 62, 82);
    view.defPosition("c2", 132, 172, 62, 82);
    view.defPosition("d2", 196, 172, 62, 82);
    view.defPosition("e2", 260, 172, 62, 82);
    view.defPosition("f2", 324, 172, 62, 82);
    view.defPosition("g2", 388, 172, 62, 82);
    view.defPosition("h2", 452, 172, 62, 82);
    view.defPosition("i2", 516, 172, 62, 82);
    view.defPosition("a1", 4, 256, 62, 82);
    view.defPosition("b1", 68, 256, 62, 82);
    view.defPosition("c1", 132, 256, 62, 82);
    view.defPosition("d1", 196, 256, 62, 82);
    view.defPosition("e1", 260, 256, 62, 82);
    view.defPosition("f1", 324, 256, 62, 82);
    view.defPosition("g1", 388, 256, 62, 82);
    view.defPosition("h1", 452, 256, 62, 82);
    view.defPosition("i1", 516, 256, 62, 82);
}
