// Puzzles, made from the game's own bots playing each other. Each has one right answer, checked by the game's engine and by Stockfish 18.
// A line is a position, the side to move first, then the moves: yours, the reply, yours. Add new ones at the end of a group, so solved ones keep their numbers.
const PUZZLES=[['Checkmate in 1',`1Q4n1/p1pk1pp1/2p5/P5q1/2NK4/7r/RPP2P1P/2R5 b g5d5
4k1r1/3n4/p1b5/1p1p1p1p/1P1Ppn1q/BQ2P1b1/PR4B1/5RK1 b h4h2
r3kbQ1/pp2q3/5ppB/3P4/P1b5/8/NP4PP/2RK3R b e7e2
r2qnrk1/ppp2ppp/n7/2b2BPQ/b2Np3/2P5/PP1N1P1P/R1B2RK1 w h5h7
1k1r1r2/2p4p/BpQ2p2/P3p1p1/6P1/1P3P1P/2KP4/b1B3q1 w c6b7
rn2kb1r/5pp1/ppp1b3/3pN2p/3Pn2q/4N1PP/PPP1P3/R1BQKB1R b h4g3
Qnb3k1/p5pp/3p4/1pp1p3/3nP3/1P3PP1/P1q3BP/R4KR1 b c2e2
q4k2/r1b1r3/bp2P1p1/p1p2p1p/P4P1P/4R1P1/1Q2NN2/4R1K1 w b2h8
4r1k1/p1p3pp/bp6/3p3r/P2P1Pq1/1Q2B3/1P3K2/R3R3 b h5h2
6k1/3rb3/P1p4p/B3p3/2pr1pPP/5P2/1PP4R/1RK5 b d4d1
r2q1rk1/ppp5/5p2/3p3Q/3P3p/2P5/P2KB2P/B6R w h1g1
2b2rk1/1p4pp/2p5/r2qbp2/7P/P1PpP3/1B1P2P1/RN1QKB1n b e5g3
r1q2kr1/3b1pb1/3p3B/1ppP4/p1P1Q1pp/1P3B2/P3RPPP/3R2K1 w e4e7
r1bqk1r1/p2nn1pp/1p2p3/3p2N1/3pPQ2/2N5/PPP1B1PP/R3K2R w f4f7
r2q1knr/1pp1b3/p1n1P1Q1/7p/3pP1b1/1P3N2/P1PN2PP/3RKB1R w g6f7
r1b1qrk1/pp1n1ppp/2p5/3pP3/4nP2/N1P3bP/PP2PB2/R2QKBNR b g3f2
3rkb1r/p1pqp2p/1pnp1p1p/3P4/4P3/2PB1Q2/PP1N1PPP/R4RK1 w f3h5
3nk3/ppprn3/5p2/1bP1p3/1B5r/P1Q1KPpP/4B3/1q3RNR b e7f5
r1bk1bnr/1p1n4/p2Pp2p/4qppB/1B1pN3/8/PPQ2PPP/R3K1NR w c2c7
r1bqkb2/1pp1ppp1/p1np1n2/4N2r/2B1PP1p/2N4P/PPPP2P1/R1BQ1RK1 w c4f7
r3k1nr/ppp1nppp/1b1pb3/4p3/P1N1P2q/1QPP1P1P/1P2B1P1/R1B2KNR b h4f2
r2k3r/pppb1p2/1b5p/4pp2/1P1n1P2/P5PP/2PBN3/R2QKB1R b d4f3
r3k2r/1p1bbppp/p1n1p2n/2ppq3/8/BPNP3P/P1PK2P1/R2Q1BNR b e7g5
r1bqkb1r/p2pn1pp/n1p5/1N2p3/P3Pp2/3P4/1PP1NPPP/R1BQKBR1 w b5d6`],
['Checkmate in 2',`rRq5/p5k1/P7/5pN1/2Q2P2/7P/8/7K w c4f7 g7h6 f7h7
r3k3/2p2N2/2P1p3/8/pn1P1bp1/2P5/P3R1q1/2RK4 b g2f1 e2e1 f1d3
6k1/6p1/3R3p/1p1Pp2P/3p2r1/5K2/8/6r1 b e5e4 f3f2 g4g2
6k1/7p/p5p1/3R4/5P1P/bP2rP2/1r6/K7 b e3e1 d5d1 e1d1
5R2/2N5/p6p/2P1kn1p/P1p5/1bP3P1/7P/5RK1 w f1e1 f5e3 e1e3
2k1rb1r/6pp/8/2p3P1/2N2B2/pP1K4/P3nP2/R6Q w h1c6 c8d8 c6c7
7k/p6p/2p1q2P/P2p1p2/3P4/P6Q/1r3r2/2K3R1 b f2c2 c1d1 e6e2
r5k1/pbp3pp/1p6/3p3r/PQ1P1Pq1/4B3/1P6/R3RK2 b g4f3 e3f2 h5h1
4r1k1/p7/2p2p2/np6/3P1P1p/qP5P/P5P1/1K3R1R b e8e2 f1d1 a3b2
r4k2/pb4rp/1pp1Q3/8/4B3/2n5/P5P1/R3K2R w h1f1 g7f7 e6f7
3rk3/8/p7/P1P5/1p2n1pp/1P2b3/R2p1r2/1N1R3K b e4g3 h1g1 f2e2
3rk3/2R5/p4b2/P1p3p1/b1P3P1/5r2/5p1R/2B2K2 b d8d1 f1g2 f2f1q
r2q1r1k/ppp5/5p2/3p1Q2/3P3p/2P5/P2KB2P/B6R w f5h5 h8g8 h1g1
4k2N/p5pp/2p5/1p2pB2/5rP1/4q3/PP4K1/R1N5 b f4f2 g2h1 e3e1
Qn2k1n1/p1p2pp1/2p3q1/P3K1b1/2N5/7r/RPP2P1P/2B2R2 b g6e6 e5d4 e6d5
1k1r4/8/2Q2p2/p2p1p1r/3Pq3/2B1P1PP/7R/6K1 w h2b2 b8a7 c6b7
r3k1nr/1pp3pp/8/pNbn1q1P/2P1p1b1/1P6/P2KP1P1/1RBQ1B2 b e4e3 d2e1 f5f2
k4n2/rp2n2r/1p1R3p/1P6/P3P1p1/2B5/2P2PPP/2K4R w d6d8 e7c8 d8c8
r1b1qrk1/pp1n1ppp/2p5/3pP3/4nP1b/N1P1B1PP/PP2P3/R2QKBNR b h4g3 e3f2 g3f2
rn1qkb1r/5pp1/ppp1b3/3pN2p/3Pn3/4N2P/PPP1P1P1/R1BQKB1R b d8h4 g2g3 h4g3
r3kbQ1/1ppb1p2/5P2/p3p3/P3q1p1/1PPnB1P1/4NP2/RK3BNr b d3e1 b1a2 e4c2
r1b1kbnr/1p1n4/p2Pp2p/4qpp1/1B1pN3/8/PPQ1BPPP/R3K1NR w e2h5 e8d8 c2c7`],
['Win a piece',`8/1p1k4/4p2p/2Kp3R/3P4/4PP2/rP6/8 b a2b2 h5d5 e6d5
8/3b4/pr2k3/4P3/5K2/8/2p5/R5R1 w g1g6 e6d5 g6b6
r7/2P2k2/p4n2/P7/1PbN3p/2R5/3K4/8 b f6e4 d2c2 e4c3
4n3/5R2/2k5/1p5p/pP2K2P/P7/8/8 b e8d6 e4e5 d6f7
7r/8/8/p3k2p/1p1npN1P/1P4P1/2PB4/3K4 w f4g6 e5e6 g6h8
2r5/3n2k1/2b3p1/pp2P1P1/1p1p1P2/1P1K2R1/P1R5/8 b c6e4 d3e4 c8c2
N3k1r1/3n1p2/1p2p1p1/p2n2Pp/P4P2/7B/1P2P2P/2R3K1 w c1c8 e8e7 c8g8
2b2b1r/rppqkppp/p3p3/4P3/2Qn1P2/2NB4/PP3KPP/R5NR w c4c5 e7e8 c5a7
3r2k1/p3b1rp/1q3p2/3p1P2/Q1bPp1p1/P1P3N1/3B2PP/R3R1K1 b c4b3 e1b1 b3a4
r3k2r/p7/2np1p1p/4pn2/BB2b1p1/P7/1PP1NPPP/R4K1R w e2c3 e4g2 f1g2
2kr2nr/5p1p/1p3qp1/p1pp4/3pP1P1/5N1B/P1QB1P1P/3KR3 w g4g5 f6e6 h3e6
6k1/prpr3p/b1n1q1p1/1p2Pp2/2p1PP1P/5BP1/PPQB4/R3R1K1 b c6d4 c2d1 d4f3
rn1qkb1r/ppp1ppp1/8/3p1b1p/1n1P1P2/2P2N2/PB1NP1PP/R2QKB1R b b4c2 e1f2 c2a1
r1bqkbnr/ppp3pp/3p4/5p2/1nPQP2P/2N5/PP3PP1/R1B1KBNR b b4c2 e1d1 c2d4
rnq1k2r/pp1b1ppp/3bpn2/1P1p2B1/2pPP3/2N2P1P/P1P1N1P1/R2QKB1R w e4e5 d6e7 e5f6
3rk1r1/pppbbp1p/2n1q1pn/1BP1p2N/NP1pPP2/P2P3P/3B2P1/R2QR1K1 w b5c4 g6h5 c4e6`],
['Checkmate in 3',`5Q2/qp4pk/4P3/2P2p2/3R2p1/4B2p/P1r4P/R6K w f8f5 g7g6 f5f7 h7h8 d4d8
r1b2k2/p4p2/4pN2/3p2P1/3n4/8/RPq4P/6KR b c2d1 g1f2 d1f3 f2g1 d4e2
2kr4/8/1Qp2p2/p2p1p1r/3Pq3/2B1P1PP/7R/6K1 w b6c6 c8b8 h2b2 b8a7 c6b7
3r1r1k/1b3p2/4p3/1P1p4/7q/3B1PQ1/PP4P1/1K1R4 w g3h4 h8g7 h4g5 g7h8 d1h1
6k1/6p1/B7/4P3/P6Q/2P4P/4K1b1/7r w a6c4 g2d5 c4d5 g8f8 h4d8
1r3k1r/p7/1p3bQ1/2p1N2P/P1q1P3/3p4/3P4/1R3R1K w g6f6 f8e8 f6c6 e8e7 c6d7
8/Qp4p1/2p2k1p/4pp2/p1P1n3/7P/PPK2P2/5q2 b f1e2 c2c1 e2d2 c1b1 d2d1
6k1/5r2/4rp2/2pN4/2P3P1/1nB2p1p/1P5P/7K b f3f2 d5f6 f7f6 c3d4 e6e1
r3kbQ1/1ppb1p2/5P2/p3p3/P3q1p1/1PP1B1P1/4Nn2/R1K2BNr b e4e3 c1c2 d7f5 c2b2 e3d2
r3k3/2p2N2/2Pbp3/8/pn1P2p1/2P5/P2KR1q1/2R5 b d6f4 d2d1 g2f1 e2e1 f1d3
3k4/4b3/5N2/7p/2PBQPp1/qp4P1/7P/6K1 w d4b6 d8c8 e4c6 c8b8 f6d7
4rrk1/3n4/3P1p1p/3Rp3/2PNP2b/R4B2/1B3q2/7K b h4g3 f3g2 f2e1 g2f1 e1f1
4r1r1/1p3k2/pN6/P4p2/5Pn1/1b4P1/2p5/2R3RK b g8h8 h1g2 h8h2 g2f1 h2f2
3rk3/8/p4r2/P1P5/1p2n1pp/1P2b3/R2p2K1/1N1R4 b f6f2 g2h1 e4g3 h1g1 f2e2
4k2N/p5pp/2p5/1p2pB2/r5P1/4q3/PP6/R1N2K2 b a4f4 f1g2 f4f2 g2g1 e3e1
r3k1nr/1pp3pp/8/pNbn1N1P/4p1b1/1P6/P1PKPqP1/1RBQ1B2 b f2f4 e2e3 c5e3 f5e3 f4e3
4k1r1/1b1n3p/p7/1p1p1pn1/1P1Pp2q/BQ2P2P/PR4BK/3Rb3 b g5f3 g2f3 h4g3 h2h1 g3g1
r1b1k1nr/pp3p1p/n1pp2p1/2b1p1P1/4PP2/2NP3q/PPPKN2P/R1BQ3R b h3e3 d2e1 e3f2 e1d2 c5e3
r1b1qrk1/pp1nbppp/2p5/3pP3/4nP2/N1P1B2P/PP2P1P1/R2QKBNR b e7h4 g2g3 h4g3 e3f2 g3f2`]].flatMap(([group,rows],g)=>rows.split('\n').map((r,i)=>{const[b,s,...line]=r.split(' ');return{id:g+'-'+i,group,no:i+1,fen:b+' '+s+' - - 0 1',line}}));
