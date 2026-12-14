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

Dagaz.Model.BuildDesign = function(design) {
    design.checkVersion("z2j", "2");
    design.checkVersion("animate-captures", "false");
    design.checkVersion("animate-drops", "false");
    design.checkVersion("smart-moves", "from");
    design.checkVersion("show-blink", "false");
    design.checkVersion("shared-pieces", "true");

    design.addDirection("next");
    design.addDirection("up");
    design.addDirection("down");

    design.addPlayer("Diamonds", [0, 2, 1]);
    design.addPlayer("Clubs", [0, 1, 2]);
    design.addPlayer("Hearts", [0, 1, 2]);
    design.addPlayer("Spades", [0, 1, 2]);
    design.addPlayer("You", [0, 1, 2]);

    design.addPosition("a19", [6, 0, 6]);
    design.addPosition("b19", [6, 0, 6]);
    design.addPosition("c19", [6, 0, 6]);
    design.addPosition("d19", [6, 0, 6]);
    design.addPosition("e19", [6, 0, 6]);
    design.addPosition("f19", [6, 0, 6]);
    design.addPosition("a18", [6, -6, 6]);
    design.addPosition("b18", [6, -6, 6]);
    design.addPosition("c18", [6, -6, 6]);
    design.addPosition("d18", [6, -6, 6]);
    design.addPosition("e18", [6, -6, 6]);
    design.addPosition("f18", [6, -6, 6]);
    design.addPosition("a16", [6, -6, 6]);
    design.addPosition("b16", [6, -6, 6]);
    design.addPosition("c16", [6, -6, 6]);
    design.addPosition("d16", [6, -6, 6]);
    design.addPosition("e16", [6, -6, 6]);
    design.addPosition("f16", [6, -6, 6]);
    design.addPosition("a16", [6, -6, 6]);
    design.addPosition("b16", [6, -6, 6]);
    design.addPosition("c16", [6, -6, 6]);
    design.addPosition("d16", [6, -6, 6]);
    design.addPosition("e16", [6, -6, 6]);
    design.addPosition("f16", [6, -6, 6]);
    design.addPosition("a15", [6, -6, 6]);
    design.addPosition("b15", [6, -6, 6]);
    design.addPosition("c15", [6, -6, 6]);
    design.addPosition("d15", [6, -6, 6]);
    design.addPosition("e15", [6, -6, 6]);
    design.addPosition("f15", [6, -6, 6]);
    design.addPosition("a14", [6, -6, 6]);
    design.addPosition("b14", [6, -6, 6]);
    design.addPosition("c14", [6, -6, 6]);
    design.addPosition("d14", [6, -6, 6]);
    design.addPosition("e14", [6, -6, 6]);
    design.addPosition("f14", [6, -6, 6]);
    design.addPosition("a13", [6, -6, 6]);
    design.addPosition("b13", [6, -6, 6]);
    design.addPosition("c13", [6, -6, 6]);
    design.addPosition("d13", [6, -6, 6]);
    design.addPosition("e13", [6, -6, 6]);
    design.addPosition("f13", [6, -6, 6]);
    design.addPosition("a12", [6, -6, 6]);
    design.addPosition("b12", [6, -6, 6]);
    design.addPosition("c12", [6, -6, 6]);
    design.addPosition("d12", [6, -6, 6]);
    design.addPosition("e12", [6, -6, 6]);
    design.addPosition("f12", [6, -6, 6]);
    design.addPosition("a11", [6, -6, 6]);
    design.addPosition("b11", [6, -6, 6]);
    design.addPosition("c11", [6, -6, 6]);
    design.addPosition("d11", [6, -6, 6]);
    design.addPosition("e11", [6, -6, 6]);
    design.addPosition("f11", [6, -6, 6]);
    design.addPosition("a10", [6, -6, 6]);
    design.addPosition("b10", [6, -6, 6]);
    design.addPosition("c10", [6, -6, 6]);
    design.addPosition("d10", [6, -6, 6]);
    design.addPosition("e10", [6, -6, 6]);
    design.addPosition("f10", [6, -6, 6]);
    design.addPosition("a9", [6, -6, 6]);
    design.addPosition("b9", [6, -6, 6]);
    design.addPosition("c9", [6, -6, 6]);
    design.addPosition("d9", [6, -6, 6]);
    design.addPosition("e9", [6, -6, 6]);
    design.addPosition("f9", [6, -6, 6]);
    design.addPosition("a8", [6, -6, 6]);
    design.addPosition("b8", [6, -6, 6]);
    design.addPosition("c8", [6, -6, 6]);
    design.addPosition("d8", [6, -6, 6]);
    design.addPosition("e8", [6, -6, 6]);
    design.addPosition("f8", [6, -6, 6]);
    design.addPosition("a6", [6, -6, 6]);
    design.addPosition("b6", [6, -6, 6]);
    design.addPosition("c6", [6, -6, 6]);
    design.addPosition("d6", [6, -6, 6]);
    design.addPosition("e6", [6, -6, 6]);
    design.addPosition("f6", [6, -6, 6]);
    design.addPosition("a6", [6, -6, 6]);
    design.addPosition("b6", [6, -6, 6]);
    design.addPosition("c6", [6, -6, 6]);
    design.addPosition("d6", [6, -6, 6]);
    design.addPosition("e6", [6, -6, 6]);
    design.addPosition("f6", [6, -6, 6]);
    design.addPosition("a5", [6, -6, 6]);
    design.addPosition("b5", [6, -6, 6]);
    design.addPosition("c5", [6, -6, 6]);
    design.addPosition("d5", [6, -6, 6]);
    design.addPosition("e5", [6, -6, 6]);
    design.addPosition("f5", [6, -6, 6]);
    design.addPosition("a4", [6, -6, 6]);
    design.addPosition("b4", [6, -6, 6]);
    design.addPosition("c4", [6, -6, 6]);
    design.addPosition("d4", [6, -6, 6]);
    design.addPosition("e4", [6, -6, 6]);
    design.addPosition("f4", [6, -6, 6]);
    design.addPosition("a3", [6, -6, 6]);
    design.addPosition("b3", [6, -6, 6]);
    design.addPosition("c3", [6, -6, 6]);
    design.addPosition("d3", [6, -6, 6]);
    design.addPosition("e3", [6, -6, 6]);
    design.addPosition("f3", [6, -6, 6]);
    design.addPosition("a2", [6, -6, 6]);
    design.addPosition("b2", [6, -6, 6]);
    design.addPosition("c2", [6, -6, 6]);
    design.addPosition("d2", [6, -6, 6]);
    design.addPosition("e2", [6, -6, 6]);
    design.addPosition("f2", [6, -6, 6]);
    design.addPosition("a1", [6, -6, 6]);
    design.addPosition("b1", [6, -6, 6]);
    design.addPosition("c1", [6, -6, 6]);
    design.addPosition("d1", [6, -6, 6]);
    design.addPosition("e1", [6, -6, 6]);
    design.addPosition("f1", [6, -6, 6]);
    design.addPosition("a0", [-113, -6, 0]);
    design.addPosition("b0", [-113, -6, 0]);
    design.addPosition("c0", [-113, -6, 0]);
    design.addPosition("d0", [-113, -6, 0]);
    design.addPosition("e0", [-113, -6, 0]);
    design.addPosition("f0", [0, -6, 0]);

    design.addCommand(0, ZRF.FUNCTION,	24);	// from
    design.addCommand(0, ZRF.PROMOTE,	1);	// O1
    design.addCommand(0, ZRF.FUNCTION,	25);	// to
    design.addCommand(0, ZRF.FUNCTION,	28);	// end

    design.addCommand(1, ZRF.FUNCTION,	24);	// from
    design.addCommand(1, ZRF.PARAM,	0);	// $1
    design.addCommand(1, ZRF.FUNCTION,	21);	// position
    design.addCommand(1, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	10);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	0);	// not
    design.addCommand(1, ZRF.IF,	4);
    design.addCommand(1, ZRF.FORK,	3);
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end
    design.addCommand(1, ZRF.PARAM,	1);	// $2
    design.addCommand(1, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(1, ZRF.JUMP,	-11);
    design.addCommand(1, ZRF.FUNCTION,	1);	// empty?
    design.addCommand(1, ZRF.FUNCTION,	20);	// verify
    design.addCommand(1, ZRF.FUNCTION,	25);	// to
    design.addCommand(1, ZRF.FUNCTION,	28);	// end

    design.addCommand(2, ZRF.FUNCTION,	24);	// from
    design.addCommand(2, ZRF.PROMOTE,	3);	// O2
    design.addCommand(2, ZRF.FUNCTION,	25);	// to
    design.addCommand(2, ZRF.FUNCTION,	28);	// end

    design.addCommand(3, ZRF.FUNCTION,	24);	// from
    design.addCommand(3, ZRF.PROMOTE,	5);	// O3
    design.addCommand(3, ZRF.FUNCTION,	25);	// to
    design.addCommand(3, ZRF.FUNCTION,	28);	// end

    design.addCommand(4, ZRF.FUNCTION,	24);	// from
    design.addCommand(4, ZRF.PROMOTE,	7);	// O4
    design.addCommand(4, ZRF.FUNCTION,	25);	// to
    design.addCommand(4, ZRF.FUNCTION,	28);	// end

    design.addCommand(5, ZRF.FUNCTION,	24);	// from
    design.addCommand(5, ZRF.PROMOTE,	9);	// O5
    design.addCommand(5, ZRF.FUNCTION,	25);	// to
    design.addCommand(5, ZRF.FUNCTION,	28);	// end

    design.addCommand(6, ZRF.FUNCTION,	24);	// from
    design.addCommand(6, ZRF.PROMOTE,	11);	// O6
    design.addCommand(6, ZRF.FUNCTION,	25);	// to
    design.addCommand(6, ZRF.FUNCTION,	28);	// end

    design.addCommand(7, ZRF.FUNCTION,	24);	// from
    design.addCommand(7, ZRF.PROMOTE,	13);	// O7
    design.addCommand(7, ZRF.FUNCTION,	25);	// to
    design.addCommand(7, ZRF.FUNCTION,	28);	// end

    design.addCommand(8, ZRF.FUNCTION,	24);	// from
    design.addCommand(8, ZRF.PROMOTE,	15);	// O8
    design.addCommand(8, ZRF.FUNCTION,	25);	// to
    design.addCommand(8, ZRF.FUNCTION,	28);	// end

    design.addCommand(9, ZRF.FUNCTION,	24);	// from
    design.addCommand(9, ZRF.PROMOTE,	17);	// O9
    design.addCommand(9, ZRF.FUNCTION,	25);	// to
    design.addCommand(9, ZRF.FUNCTION,	28);	// end

    design.addCommand(10, ZRF.FUNCTION,	24);	// from
    design.addCommand(10, ZRF.PROMOTE,	19);	// O10
    design.addCommand(10, ZRF.FUNCTION,	25);	// to
    design.addCommand(10, ZRF.FUNCTION,	28);	// end

    design.addCommand(11, ZRF.FUNCTION,	24);	// from
    design.addCommand(11, ZRF.PROMOTE,	21);	// O11
    design.addCommand(11, ZRF.FUNCTION,	25);	// to
    design.addCommand(11, ZRF.FUNCTION,	28);	// end

    design.addCommand(12, ZRF.FUNCTION,	24);	// from
    design.addCommand(12, ZRF.PROMOTE,	23);	// O12
    design.addCommand(12, ZRF.FUNCTION,	25);	// to
    design.addCommand(12, ZRF.FUNCTION,	28);	// end

    design.addCommand(13, ZRF.FUNCTION,	24);	// from
    design.addCommand(13, ZRF.PROMOTE,	25);	// O13
    design.addCommand(13, ZRF.FUNCTION,	25);	// to
    design.addCommand(13, ZRF.FUNCTION,	28);	// end

    design.addCommand(14, ZRF.FUNCTION,	24);	// from
    design.addCommand(14, ZRF.PROMOTE,	26);	// P
    design.addCommand(14, ZRF.FUNCTION,	25);	// to
    design.addCommand(14, ZRF.FUNCTION,	28);	// end

    design.addCommand(15, ZRF.FUNCTION,	24);	// from
    design.addCommand(15, ZRF.PARAM,	0);	// $1
    design.addCommand(15, ZRF.FUNCTION,	21);	// position
    design.addCommand(15, ZRF.ON_BOARD_DIR,	0);	// name
    design.addCommand(15, ZRF.FUNCTION,	0);	// not
    design.addCommand(15, ZRF.IF,	10);
    design.addCommand(15, ZRF.FORK,	3);
    design.addCommand(15, ZRF.FUNCTION,	25);	// to
    design.addCommand(15, ZRF.FUNCTION,	28);	// end
    design.addCommand(15, ZRF.PARAM,	1);	// $2
    design.addCommand(15, ZRF.FUNCTION,	22);	// navigate
    design.addCommand(15, ZRF.JUMP,	-8);
    design.addCommand(15, ZRF.FUNCTION,	25);	// to
    design.addCommand(15, ZRF.FUNCTION,	28);	// end

    design.addPiece("C1", 0);
    design.addMove(0, 0, [], 0, 1);

    design.addPiece("O1", 1);
    design.addMove(1, 15, [3, 0], 3);

    design.addPiece("C6", 2);
    design.addMove(2, 6, [], 0, 1);

    design.addPiece("O6", 3);
    design.addMove(3, 1, [7, 0], 1);
    design.addMove(3, 15, [3, 0], 3);

    design.addPiece("C7", 4);
    design.addMove(4, 7, [], 0, 1);

    design.addPiece("O7", 5);
    design.addMove(5, 1, [7, 0], 1);
    design.addMove(5, 15, [3, 0], 3);

    design.addPiece("C8", 6);
    design.addMove(6, 8, [], 0, 1);

    design.addPiece("O8", 7);
    design.addMove(7, 1, [7, 0], 1);
    design.addMove(7, 15, [3, 0], 3);

    design.addPiece("C9", 8);
    design.addMove(8, 9, [], 0, 1);

    design.addPiece("O9", 9);
    design.addMove(9, 1, [7, 0], 1);
    design.addMove(9, 15, [3, 0], 3);

    design.addPiece("C10", 10);
    design.addMove(10, 10, [], 0, 1);

    design.addPiece("O10", 11);
    design.addMove(11, 1, [7, 0], 1);
    design.addMove(11, 15, [3, 0], 3);

    design.addPiece("C11", 12);
    design.addMove(12, 11, [], 0, 1);

    design.addPiece("O11", 13);
    design.addMove(13, 1, [7, 0], 1);
    design.addMove(13, 15, [3, 0], 3);

    design.addPiece("C12", 14);
    design.addMove(14, 12, [], 0, 1);

    design.addPiece("O12", 15);
    design.addMove(15, 1, [7, 0], 1);
    design.addMove(15, 15, [3, 0], 3);

    design.addPiece("C13", 16);
    design.addMove(16, 13, [], 0, 1);

    design.addPiece("O13", 17);
    design.addMove(17, 1, [7, 0], 1);
    design.addMove(17, 15, [3, 0], 3);
}

