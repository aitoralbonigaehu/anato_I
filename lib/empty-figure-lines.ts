/**
 * Unlabelled leaders in the 2026–27 exam handout. Coordinates and radii
 * are in pixels of the 1637 × 2316 page, before cropping or zooming.
 * The optional shear follows the local anatomy (pixels along the line
 * per pixel across it) so that contours meet on both sides.
 */
type Leader = [x: number, y: number, x2: number, y2: number, radius: number, shear?: number];
export const emptyFigureLines: Record<string, Leader[]> = {
  'hautaketa-15-1': [
    // Pronefrosa
    [641, 478.5, 805, 579, 2.8, -0.55],
    [772, 478.5, 818.5, 529, 2.8, -0.1],
    [849.5, 455, 876, 487, 2.8, -0.6],
    [834, 699.7, 869, 698, 2.8, -0.15],
    // Mesonefrosa
    [733, 918.5, 851, 990, 2.8, -0.3],
    [678, 1221.2, 858, 1218.8, 4.5],
    [678, 1254.7, 950, 1232.5, 4.5],
  ],
  'hautaketa-15-11': [
    [685, 1574, 731, 1556.5, 2.6, 1],
    [685, 1605, 778, 1568, 2.8, 1.2],
  ],
  'hautaketa-15-15': [
    [647, 767, 688, 757, 2.8, 1.05],
  ],
  'hautaketa-15-16': [
    [1048.5, 1007.6, 895, 1130, 3, 0.15],
    [727, 1350, 741, 1312, 2.8],
    // Two remnants of the erased captions on the otherwise white margins.
    [1052.5, 966, 1052.5, 1018, 1.8],
    [659, 1349.5, 679, 1349.5, 3.5],
  ],
};