Dagaz.View.configure = function(view) {
    view.defBoard("Board");
    view.defPiece("DiamondsC1", "Diamonds C1");
    view.defPiece("ClubsC1", "Clubs C1");
    view.defPiece("HeartsC1", "Hearts C1");
    view.defPiece("SpadesC1", "Spades C1");
    view.defPiece("DiamondsO1", "Diamonds O1");
    view.defPiece("ClubsO1", "Clubs O1");
    view.defPiece("HeartsO1", "Hearts O1");
    view.defPiece("SpadesO1", "Spades O1");
    view.defPiece("DiamondsC6", "Diamonds C6");
    view.defPiece("ClubsC6", "Clubs C6");
    view.defPiece("HeartsC6", "Hearts C6");
    view.defPiece("SpadesC6", "Spades C6");
    view.defPiece("DiamondsO6", "Diamonds O6");
    view.defPiece("ClubsO6", "Clubs O6");
    view.defPiece("HeartsO6", "Hearts O6");
    view.defPiece("SpadesO6", "Spades O6");
    view.defPiece("DiamondsC7", "Diamonds C7");
    view.defPiece("ClubsC7", "Clubs C7");
    view.defPiece("HeartsC7", "Hearts C7");
    view.defPiece("SpadesC7", "Spades C7");
    view.defPiece("DiamondsO7", "Diamonds O7");
    view.defPiece("ClubsO7", "Clubs O7");
    view.defPiece("HeartsO7", "Hearts O7");
    view.defPiece("SpadesO7", "Spades O7");
    view.defPiece("DiamondsC8", "Diamonds C8");
    view.defPiece("ClubsC8", "Clubs C8");
    view.defPiece("HeartsC8", "Hearts C8");
    view.defPiece("SpadesC8", "Spades C8");
    view.defPiece("DiamondsO8", "Diamonds O8");
    view.defPiece("ClubsO8", "Clubs O8");
    view.defPiece("HeartsO8", "Hearts O8");
    view.defPiece("SpadesO8", "Spades O8");
    view.defPiece("DiamondsC9", "Diamonds C9");
    view.defPiece("ClubsC9", "Clubs C9");
    view.defPiece("HeartsC9", "Hearts C9");
    view.defPiece("SpadesC9", "Spades C9");
    view.defPiece("DiamondsO9", "Diamonds O9");
    view.defPiece("ClubsO9", "Clubs O9");
    view.defPiece("HeartsO9", "Hearts O9");
    view.defPiece("SpadesO9", "Spades O9");
    view.defPiece("DiamondsC10", "Diamonds C10");
    view.defPiece("ClubsC10", "Clubs C10");
    view.defPiece("HeartsC10", "Hearts C10");
    view.defPiece("SpadesC10", "Spades C10");
    view.defPiece("DiamondsO10", "Diamonds O10");
    view.defPiece("ClubsO10", "Clubs O10");
    view.defPiece("HeartsO10", "Hearts O10");
    view.defPiece("SpadesO10", "Spades O10");
    view.defPiece("DiamondsC11", "Diamonds C11");
    view.defPiece("ClubsC11", "Clubs C11");
    view.defPiece("HeartsC11", "Hearts C11");
    view.defPiece("SpadesC11", "Spades C11");
    view.defPiece("DiamondsO11", "Diamonds O11");
    view.defPiece("ClubsO11", "Clubs O11");
    view.defPiece("HeartsO11", "Hearts O11");
    view.defPiece("SpadesO11", "Spades O11");
    view.defPiece("DiamondsC12", "Diamonds C12");
    view.defPiece("ClubsC12", "Clubs C12");
    view.defPiece("HeartsC12", "Hearts C12");
    view.defPiece("SpadesC12", "Spades C12");
    view.defPiece("DiamondsO12", "Diamonds O12");
    view.defPiece("ClubsO12", "Clubs O12");
    view.defPiece("HeartsO12", "Hearts O12");
    view.defPiece("SpadesO12", "Spades O12");
    view.defPiece("DiamondsC13", "Diamonds C13");
    view.defPiece("ClubsC13", "Clubs C13");
    view.defPiece("HeartsC13", "Hearts C13");
    view.defPiece("SpadesC13", "Spades C13");
    view.defPiece("DiamondsO13", "Diamonds O13");
    view.defPiece("ClubsO13", "Clubs O13");
    view.defPiece("HeartsO13", "Hearts O13");
    view.defPiece("SpadesO13", "Spades O13");
 
    view.defPosition("a19", 0, 0, 62, 82);
    view.defPosition("b19", 62, 0, 62, 82);
    view.defPosition("c19", 124, 0, 62, 82);
    view.defPosition("d19", 186, 0, 62, 82);
    view.defPosition("e19", 248, 0, 62, 82);
    view.defPosition("f19", 310, 0, 62, 82);
    view.defPosition("a18", 0, 15, 62, 82);
    view.defPosition("b18", 62, 15, 62, 82);
    view.defPosition("c18", 124, 15, 62, 82);
    view.defPosition("d18", 186, 15, 62, 82);
    view.defPosition("e18", 248, 15, 62, 82);
    view.defPosition("f18", 310, 15, 62, 82);
    view.defPosition("a17", 0, 30, 62, 82);
    view.defPosition("b17", 62, 30, 62, 82);
    view.defPosition("c17", 124, 30, 62, 82);
    view.defPosition("d17", 186, 30, 62, 82);
    view.defPosition("e17", 248, 30, 62, 82);
    view.defPosition("f17", 310, 30, 62, 82);
    view.defPosition("a16", 0, 45, 62, 82);
    view.defPosition("b16", 62, 45, 62, 82);
    view.defPosition("c16", 124, 45, 62, 82);
    view.defPosition("d16", 186, 45, 62, 82);
    view.defPosition("e16", 248, 45, 62, 82);
    view.defPosition("f16", 310, 45, 62, 82);
    view.defPosition("a15", 0, 60, 62, 82);
    view.defPosition("b15", 62, 60, 62, 82);
    view.defPosition("c15", 124, 60, 62, 82);
    view.defPosition("d15", 186, 60, 62, 82);
    view.defPosition("e15", 248, 60, 62, 82);
    view.defPosition("f15", 310, 60, 62, 82);
    view.defPosition("a14", 0, 75, 62, 82);
    view.defPosition("b14", 62, 75, 62, 82);
    view.defPosition("c14", 124, 75, 62, 82);
    view.defPosition("d14", 186, 75, 62, 82);
    view.defPosition("e14", 248, 75, 62, 82);
    view.defPosition("f14", 310, 75, 62, 82);
    view.defPosition("a13", 0, 90, 62, 82);
    view.defPosition("b13", 62, 90, 62, 82);
    view.defPosition("c13", 124, 90, 62, 82);
    view.defPosition("d13", 186, 90, 62, 82);
    view.defPosition("e13", 248, 90, 62, 82);
    view.defPosition("f13", 310, 90, 62, 82);
    view.defPosition("a12", 0, 105, 62, 82);
    view.defPosition("b12", 62, 105, 62, 82);
    view.defPosition("c12", 124, 105, 62, 82);
    view.defPosition("d12", 186, 105, 62, 82);
    view.defPosition("e12", 248, 105, 62, 82);
    view.defPosition("f12", 310, 105, 62, 82);
    view.defPosition("a11", 0, 120, 62, 82);
    view.defPosition("b11", 62, 120, 62, 82);
    view.defPosition("c11", 124, 120, 62, 82);
    view.defPosition("d11", 186, 120, 62, 82);
    view.defPosition("e11", 248, 120, 62, 82);
    view.defPosition("f11", 310, 120, 62, 82);
    view.defPosition("a10", 0, 135, 62, 82);
    view.defPosition("b10", 62, 135, 62, 82);
    view.defPosition("c10", 124, 135, 62, 82);
    view.defPosition("d10", 186, 135, 62, 82);
    view.defPosition("e10", 248, 135, 62, 82);
    view.defPosition("f10", 310, 135, 62, 82);
    view.defPosition("a9", 0, 150, 62, 82);
    view.defPosition("b9", 62, 150, 62, 82);
    view.defPosition("c9", 124, 150, 62, 82);
    view.defPosition("d9", 186, 150, 62, 82);
    view.defPosition("e9", 248, 150, 62, 82);
    view.defPosition("f9", 310, 150, 62, 82);
    view.defPosition("a8", 0, 165, 62, 82);
    view.defPosition("b8", 62, 165, 62, 82);
    view.defPosition("c8", 124, 165, 62, 82);
    view.defPosition("d8", 186, 165, 62, 82);
    view.defPosition("e8", 248, 165, 62, 82);
    view.defPosition("f8", 310, 165, 62, 82);
    view.defPosition("a7", 0, 180, 62, 82);
    view.defPosition("b7", 62, 180, 62, 82);
    view.defPosition("c7", 124, 180, 62, 82);
    view.defPosition("d7", 186, 180, 62, 82);
    view.defPosition("e7", 248, 180, 62, 82);
    view.defPosition("f7", 310, 180, 62, 82);
    view.defPosition("a6", 0, 195, 62, 82);
    view.defPosition("b6", 62, 195, 62, 82);
    view.defPosition("c6", 124, 195, 62, 82);
    view.defPosition("d6", 186, 195, 62, 82);
    view.defPosition("e6", 248, 195, 62, 82);
    view.defPosition("f6", 310, 195, 62, 82);
    view.defPosition("a5", 0, 210, 62, 82);
    view.defPosition("b5", 62, 210, 62, 82);
    view.defPosition("c5", 124, 210, 62, 82);
    view.defPosition("d5", 186, 210, 62, 82);
    view.defPosition("e5", 248, 210, 62, 82);
    view.defPosition("f5", 310, 210, 62, 82);
    view.defPosition("a4", 0, 225, 62, 82);
    view.defPosition("b4", 62, 225, 62, 82);
    view.defPosition("c4", 124, 225, 62, 82);
    view.defPosition("d4", 186, 225, 62, 82);
    view.defPosition("e4", 248, 225, 62, 82);
    view.defPosition("f4", 310, 225, 62, 82);
    view.defPosition("a3", 0, 240, 62, 82);
    view.defPosition("b3", 62, 240, 62, 82);
    view.defPosition("c3", 124, 240, 62, 82);
    view.defPosition("d3", 186, 240, 62, 82);
    view.defPosition("e3", 248, 240, 62, 82);
    view.defPosition("f3", 310, 240, 62, 82);
    view.defPosition("a2", 0, 255, 62, 82);
    view.defPosition("b2", 62, 255, 62, 82);
    view.defPosition("c2", 124, 255, 62, 82);
    view.defPosition("d2", 186, 255, 62, 82);
    view.defPosition("e2", 248, 255, 62, 82);
    view.defPosition("f2", 310, 255, 62, 82);
    view.defPosition("a1", 0, 270, 62, 82);
    view.defPosition("b1", 62, 270, 62, 82);
    view.defPosition("c1", 124, 270, 62, 82);
    view.defPosition("d1", 186, 270, 62, 82);
    view.defPosition("e1", 248, 270, 62, 82);
    view.defPosition("f1", 310, 270, 62, 82);
    view.defPosition("a0", 0, 285, 62, 82);
    view.defPosition("b0", 62, 285, 62, 82);
    view.defPosition("c0", 124, 285, 62, 82);
    view.defPosition("d0", 186, 285, 62, 82);
    view.defPosition("e0", 248, 285, 62, 82);
    view.defPosition("f0", 310, 285, 62, 82);
}
