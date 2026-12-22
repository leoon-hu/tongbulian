"use strict";

(() => {
  const p = (t) => document.querySelector(t),
    H = (t) => Array.from(document.querySelectorAll(t)),
    k = (t, e) => {
      p(t).innerHTML = e;
    },
    [[wt, I, Dt, Yt], $, Tt] = [
      [
        ["加减起步", "首尾接龙", "加减口算", "乘除口算", "交替规律", "思维挑战"],
        [
          "每次加 2",
          "每次加 1",
          "每次加 5",
          "每次减 1",
          "每次减 2",
          "每次减 5",
          "首尾接一位",
          "首尾接一位",
          "首尾接一位",
          "首尾接两位",
          "首尾接两位",
          "首尾接两位",
          "加减接龙",
          "加减接龙",
          "加减接龙",
          "加减接龙",
          "加减接龙",
          "加减接龙",
          "乘除接龙",
          "乘除接龙",
          "乘除接龙",
          "乘除接龙",
          "乘除接龙",
          "乘除接龙",
          "交替＋2、＋3",
          "交替＋5、－2",
          "交替＋3、＋6",
          "交替－4、＋7",
          "交替＋8、－5",
          "交替－9、＋4",
          "加数递增",
          "减数递增",
          "相邻两数求和",
          "连续平方数",
          "翻倍再加一",
          "各位数字之和",
        ],
        [
          [
            [2, 4, 6, 8, 10, 12, 14, 16, 18],
            [3, 5, 7, 9, 11, 13, 15, 17, 19],
            [4, 6, 8, 10, 12, 14, 16, 18, 20],
            [5, 7, 9, 11, 13, 15, 17, 19, 21],
            [6, 8, 10, 12, 14, 16, 18, 20, 22],
            [7, 9, 11, 13, 15, 17, 19, 21, 23],
            [8, 10, 12, 14, 16, 18, 20, 22, 24],
            [9, 11, 13, 15, 17, 19, 21, 23, 25],
          ],
          [
            [10, 11, 12, 13, 14, 15, 16, 17, 18],
            [11, 12, 13, 14, 15, 16, 17, 18, 19],
            [12, 13, 14, 15, 16, 17, 18, 19, 20],
            [13, 14, 15, 16, 17, 18, 19, 20, 21],
            [14, 15, 16, 17, 18, 19, 20, 21, 22],
            [15, 16, 17, 18, 19, 20, 21, 22, 23],
            [16, 17, 18, 19, 20, 21, 22, 23, 24],
            [17, 18, 19, 20, 21, 22, 23, 24, 25],
          ],
          [
            [5, 10, 15, 20, 25, 30, 35, 40, 45],
            [6, 11, 16, 21, 26, 31, 36, 41, 46],
            [7, 12, 17, 22, 27, 32, 37, 42, 47],
            [8, 13, 18, 23, 28, 33, 38, 43, 48],
            [9, 14, 19, 24, 29, 34, 39, 44, 49],
            [10, 15, 20, 25, 30, 35, 40, 45, 50],
            [11, 16, 21, 26, 31, 36, 41, 46, 51],
            [12, 17, 22, 27, 32, 37, 42, 47, 52],
          ],
          [
            [15, 14, 13, 12, 11, 10, 9, 8, 7],
            [16, 15, 14, 13, 12, 11, 10, 9, 8],
            [17, 16, 15, 14, 13, 12, 11, 10, 9],
            [18, 17, 16, 15, 14, 13, 12, 11, 10],
            [19, 18, 17, 16, 15, 14, 13, 12, 11],
            [20, 19, 18, 17, 16, 15, 14, 13, 12],
            [21, 20, 19, 18, 17, 16, 15, 14, 13],
            [22, 21, 20, 19, 18, 17, 16, 15, 14],
          ],
          [
            [22, 20, 18, 16, 14, 12, 10, 8, 6],
            [23, 21, 19, 17, 15, 13, 11, 9, 7],
            [24, 22, 20, 18, 16, 14, 12, 10, 8],
            [25, 23, 21, 19, 17, 15, 13, 11, 9],
            [26, 24, 22, 20, 18, 16, 14, 12, 10],
            [27, 25, 23, 21, 19, 17, 15, 13, 11],
            [28, 26, 24, 22, 20, 18, 16, 14, 12],
            [29, 27, 25, 23, 21, 19, 17, 15, 13],
          ],
          [
            [50, 45, 40, 35, 30, 25, 20, 15, 10],
            [51, 46, 41, 36, 31, 26, 21, 16, 11],
            [52, 47, 42, 37, 32, 27, 22, 17, 12],
            [53, 48, 43, 38, 33, 28, 23, 18, 13],
            [54, 49, 44, 39, 34, 29, 24, 19, 14],
            [55, 50, 45, 40, 35, 30, 25, 20, 15],
            [56, 51, 46, 41, 36, 31, 26, 21, 16],
            [57, 52, 47, 42, 37, 32, 27, 22, 17],
          ],
          [
            [79, 97, 73, 31, 14, 49, 99, 94, 47],
            [24, 45, 58, 85, 51, 12, 21, 16, 69],
            [65, 52, 23, 34, 44, 41, 12, 22, 21],
            [21, 17, 78, 83, 36, 64, 44, 47, 72],
            [51, 19, 91, 18, 83, 35, 55, 59, 97],
            [69, 97, 78, 89, 94, 46, 62, 24, 42],
            [76, 68, 83, 35, 51, 15, 57, 72, 24],
            [79, 97, 72, 24, 43, 37, 78, 81, 12],
          ],
          [
            [148, 859, 944, 494, 441, 196, 657, 723, 387],
            [951, 143, 339, 989, 916, 696, 699, 958, 885],
            [465, 521, 162, 218, 889, 916, 683, 399, 966],
            [361, 133, 333, 368, 889, 927, 736, 623, 363],
            [493, 344, 432, 226, 622, 275, 598, 855, 559],
            [233, 386, 631, 177, 738, 815, 576, 638, 849],
            [968, 861, 177, 787, 728, 856, 639, 985, 547],
            [237, 737, 782, 278, 887, 773, 349, 934, 443],
          ],
          [
            [16, 676, 61, 151, 19, 998, 88, 851, 12],
            [12, 259, 97, 727, 77, 744, 48, 896, 67],
            [81, 143, 33, 373, 39, 916, 67, 738, 88],
            [73, 343, 32, 218, 81, 199, 91, 175, 54],
            [11, 197, 76, 617, 74, 455, 52, 291, 13],
            [29, 935, 56, 687, 78, 855, 58, 843, 38],
            [72, 297, 77, 771, 17, 746, 61, 184, 41],
            [38, 887, 73, 359, 98, 881, 17, 787, 71],
          ],
          [
            [694, 945, 455, 555, 556, 567, 674, 748, 483],
            [988, 888, 889, 897, 973, 735, 352, 528, 288],
            [867, 675, 752, 524, 241, 417, 174, 744, 448],
            [446, 461, 612, 126, 261, 615, 156, 569, 693],
            [866, 667, 674, 748, 488, 887, 872, 729, 293],
            [214, 141, 418, 189, 896, 967, 673, 735, 357],
            [942, 426, 266, 664, 641, 416, 162, 623, 236],
            [734, 344, 448, 488, 884, 849, 499, 991, 912],
          ],
          [
            [553, 5359, 592, 9215, 157, 5761, 619, 1922, 226],
            [645, 4533, 333, 3333, 339, 3978, 781, 8162, 628],
            [923, 2334, 346, 4621, 218, 1874, 742, 4254, 545],
            [235, 3515, 157, 5718, 185, 8596, 963, 6377, 777],
            [749, 4979, 797, 9762, 629, 2977, 779, 7993, 936],
            [427, 2759, 593, 9338, 387, 8789, 893, 9389, 896],
            [589, 8994, 944, 4416, 162, 6232, 324, 2494, 945],
            [986, 8691, 912, 1239, 399, 9912, 125, 2538, 385],
          ],
          [
            [6254, 5455, 5574, 7496, 9652, 5243, 4396, 9673, 7312],
            [5571, 7137, 3795, 9571, 7144, 4475, 7531, 3194, 9483],
            [8822, 2268, 6823, 2323, 2352, 5276, 7695, 9555, 5589],
            [5292, 9215, 1524, 2444, 4425, 2581, 8163, 6326, 2619],
            [6865, 6567, 6713, 1362, 6257, 5778, 7838, 3819, 1924],
            [2473, 7332, 3271, 7168, 6826, 2633, 3374, 7462, 6274],
            [4121, 2125, 2592, 9237, 3744, 4467, 6735, 3587, 8766],
            [5238, 3829, 2919, 1992, 9266, 6677, 7713, 1331, 3185],
          ],
          [
            [3, 7, 10, 14, 16, 18, 21, 24, 26],
            [3, 5, 8, 14, 12, 10, 5, 10, 5],
            [3, 6, 9, 4, 10, 7, 5, 8, 10],
            [7, 2, 4, 9, 5, 10, 16, 21, 19],
            [9, 6, 8, 2, 5, 8, 5, 7, 4],
            [10, 16, 14, 10, 8, 4, 6, 11, 16],
            [9, 12, 8, 14, 18, 24, 22, 25, 30],
            [6, 9, 7, 1, 5, 9, 12, 8, 11],
          ],
          [
            [22, 30, 22, 14, 11, 9, 17, 10, 5],
            [21, 29, 36, 43, 49, 57, 62, 69, 78],
            [17, 15, 21, 28, 21, 25, 31, 22, 24],
            [16, 10, 6, 8, 11, 20, 17, 13, 8],
            [17, 25, 32, 27, 34, 25, 23, 17, 9],
            [21, 25, 34, 38, 44, 38, 40, 37, 45],
            [17, 15, 12, 5, 13, 7, 11, 4, 9],
            [15, 6, 11, 5, 9, 16, 7, 10, 15],
          ],
          [
            [29, 24, 10, 23, 10, 19, 30, 36, 25],
            [28, 41, 51, 41, 51, 54, 61, 68, 55],
            [30, 37, 34, 42, 53, 56, 69, 66, 74],
            [31, 44, 33, 25, 22, 30, 19, 9, 18],
            [30, 26, 36, 34, 24, 18, 29, 23, 31],
            [32, 18, 32, 22, 14, 23, 18, 32, 36],
            [33, 42, 31, 38, 23, 10, 15, 23, 17],
            [33, 47, 33, 23, 11, 14, 20, 8, 20],
          ],
          [
            [52, 41, 21, 41, 18, 27, 52, 39, 18],
            [50, 45, 22, 35, 9, 31, 22, 33, 30],
            [49, 45, 62, 92, 103, 126, 140, 132, 143],
            [50, 21, 23, 25, 41, 51, 53, 62, 64],
            [49, 29, 45, 42, 59, 70, 100, 75, 67],
            [50, 39, 35, 40, 16, 42, 44, 58, 68],
            [51, 63, 66, 51, 34, 9, 18, 43, 48],
            [52, 76, 50, 75, 105, 122, 140, 125, 96],
          ],
          [
            [67, 73, 41, 82, 85, 43, 57, 60, 72],
            [67, 54, 99, 134, 95, 107, 123, 146, 114],
            [68, 89, 48, 67, 59, 45, 76, 96, 135],
            [69, 66, 43, 48, 45, 78, 87, 47, 65],
            [66, 25, 38, 61, 64, 46, 28, 55, 13],
            [70, 39, 81, 51, 44, 65, 99, 72, 115],
            [65, 23, 68, 105, 62, 68, 104, 135, 123],
            [71, 26, 30, 38, 46, 11, 46, 34, 64],
          ],
          [
            [111, 31, 96, 18, 54, 70, 142, 103, 56],
            [113, 175, 136, 98, 70, 90, 41, 108, 161],
            [109, 56, 134, 68, 91, 41, 96, 103, 156],
            [110, 118, 171, 140, 183, 165, 170, 226, 249],
            [109, 175, 241, 238, 313, 392, 418, 408, 404],
            [108, 83, 156, 173, 248, 230, 244, 257, 239],
            [108, 88, 64, 66, 116, 183, 149, 67, 151],
            [110, 69, 102, 108, 49, 115, 200, 268, 348],
          ],
          [
            [6, 18, 9, 27, 9, 3, 12, 4, 8],
            [4, 2, 6, 3, 1, 4, 12, 6, 2],
            [5, 15, 30, 10, 20, 5, 15, 30, 10],
            [5, 15, 30, 10, 5, 20, 10, 30, 15],
            [6, 18, 9, 27, 9, 18, 6, 12, 4],
            [2, 1, 4, 12, 3, 9, 18, 6, 12],
            [3, 6, 24, 12, 4, 8, 32, 16, 4],
            [5, 20, 10, 30, 15, 5, 10, 30, 15],
          ],
          [
            [4, 20, 40, 10, 30, 6, 12, 36, 9],
            [4, 8, 32, 16, 48, 24, 12, 36, 9],
            [5, 25, 50, 10, 5, 25, 50, 10, 5],
            [2, 4, 20, 10, 50, 25, 5, 20, 10],
            [3, 12, 4, 2, 10, 40, 20, 4, 2],
            [5, 25, 50, 10, 2, 1, 5, 15, 30],
            [6, 30, 15, 45, 9, 36, 18, 54, 27],
            [2, 6, 30, 10, 20, 4, 1, 3, 15],
          ],
          [
            [5, 15, 60, 12, 4, 8, 16, 64, 32],
            [6, 12, 3, 9, 18, 54, 27, 81, 27],
            [4, 8, 2, 12, 36, 18, 9, 45, 15],
            [6, 36, 12, 3, 15, 5, 30, 60, 10],
            [3, 18, 54, 9, 36, 72, 24, 8, 40],
            [5, 30, 15, 60, 12, 3, 1, 2, 4],
            [5, 20, 40, 8, 48, 16, 32, 8, 48],
            [3, 18, 9, 45, 15, 75, 25, 5, 1],
          ],
          [
            [4, 8, 32, 64, 16, 8, 2, 14, 98],
            [5, 20, 100, 50, 10, 70, 14, 2, 8],
            [4, 28, 56, 8, 40, 80, 16, 8, 56],
            [3, 18, 9, 27, 108, 18, 9, 54, 27],
            [2, 4, 16, 8, 24, 48, 96, 16, 64],
            [5, 20, 10, 2, 8, 40, 120, 20, 80],
            [2, 6, 36, 9, 63, 21, 3, 1, 7],
            [5, 25, 75, 15, 60, 30, 10, 50, 100],
          ],
          [
            [2, 12, 96, 192, 32, 128, 64, 8, 1],
            [6, 48, 192, 96, 24, 120, 40, 20, 10],
            [5, 20, 60, 12, 36, 180, 30, 90, 15],
            [5, 35, 210, 70, 14, 2, 8, 48, 192],
            [5, 10, 80, 160, 20, 140, 70, 10, 60],
            [4, 8, 1, 2, 4, 24, 96, 12, 48],
            [3, 24, 96, 16, 8, 1, 4, 24, 144],
            [3, 12, 96, 192, 48, 8, 32, 128, 16],
          ],
          [
            [2, 8, 32, 256, 512, 128, 384, 48, 96],
            [4, 12, 6, 30, 240, 480, 96, 32, 4],
            [5, 15, 60, 12, 6, 30, 240, 40, 5],
            [4, 16, 96, 24, 168, 21, 105, 35, 70],
            [4, 24, 96, 48, 240, 40, 200, 600, 75],
            [4, 16, 64, 256, 128, 16, 64, 256, 128],
            [5, 25, 175, 525, 75, 375, 125, 250, 500],
            [4, 12, 6, 30, 150, 300, 100, 600, 200],
          ],
          [
            [1, 3, 6, 8, 11, 13, 16, 18, 21],
            [3, 5, 8, 10, 13, 15, 18, 20, 23],
            [5, 7, 10, 12, 15, 17, 20, 22, 25],
            [7, 9, 12, 14, 17, 19, 22, 24, 27],
            [9, 11, 14, 16, 19, 21, 24, 26, 29],
            [11, 13, 16, 18, 21, 23, 26, 28, 31],
            [13, 15, 18, 20, 23, 25, 28, 30, 33],
            [15, 17, 20, 22, 25, 27, 30, 32, 35],
          ],
          [
            [8, 13, 11, 16, 14, 19, 17, 22, 20],
            [10, 15, 13, 18, 16, 21, 19, 24, 22],
            [12, 17, 15, 20, 18, 23, 21, 26, 24],
            [14, 19, 17, 22, 20, 25, 23, 28, 26],
            [16, 21, 19, 24, 22, 27, 25, 30, 28],
            [18, 23, 21, 26, 24, 29, 27, 32, 30],
            [20, 25, 23, 28, 26, 31, 29, 34, 32],
            [22, 27, 25, 30, 28, 33, 31, 36, 34],
          ],
          [
            [6, 9, 15, 18, 24, 27, 33, 36, 42],
            [8, 11, 17, 20, 26, 29, 35, 38, 44],
            [10, 13, 19, 22, 28, 31, 37, 40, 46],
            [12, 15, 21, 24, 30, 33, 39, 42, 48],
            [14, 17, 23, 26, 32, 35, 41, 44, 50],
            [16, 19, 25, 28, 34, 37, 43, 46, 52],
            [18, 21, 27, 30, 36, 39, 45, 48, 54],
            [20, 23, 29, 32, 38, 41, 47, 50, 56],
          ],
          [
            [20, 16, 23, 19, 26, 22, 29, 25, 32],
            [22, 18, 25, 21, 28, 24, 31, 27, 34],
            [24, 20, 27, 23, 30, 26, 33, 29, 36],
            [26, 22, 29, 25, 32, 28, 35, 31, 38],
            [28, 24, 31, 27, 34, 30, 37, 33, 40],
            [30, 26, 33, 29, 36, 32, 39, 35, 42],
            [32, 28, 35, 31, 38, 34, 41, 37, 44],
            [34, 30, 37, 33, 40, 36, 43, 39, 46],
          ],
          [
            [14, 22, 17, 25, 20, 28, 23, 31, 26],
            [16, 24, 19, 27, 22, 30, 25, 33, 28],
            [18, 26, 21, 29, 24, 32, 27, 35, 30],
            [20, 28, 23, 31, 26, 34, 29, 37, 32],
            [22, 30, 25, 33, 28, 36, 31, 39, 34],
            [24, 32, 27, 35, 30, 38, 33, 41, 36],
            [26, 34, 29, 37, 32, 40, 35, 43, 38],
            [28, 36, 31, 39, 34, 42, 37, 45, 40],
          ],
          [
            [60, 51, 55, 46, 50, 41, 45, 36, 40],
            [62, 53, 57, 48, 52, 43, 47, 38, 42],
            [64, 55, 59, 50, 54, 45, 49, 40, 44],
            [66, 57, 61, 52, 56, 47, 51, 42, 46],
            [68, 59, 63, 54, 58, 49, 53, 44, 48],
            [70, 61, 65, 56, 60, 51, 55, 46, 50],
            [72, 63, 67, 58, 62, 53, 57, 48, 52],
            [74, 65, 69, 60, 64, 55, 59, 50, 54],
          ],
          [
            [1, 2, 4, 7, 11, 16, 22, 29, 37],
            [3, 4, 6, 9, 13, 18, 24, 31, 39],
            [5, 6, 8, 11, 15, 20, 26, 33, 41],
            [7, 8, 10, 13, 17, 22, 28, 35, 43],
            [9, 10, 12, 15, 19, 24, 30, 37, 45],
            [11, 12, 14, 17, 21, 26, 32, 39, 47],
            [13, 14, 16, 19, 23, 28, 34, 41, 49],
            [15, 16, 18, 21, 25, 30, 36, 43, 51],
          ],
          [
            [90, 88, 84, 78, 70, 60, 48, 34, 18],
            [95, 93, 89, 83, 75, 65, 53, 39, 23],
            [100, 98, 94, 88, 80, 70, 58, 44, 28],
            [105, 103, 99, 93, 85, 75, 63, 49, 33],
            [110, 108, 104, 98, 90, 80, 68, 54, 38],
            [115, 113, 109, 103, 95, 85, 73, 59, 43],
            [120, 118, 114, 108, 100, 90, 78, 64, 48],
            [125, 123, 119, 113, 105, 95, 83, 69, 53],
          ],
          [
            [1, 2, 3, 5, 8, 13, 21, 34, 55],
            [1, 3, 4, 7, 11, 18, 29, 47, 76],
            [1, 4, 5, 9, 14, 23, 37, 60, 97],
            [2, 5, 7, 12, 19, 31, 50, 81, 131],
            [2, 6, 8, 14, 22, 36, 58, 94, 152],
            [2, 7, 9, 16, 25, 41, 66, 107, 173],
            [3, 8, 11, 19, 30, 49, 79, 128, 207],
            [3, 9, 12, 21, 33, 54, 87, 141, 228],
          ],
          [
            [1, 4, 9, 16, 25, 36, 49, 64, 81],
            [4, 9, 16, 25, 36, 49, 64, 81, 100],
            [9, 16, 25, 36, 49, 64, 81, 100, 121],
            [16, 25, 36, 49, 64, 81, 100, 121, 144],
            [25, 36, 49, 64, 81, 100, 121, 144, 169],
            [36, 49, 64, 81, 100, 121, 144, 169, 196],
            [49, 64, 81, 100, 121, 144, 169, 196, 225],
            [64, 81, 100, 121, 144, 169, 196, 225, 256],
          ],
          [
            [1, 3, 7, 15, 31, 63, 127, 255, 511],
            [2, 5, 11, 23, 47, 95, 191, 383, 767],
            [3, 7, 15, 31, 63, 127, 255, 511, 1023],
            [4, 9, 19, 39, 79, 159, 319, 639, 1279],
            [5, 11, 23, 47, 95, 191, 383, 767, 1535],
            [6, 13, 27, 55, 111, 223, 447, 895, 1791],
            [7, 15, 31, 63, 127, 255, 511, 1023, 2047],
            [8, 17, 35, 71, 143, 287, 575, 1151, 2303],
          ],
          [
            [94, 88, 29, 27, 20, 11, 4, 6, 10],
            [76, 19, 23, 15, 11, 8, 10, 9, 10],
            [18, 25, 16, 14, 12, 8, 11, 10, 3],
            [73, 24, 16, 13, 11, 6, 8, 14, 13],
            [66, 23, 17, 13, 12, 7, 10, 8, 9],
            [73, 15, 16, 13, 11, 6, 8, 14, 13],
            [84, 41, 17, 13, 12, 7, 10, 8, 9],
            [40, 26, 12, 11, 5, 7, 12, 10, 4],
          ],
        ],
        [
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 14, 15, 16,
          17, 18, 19, 20, 21, 22, 23, 24, 25,
        ],
      ],
      {
        land: "9543e304ee01",
        phone: "1ae2fe742450",
        mark: "81172679edd7",
        long: "71b5fc3f9b8c",
        win: "280425d0cefc",
      },
      [
        "4bf71af058dd",
        "4fb88317c600",
        "00e1530237bf",
        "f07bd48ee23c",
        "6732a4d43b6c",
        "1f733674ff92",
        "fa0b695cd888",
        "0ce10300bdcc",
        "29d9d2c96460",
        "5f1a3c3643fc",
        "9111d6d7764c",
        "5d06e8970e93",
        "29f7b096e505",
        "dd57469a42ae",
        "ce3903e07c57",
        "e0b144d58501",
        "0bdbf0c16f21",
        "a6f05c8900cd",
        "e262cc32850f",
        "a75dba7b4563",
        "40b94d45967b",
        "d8e44de3417a",
        "bdb08cda6664",
        "65114199ea27",
        "cb9e33400a81",
        "d593b5b7c4ea",
      ],
    ],
    B = (t, e = false) => {
      var i;
      return (
        ((i = document.getElementById("res-" + t)) == null ? undefined : i.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    Gt = {
      grid: '<rect x="3" y="3" width="7" height="7" rx="2" fill="#ff9144"/><rect x="14" y="3" width="7" height="7" rx="2" fill="#ffd031"/><rect x="3" y="14" width="7" height="7" rx="2" fill="#53d68d"/><rect x="14" y="14" width="7" height="7" rx="2" fill="#55cbf5"/>',
      trophy:
        '<path d="M6 5H2q0 8 6 8m10-8h4q0 8-6 8M12 15v4m-5 2h10" stroke-width="2.5"/><path d="M6 2h12q0 13-6 13T6 2Z" fill="#ffcd24"/><path d="M9 5q0 2 1 4" stroke="#fffbea"/>',
      audio:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.6"/>',
      off: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.8"/>',
      help: '<path d="M6.9 7.1C6.9 1 17.4 1 17.4 7.1c0 4-5.4 3.4-5.4 7.6M12 20h.1" stroke-width="3.6"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7" stroke-width="2.8"/>',
      down: '<path d="M6 9l6 6 6-6" stroke-width="2.8"/>',
      exit: '<path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5" stroke-width="2.6"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      star: '<path d="M10.7 2.5q1.3-2.4 2.6 0l2.5 5.1 5.7.8q2.1.3.7 2l-4.4 4.3 1.1 6q.3 2-1.7 1l-5.2-2.8-5.3 2.8q-2 1-1.6-1l1-6-4.3-4.3q-1.4-1.7.7-2l5.7-.8Z" fill="currentColor" stroke="var(--outline,#bf6609)" stroke-width="1.6"/><path d="m4.2 10.5 4.7-.9 2.7-5" stroke="#fffdec" opacity=".94" stroke-width="1.8"/>',
      lamp: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#ffdd3e" stroke="#a95916" stroke-width="1.6"/><path d="M9 11l3 3 3-3" stroke="#e08c1e"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#774519" stroke-width="2.5"/>',
      book: '<path d="M3 5q6-2 9 1 3-3 9-1v15q-5-2-9 0-4-2-9 0z" fill="#55bbfb" stroke="#23569c" stroke-width="1.6"/><path d="M2 3q6-2 10 1 4-3 10-1v14q-6-2-10 .9Q8 15 2 17z" fill="#fffbe6" stroke="#3777b0" stroke-width="1.5"/><path d="M12 4v14M5 7l4 .3M5 10l4 .3m6-3 4-.3m-4 3.3 3-.3" stroke="#bc9765" stroke-width="1.4"/><path d="M15 2v5l2-1 2 1V2Z" stroke="none" fill="#ff7051"/>',
      stop: '<rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="currentColor"/>',
      refresh:
        '<path d="M4 10a8 8 0 0 1 15-3l1 3m0-6v6h-6M20 14a8 8 0 0 1-15 3l-1-3m0 6v-6h6" stroke-width="2.6"/>',
      time: '<circle cx="12" cy="13" r="8.8" fill="#fff9dd"/><path d="M9 2h6m-3 1v1m7 2 2-2m-9 4v5l4 2" stroke-width="2.5"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4.5"/>',
      skip: '<path d="M4 5v14l12-7z" fill="currentColor"/><path d="M20 5v14" stroke-width="3"/>',
      play: '<path d="M6 4v16l14-8z" stroke-width="2.5" fill="currentColor"/>',
    },
    d = (t, e = 22) =>
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' +
      Gt[t] +
      "</svg>",
    l = (t, e, i = "", a = "", r = "") =>
      '<button class="' + i + '" data-act="' + t + '" data-id="' + a + '" ' + r + ">" + e + "</button>",
    Q = (t, e = true) => '<i class="' + (e ? "gold" : "dull") + '">' + d("star", t) + "</i>",
    xt = (t, e = 17) =>
      '<span class="stars" aria-label="' +
      t +
      '颗星">' +
      [1, 2, 3].map((i) => Q(e, t >= i)).join("") +
      "</span>",
    D = (t, e = 0) =>
      Array.from(
        {
          length: t,
        },
        (i, a) => e + a,
      ),
    R = (t) => Math.floor(Math.random() * t),
    W = (t) => {
      let e = [...t];
      for (let i = e.length - 1; i > 0; i--) {
        const a = R(i + 1);
        [e[i], e[a]] = [e[a], e[i]];
      }
      return e;
    },
    V = p("#layer"),
    j = p("#panel"),
    x = p("#fx"),
    K = p("#voice"),
    Mt = p("#game"),
    A = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    Ct = "digitrails.cloud.1";
  let o = {
      active: 0,
      stars: {},
      games: {},
      review: [],
      sound: true,
      best: {},
      tier: "0",
    },
    n = null,
    h = null,
    s,
    q = false,
    U,
    N,
    E = false,
    rt = 0,
    ot = 0,
    m = null;
  try {
    const t = JSON.parse(localStorage.getItem(Ct));
    t != null && t.games && t.stars && t.best && I[t.active] && Array.isArray(t.review) && (o = t);
  } catch {}
  function z() {
    try {
      localStorage.setItem(Ct, JSON.stringify(o));
    } catch {
      Y("当前浏览器无法存档，进度只在本页保留");
    }
  }
  function Y(t, e = 1600) {
    clearTimeout(U);
    p("#tip").textContent = t;
    p("#tip").classList.add("open");
    U = setTimeout(() => p("#tip").classList.remove("open"), e);
  }
  function y(t) {
    var e;
    if (o.sound)
      try {
        x.pause();
        const i = B(t, true);
        x.getAttribute("src") === i && x.readyState ? (x.currentTime = 0) : (x.src = i);
        x.volume = 0.74;
        (e = x.play()) == null || e.catch(() => {});
      } catch {}
  }
  function pt() {
    const t = p("#rule");
    t.setAttribute("aria-pressed", E);
    t.setAttribute("aria-label", I[s.l] + "，" + (E ? "停止朗读" : "听规则"));
    t.classList.toggle("long", I[s.l].length > 5);
    t.innerHTML = "<span>" + I[s.l] + "</span>" + d(E ? "stop" : "audio", 19);
  }
  function L() {
    rt++;
    K.pause();
    E = false;
    s && pt();
  }
  function Rt() {
    if (E) {
      L();
      return;
    }
    const t = ++rt;
    E = true;
    pt();
    x.pause();
    K.src = B(Tt[Yt[s.l]], true);
    K.play().catch(() => {
      t === rt && (L(), Y("没能播放，请检查音频文件"));
    });
  }
  K.onended = L;
  function M(t, e, i = "", a = "", r = false) {
    var c;
    L();
    clearTimeout(U);
    p("#tip").classList.remove("open");
    V.hidden && (N = document.activeElement);
    V.hidden = false;
    document.body.classList.add("locked");
    Mt.setAttribute("inert", "");
    j.dataset.hard = +r;
    j.className = a;
    j.innerHTML =
      '<div class="cap"><h2 id="caption">' +
      t +
      "</h2>" +
      (r ? "" : l("close", d("close", 19), "cross", "", 'aria-label="关闭"')) +
      '</div><div class="inside">' +
      e +
      "</div>" +
      (i ? '<div class="actions">' + i + "</div>" : "");
    (c = j.querySelector("button")) == null ||
      c.focus({
        preventScroll: true,
      });
  }
  function S() {
    L();
    V.hidden = true;
    j.innerHTML = "";
    document.body.classList.remove("locked");
    Mt.removeAttribute("inert");
    N != null &&
      N.isConnected &&
      N.focus({
        preventScroll: true,
      });
  }
  function ft() {
    +j.dataset.hard || S();
  }
  function O(t, e, i, a = "ease-out") {
    return A() || !(t != null && t.animate)
      ? null
      : t.animate(e, {
          duration: i,
          easing: a,
        });
  }
  function kt(t, e = 10) {
    if (A() || !(t != null && t.animate)) return;
    const i = t.getBoundingClientRect();
    for (let a = 0; a < e; a++) {
      const r = (Math.PI * 2 * a) / e,
        c = 32 + Math.random() * Math.min(90, i.width + 10),
        f = c * Math.cos(r),
        u = c * Math.sin(r),
        b = document.createElement("span");
      b.className = "spark";
      b.style.left = i.left + i.width / 2 + "px";
      b.style.top = i.top + i.height / 2 + "px";
      b.innerHTML = Q(12 + R(12));
      document.body.appendChild(b);
      O(
        b,
        [
          {
            transform: "scale(.2)",
          },
          {
            transform: "translate(" + f + "px," + u + "px) rotate(70deg)",
            opacity: 1,
            offset: 0.64,
          },
          {
            transform: "translate(" + f * 1.12 + "px," + (u + 22) + "px) scale(.68) rotate(130deg)",
            opacity: 0,
          },
        ],
        650,
      ).onfinish = () => b.remove();
    }
  }
  const P = (t) => Math.floor(t / 6),
    ut = (t = s) => Dt[t.l][t.g],
    It = (t = s) => [t.l, t.g, t.p].join("."),
    T = (t = s) => ut(t).slice(t.p, t.p + 5),
    ct = (t) => ut(t)[t.p + 4];
  function _(t = s) {
    const [e, i, a, r, c] = T(t),
      f = t.l,
      u = P(f),
      b = f < 9 ? 1 : 2,
      w = c - r,
      Z = (w > 0 ? "＋" : "－") + Math.abs(w),
      C = r + " " + Z;
    if (u === 0)
      return [
        "下一颗龙珠是几？",
        "比较相邻的两个数。" +
          a +
          " 到 " +
          r +
          " 是" +
          (w > 0 ? "加" : "减") +
          " " +
          Math.abs(w) +
          "，接下来也要这样算。",
        C + "＝" + c,
      ];
    if (u === 1) {
      const g = String(r).slice(-b);
      return [
        "首尾要接得上哦！",
        "看 " +
          r +
          " 的最后" +
          (b === 1 ? "一" : "两") +
          "位。新数字的开头要和它一样，找以 " +
          g +
          " 开头的数字。",
        r + " 的末尾和 " + c + " 的开头都是 " + g,
      ];
    }
    if (u === 2)
      return [
        C + " ＝ ?",
        "从最后一个数 " + r + " 开始，往" + (w > 0 ? "大" : "小") + "的方向走 " + Math.abs(w) + "。",
        C + "＝" + c,
      ];
    if (u === 3) {
      const g = Math.max(r, c) / Math.min(r, c),
        v = r + (w > 0 ? " × " : " ÷ ") + g;
      return [
        v + " ＝ ?",
        w > 0
          ? "把 " + r + " 看成一份，一共算 " + g + " 份。也可以想想乘法口诀。"
          : "把 " + r + " 平均分成 " + g + " 份，想想 " + g + " 乘几能得到 " + r + "。",
        v + "＝" + c,
      ];
    }
    if (u === 4)
      return [
        "这一回轮到哪一步？",
        "上一步是 " +
          (r > a ? "加 " : "减 ") +
          Math.abs(r - a) +
          "，现在轮到另一种变化。从 " +
          r +
          " 开始算。",
        C + "＝" + c,
      ];
    if (f === 30 || f === 31)
      return [
        "下一步变化多少？",
        "上一次" +
          (f === 30 ? "加" : "减") +
          "了 " +
          Math.abs(r - a) +
          "。下一次要比上一次多" +
          (f === 30 ? "加 1" : "减 2") +
          "。",
        C + "＝" + c,
      ];
    if (f === 32)
      return [
        "把最后两颗加起来！",
        "只看最后两个数。把 " + a + " 和 " + r + " 相加，得到下一颗。",
        a + "＋" + r + "＝" + c,
      ];
    if (f === 33) {
      const g = Math.sqrt(r);
      return [
        "下一个平方数是几？",
        r + " 是 " + g + "×" + g + "。用比 " + g + " 大 1 的数乘它自己。",
        g + 1 + "×" + (g + 1) + "＝" + c,
      ];
    }
    if (f === 34) return ["先翻倍，再加一！", "把 " + r + " 加上它自己，再给结果加 1。", r + "×2＋1＝" + c];
    const st = (String(a) + String(r)).split("").join("＋");
    return [
      "拆开最后两颗的数字！",
      "取 " + a + " 和 " + r + " 两个数，把每一位上的数字都加起来。",
      st + "＝" + c,
    ];
  }
  function St(t) {
    const e = ct(t),
      i = t.l;
    let a = [];
    if (i === 0 && t.g === 0 && t.p === 0 && !o.stars[0] && !n && !h) return [9, 12, 10, 14];
    if (P(i) === 1) {
      const r = String(e).length,
        c = i < 9 ? 1 : 2,
        f = String(e).slice(0, c);
      for (; a.length < 3;) {
        let u = D(r)
          .map(() => 1 + R(9))
          .join("");
        c === 2 && a.length === 0 && (u = f[0] + u.slice(1));
        !a.includes(+u) && !T(t).includes(+u) && u.slice(0, c) !== f && a.push(+u);
      }
    } else {
      const r = new Set(T(t));
      let c = W([1, 2, 3, 5, 10, -1, -2, -3, -5, -10].filter((f) => e >= 30 || Math.abs(f) < 6));
      for (const f of c) e + f >= 0 && !r.has(e + f) && a.length < 3 && a.push(e + f);
      for (let f = 1; a.length < 3; f++) !a.includes(e + f) && !r.has(e + f) && a.push(e + f);
    }
    return W([e, ...a]);
  }
  function lt(t) {
    t.bad = [];
    t.hint = false;
    t.answers = St(t);
  }
  function tt(t, e = R(8), i = 0) {
    let a = {
      l: t,
      g: e,
      p: i,
      miss: 0,
      hints: 0,
      done: false,
    };
    lt(a);
    return a;
  }
  function ht() {
    n = h = null;
    q = false;
    s = o.games[o.active] ?? tt(o.active, 0);
    o.games[o.active] = s;
    z();
    S();
    et();
  }
  function F(t, e = false) {
    if (n || h) return;
    const i = o.games[t];
    (e || (i != null && i.done)) && (o.games[t] = tt(t, i ? (i.g + 1) % 8 : 0));
    o.active = t;
    ht();
    y("touch");
  }
  function qt() {
    let t = l("map", d("grid", 19) + "选关", "cream");
    n &&
      (t = '<span class="cream honey badge">' + d("trophy") + "最高 " + (o.best[n.tier] || 0) + " 分</span>");
    h && (t = l("exit", d("exit", 18) + "返回闯关", "cream"));
    k("#left", t);
    let e = l(
      "audio",
      d(o.sound ? "audio" : "off", 21),
      "cream circle",
      "",
      'aria-label="' + (o.sound ? "关闭音效" : "打开音效") + '" aria-pressed="' + o.sound + '"',
    );
    e += n
      ? l("pause", d("pause", 19), "cream circle", "", 'aria-label="暂停比赛"')
      : l("help", d("help", 21), "cream circle", "", 'aria-label="玩法说明"');
    k("#right", e);
  }
  function Zt() {
    let t = l("map", "第 " + (s.l + 1) + " 关" + d("down", 14), "tag"),
      e = Q(26) + "<b>" + (s.p + Number(s.done)) + "</b><span>/ 5</span>";
    n &&
      ((t = '<span class="timer tag">' + d("time", 19) + '<b id="seconds"></b></span>'),
      (e = d("trophy", 21) + '<b id="score">' + n.points + "</b><small>分</small>"));
    h &&
      ((t = '<span class="tag">再练</span>'),
      (e = Q(23) + "<b>" + h.ok + "</b><span>/ " + h.ids.length + "</span>"));
    k("#level", t);
    k("#stats", '<span class="score">' + e + "</span>");
    pt();
    n && it();
  }
  function Pt() {
    let t;
    n
      ? (t =
          l("pause", d("pause", 18) + "暂停", "creamy") +
          l("skip", d("skip", 18) + "跳过 −5秒", "creamy") +
          l("quit", d("exit", 19) + "退出", "creamy"))
      : h
        ? (t = l("hint", d("lamp") + "提示", "creamy") + l("exit", d("exit", 19) + "结束再练", "creamy"))
        : (t =
            l(s.done ? "record" : "hint", s.done ? d("trophy") + "成绩" : d("lamp", 24) + "提示", "creamy") +
            l("change", d("refresh", 21) + "换一组", "creamy") +
            l(
              "review",
              d("book", 23) + "错题本" + (o.review.length ? "<em>" + o.review.length + "</em>" : ""),
              "creamy",
            ));
    k("#tools", t);
  }
  function dt(t, e = "") {
    p("#speech").className = e;
    k("#speech", "<div>" + t + "</div>");
  }
  function jt() {
    let t = _()[0];
    if (s.done) {
      dt("接龙成功！", "yay");
      return;
    }
    n && n.streak > 1 && (t = "<small>连对 " + n.streak + " 步</small>" + t);
    dt(t, P(s.l) === 2 || P(s.l) === 3 ? "math" : "");
  }
  function mt(t, e = "b") {
    return "<" + e + ' class="digit n' + String(t).length + '">' + t + "</" + e + ">";
  }
  function Ft(t, e, i = false) {
    return (
      '<div class="orb' +
      (i ? " slot" : "") +
      '" ' +
      (i ? 'id="target"' : "") +
      '><div class="enamel">' +
      mt(t) +
      "</div></div>"
    );
  }
  function Ht() {
    const t = T().slice();
    s.done || (t[4] = "?");
    p("#row").setAttribute("aria-label", "数字链，" + t.join("、"));
    k("#row", '<div class="rod"></div>' + t.map((e, i) => Ft(e, i, i === 4 && !s.done)).join(""));
  }
  function et() {
    qt();
    Zt();
    Pt();
    jt();
    Ht();
    p("#choices").classList.toggle("completed", s.done);
    s.done
      ? k(
          "#choices",
          l("change", "再玩一组", "pick mini c1") +
            l("record", "查看成绩" + d("trophy"), "pick mini c0") +
            l(s.l === 35 ? "map" : "next", s.l === 35 ? "选关" : "下一关" + d("arrow"), "pick mini c2"),
        )
      : k(
          "#choices",
          s.answers
            .map((t, e) => {
              const i = s.bad.includes(e);
              return l(
                "pick",
                mt(t) + "<i>" + d("close", 17) + "</i>",
                "pick c" + e + (i ? " bad" : ""),
                e,
                'aria-label="选择 ' + t + (i ? "，已排除" : "") + '" ' + (i ? "disabled" : ""),
              );
            })
            .join(""),
        );
    p("#game").classList.toggle("racing", !!n);
  }
  function gt() {
    const t = It();
    o.review.includes(t) || o.review.push(t);
    z();
    !n && !h && Pt();
  }
  function At() {
    s.done ||
      n ||
      (s.hint || (s.hints++, (s.hint = true), gt()),
      y("help"),
      M(
        "小青龙的提示",
        '<div class="clue">' + d("lamp", 49) + "<h3>" + I[s.l] + "</h3><p>" + _()[1] + "</p></div>",
        l("close", "我来试试" + d("arrow", 18), "action green"),
      ));
  }
  function Wt(t, e) {
    s.bad.push(t);
    s.miss++;
    gt();
    y("oops");
    e.classList.add("bad", "wobble");
    e.disabled = true;
    e.setAttribute("aria-label", "数字 " + s.answers[t] + "，已排除");
    O(
      p("#target"),
      [
        {
          transform: "translateX(-3px)",
        },
        {
          transform: "translateX(4px)",
        },
        {
          transform: "translateX(-3px)",
        },
        {
          transform: "none",
        },
      ],
      220,
    );
    n
      ? ((n.streak = 0), (n.until -= 3e3), jt(), Y("再想想，扣 3 秒", 950), it())
      : s.bad.length === 2 && !s.hint
        ? At()
        : Y(P(s.l) === 1 ? "再比一比末尾和开头" : "差一点，再试试", 1100);
  }
  function Kt(t) {
    const e = H(".orb"),
      i = e[1].offsetLeft - e[0].offsetLeft;
    e.forEach((a, r) =>
      O(
        a,
        [
          {
            transform: "translateX(0)",
            opacity: 1,
          },
          {
            transform: "translateX(-" + i + "px)",
            opacity: r ? 1 : 0,
          },
        ],
        245,
        "ease-in-out",
      ),
    );
    setTimeout(t, A() ? 0 : 230);
  }
  function Ot(t, e) {
    if (q || s.done || s.bad.includes(t) || !e || e.disabled) return;
    if (n && G() <= 0) {
      nt();
      return;
    }
    if ((L(), X(), s.answers[t] !== ct(s))) {
      Wt(t, e);
      return;
    }
    q = true;
    clearTimeout(U);
    p("#tip").classList.remove("open");
    const i = !s.hint && !s.bad.length;
    i && (o.review = o.review.filter((v) => v !== It()));
    h && i && h.ok++;
    const a = s,
      r = s.p,
      c = p("#target"),
      f = ct(s),
      u = e.getBoundingClientRect(),
      b = c.getBoundingClientRect(),
      w = b.left + b.width / 2 - u.left - u.width / 2,
      Z = b.top + b.height / 2 - u.top - u.height / 2,
      C = n ? 10 + Math.min(5, n.streak) * 2 : 0;
    n && (n.streak++, (n.points += C), n.got++, (p("#score").textContent = n.points));
    const st = _()[2];
    if (
      (dt((n ? "+" + C + " 分　" : "") + (P(s.l) === 1 ? "首尾接对啦！" : st), "yay"),
      !n &&
        !h &&
        (r === 4
          ? ((s.done = true),
            (s.rank = s.miss + s.hints === 0 ? 3 : s.miss + s.hints < 3 ? 2 : 1),
            (o.stars[s.l] = Math.max(o.stars[s.l] || 0, s.rank)))
          : (s.p++, lt(s)),
        (p("#stats b").textContent = r + 1)),
      z(),
      H(".pick").forEach((v) => (v.disabled = true)),
      !A())
    ) {
      const v = e.cloneNode(true);
      v.classList.add("float");
      v.style.cssText =
        "width:" + u.width + "px;height:" + u.height + "px;left:" + u.left + "px;top:" + u.top + "px";
      document.body.appendChild(v);
      const vt = O(
        v,
        [
          {
            transform: "none",
            opacity: 0.98,
          },
          {
            transform: "translate(" + w * 0.6 + "px," + (Z * 0.55 - 24) + "px) scale(.85)",
            opacity: 0.95,
            offset: 0.6,
          },
          {
            transform: "translate(" + w + "px," + Z + "px) scale(.52)",
            opacity: 0,
          },
        ],
        270,
      );
      vt ? (vt.onfinish = () => v.remove()) : v.remove();
    }
    y("orb" + r);
    setTimeout(
      () => {
        a !== s ||
          (n != null && n.finished) ||
          (c.classList.remove("slot"),
          c.classList.add("bright"),
          (c.querySelector(".enamel").innerHTML = mt(f)),
          kt(c),
          O(
            c,
            [
              {
                transform: "scale(.8)",
              },
              {
                transform: "scale(1.12)",
              },
              {
                transform: "none",
              },
            ],
            270,
          ),
          O(
            p("#host"),
            [
              {
                transform: "translateY(0)",
              },
              {
                transform: "translateY(-10px) rotate(3deg)",
              },
              {
                transform: "none",
              },
            ],
            350,
          ));
      },
      A() ? 0 : 155,
    );
    const g = () => {
      if (!(a !== s || (n != null && n.finished))) {
        if (((q = false), h)) {
          if ((h.pos++, h.pos === h.ids.length)) {
            te();
            return;
          }
          Bt();
          return;
        }
        if (n) {
          if (r === 4) {
            bt();
            return;
          }
          s.p++;
          lt(s);
        }
        if ((et(), s.done)) {
          Vt();
          y("win");
          kt(p(".prize img"), 16);
          return;
        }
        O(
          p("#target"),
          [
            {
              opacity: 0,
              transform: "scale(.7)",
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          180,
        );
      }
    };
    setTimeout(
      () => {
        a !== s || (n != null && n.finished) || (!A() && !h && r < 4 ? Kt(g) : g());
      },
      A() ? 95 : n ? 300 : h ? 690 : r === 4 ? 780 : 550,
    );
  }
  function Vt() {
    const t = s.l,
      e =
        '<div class="prize"><img alt="" src="' +
        B($.win) +
        '">' +
        xt(s.rank, 39) +
        "<h3>" +
        I[t] +
        "</h3><p>" +
        ut().join(" › ") +
        '</p><div class="info">接对 5 步　·　答错 ' +
        s.miss +
        " 次　·　提示 " +
        s.hints +
        " 次</div></div>";
    M(
      Object.keys(o.stars).length === 36
        ? "全部 36 关已通过！"
        : s.rank === 3
          ? "完美接龙！"
          : "第 " + (t + 1) + " 关通过！",
      e,
      l("map", "选关", "action light") +
        l("change", "再玩", "action amber") +
        (t === 35 ? "" : l("next", "下一关" + d("arrow", 18), "action green")),
      "victory",
      true,
    );
  }
  function Ut() {
    ot = P(s.l);
    M(
      "选择关卡",
      '<div id="mapCount"></div><div class="tabs"></div><div class="levels"></div>',
      l("review", d("book", 20) + "错题本", "action light") +
        l("close", "继续接龙", "action green"),
      "map",
    );
    Lt(ot);
  }
  function Lt(t) {
    ot = t;
    k(
      "#mapCount",
      "<span>已通过 <b>" +
        Object.keys(o.stars).length +
        " / 36</b> 关</span><span>" +
        Q(19) +
        " " +
        Object.values(o.stars).reduce((i, a) => i + a, 0) +
        " / 108</span>",
    );
    k(
      ".tabs",
      wt.map((i, a) => l("tab", i, a === t ? "active" : "", a, 'aria-pressed="' + (a === t) + '"')).join(""),
    );
    const e = ["两位数", "三位数", "两位与三位", "三位数", "三位与四位", "四位数"];
    k(
      ".levels",
      D(6, 6 * t)
        .map((i) => {
          const a = o.games[i],
            r = !!(a && !a.done && (a.p || a.hint || a.bad.length));
          let c = I[i];
          t === 2 && (c = ["30 以内", "加减练习", "加减进阶", "加减混合", "进退位", "百位挑战"][i % 6]);
          t === 3 && (c = ["乘除入门", "乘除练习", "口诀运用", "混合运算", "大数乘除", "乘除挑战"][i % 6]);
          return l(
            "go",
            "<span>第 " +
              (i + 1) +
              " 关" +
              (i === o.active ? " · 当前" : "") +
              "</span><strong>" +
              c +
              "</strong>" +
              (t === 1 ? "<small>" + e[i % 6] + "</small>" : "") +
              (r ? "<small>继续接龙 " + a.p + "/5</small>" : xt(o.stars[i] || 0, 15)),
            "entry " + (i === o.active ? "current" : ""),
            i,
          );
        })
        .join(""),
    );
  }
  function Jt() {
    if (s.done || !(s.p || s.bad.length || s.hint)) {
      F(s.l, true);
      return;
    }
    M(
      "换一组数字？",
      '<p class="info">这一关会从第 1 步重新开始，已得到的星星和错题都会保留。</p>',
      l("close", "继续玩", "action light") + l("yes", "换一组", "action green"),
    );
  }
  function $t() {
    M(
      "怎样接龙？",
      '<div class="guide"><p><b>选一个数，接到问号上</b>点下方的数字，或把它拖到问号上。也可以用键盘 A、B、C、D 从左到右选择。点上方卷轴中间的规则可听朗读。</p><p><b>找规律与口算</b>按卷轴上的规则接数。遇到加减、乘除口算，按小青龙给出的算式算出下一颗。</p><p><b>首尾接龙</b>接一位时，23 后面可以接 36。接两位时，123 后面可以接 235。只比较相接处的数字。</p><p><b>每关接对 5 步</b>答错和提示合计 0 次得三星，1～2 次两星，更多得一星。已通关的关卡保留最高星级。答错或看过提示的题会进入错题本，下次独立答对即可移出。</p></div><div class="info">进度保存在当前浏览器。喇叭只控制游戏音效，不影响主动点读。</div>',
      l("close", "知道啦", "action green"),
    );
  }
  function Et(t) {
    let [e, i, a] = t.split(".").map(Number);
    return {
      l: e,
      g: i,
      p: a,
    };
  }
  function _t() {
    let t = o.review.length;
    const e = o.review
        .slice()
        .reverse()
        .map((a) => {
          const r = Et(a),
            c = P(r.l);
          return l(
            "single",
            "<span><small>第 " +
              (r.l + 1) +
              " 关　" +
              I[r.l] +
              "</small><b>" +
              T(r).slice(0, 4).join("　") +
              "　?</b>" +
              (c === 2 || c === 3 ? "<small>" + _(r)[0] + "</small>" : "") +
              "</span>" +
              d("arrow", 19),
            "history",
            a,
          );
        })
        .join(""),
      i =
        '<div class="empty"><img alt="" src="' +
        B($.win) +
        '"><h3>暂时没有错题</h3><p>答错或点过提示的题会自动收在这里。</p></div>';
    M(
      "错题本　<small>" + t + " 题</small>",
      t ? '<p class="info">独立答对就能移出。点一条单独练，也可以随机练一组。</p>' + e : i,
      t
        ? l("practice", "随机再练 " + Math.min(5, t) + " 题" + d("arrow", 18), "action green")
        : l("close", "继续闯关", "action green"),
      "list",
    );
  }
  function yt(t) {
    S();
    h = {
      ids: t,
      ok: 0,
      pos: 0,
    };
    Bt();
    y("touch");
  }
  function Bt() {
    const { l: t, g: e, p: i } = Et(h.ids[h.pos]);
    s = tt(t, e, i);
    et();
  }
  function te() {
    y("win");
    M(
      "再练完成",
      '<div class="prize"><img alt="" src="' +
        B($.win) +
        '"><h3>独立答对 ' +
        h.ok +
        " / " +
        h.ids.length +
        " 题</h3><p>错题本还剩 " +
        o.review.length +
        " 题</p></div>",
      l("exit", "返回闯关", "action light") +
        (o.review.length ? l("practice", "继续再练", "action green") : ""),
      "victory",
      true,
    );
  }
  const zt = (t) => (t === "all" ? "全部主题" : wt[+t]);
  function ee() {
    const t = [...D(6).map(String), "all"];
    M(
      "60 秒限时赛",
      '<div class="form"><label for="tier">挑战范围</label><select id="tier">' +
        t
          .map(
            (i) =>
              '<option value="' + i + '" ' + (o.tier === i ? "selected" : "") + ">" + zt(i) + "</option>",
          )
          .join("") +
        '</select></div><div id="best"></div><div class="guide"><p>选对一次得 10 分，连续答对每步多加 2 分，最多每步 20 分。接完 5 步后会自动换一组。</p><p>答错扣 3 秒，跳过这一组扣 5 秒，连对次数清零。本场错题可在错题本中重练，普通闯关进度会保留。</p></div>',
      l("close", "返回", "action light") + l("begin", "开始挑战" + d("arrow", 18), "action green"),
      "contest",
    );
    const e = () => k("#best", d("trophy", 24) + "本机最高 " + (o.best[p("#tier").value] || 0) + " 分");
    p("#tier").onchange = e;
    e();
  }
  function ie() {
    var e;
    const t = ((e = p("#tier")) == null ? undefined : e.value) ?? o.tier;
    o.tier = t;
    z();
    S();
    n = {
      tier: t,
      until: performance.now() + 6e4,
      streak: 0,
      points: 0,
      got: 0,
      last: 61,
      paused: false,
      finished: false,
      deck: [],
    };
    bt();
    n.clock = setInterval(it, 75);
    y("begin");
  }
  function bt() {
    if (!n || n.finished) return;
    if (G() <= 0) {
      nt();
      return;
    }
    n.deck.length || (n.deck = W(n.tier === "all" ? D(36) : D(6, 6 * Number(n.tier))));
    let t = n.deck.pop(),
      e = R(8);
    t === s.l && e === s.g && (e = (e + 1) % 8);
    s = tt(t, e);
    et();
  }
  function G() {
    return n ? (n.paused ? n.remain : Math.max(0, n.until - performance.now())) : 0;
  }
  function it() {
    if (!n || n.paused || n.finished) return;
    const t = Math.ceil(G() / 1e3);
    if (
      (p("#seconds") && ((p("#seconds").textContent = t + "s"), p(".timer").classList.toggle("red", t <= 10)),
      t === 0)
    ) {
      nt();
      return;
    }
    t <= 5 && t !== n.last && y("tick");
    n.last = t;
  }
  function nt() {
    if (!n || n.finished) return;
    n.finished = true;
    q = false;
    clearInterval(n.clock);
    X();
    const t = o.best[n.tier] || 0;
    o.best[n.tier] = Math.max(t, n.points);
    z();
    y("end");
    M(
      t < n.points ? "刷新纪录！" : "时间到！",
      '<div class="prize"><img alt="" src="' +
        B($.win) +
        '"><h3>' +
        n.points +
        " 分</h3><p>" +
        zt(n.tier) +
        " · 接对 " +
        n.got +
        ' 步</p><div class="info">本机最高 ' +
        o.best[n.tier] +
        " 分</div></div>",
      l("exit", "回到闯关", "action light") + l("begin", "再赛一次", "action green"),
      "victory",
      true,
    );
  }
  function J(t = false) {
    if (!(!n || n.finished || n.paused)) {
      if (G() <= 0) {
        nt();
        return;
      }
      n.remain = G();
      n.paused = true;
      X();
      M(
        t ? "退出限时赛？" : "已暂停",
        '<div class="paused"><h3>还剩 ' +
          Math.ceil(n.remain / 1e3) +
          " 秒</h3><p>当前 " +
          n.points +
          " 分　·　接对 " +
          n.got +
          ' 步</p><p class="info">中途退出不会更新最高分。</p></div>',
        l("exit", "退出比赛", "action light") + l("resume", d("play", 15) + "继续挑战", "action green"),
        "contest",
        true,
      );
    }
  }
  function ne() {
    S();
    n.until = performance.now() + n.remain;
    n.paused = false;
    it();
  }
  function se() {
    n.streak = 0;
    n.until -= 5e3;
    gt();
    bt();
    n.finished || y("oops");
  }
  function ae() {
    n && clearInterval(n.clock);
    ht();
    y("touch");
  }
  function X() {
    var t;
    m != null && m.ghost && m.ghost.remove();
    m = null;
    (t = p("#target")) == null || t.classList.remove("hover");
  }
  function Xt(t, e) {
    var a;
    const i = (a = p("#target")) == null ? undefined : a.getBoundingClientRect();
    return i && t >= i.left - 15 && t <= i.right + 15 && e >= i.top - 15 && e <= i.bottom + 15;
  }
  let Nt = 0;
  document.addEventListener("pointerdown", (t) => {
    var i;
    const e = t.target.closest("[data-act=pick]");
    !e ||
      q ||
      e.disabled ||
      t.button !== 0 ||
      !t.isPrimary ||
      !V.hidden ||
      ((m = {
        el: e,
        x: t.clientX,
        y: t.clientY,
        id: t.pointerId,
      }),
      (i = e.setPointerCapture) == null || i.call(e, t.pointerId));
  });
  document.addEventListener("pointermove", (t) => {
    var a;
    if (!m || m.id !== t.pointerId) return;
    const e = t.clientX,
      i = t.clientY;
    if (!m.ghost) {
      if (Math.hypot(e - m.x, i - m.y) < 9) return;
      const r = m.el.cloneNode(true);
      r.classList.add("ghost");
      r.setAttribute("aria-hidden", true);
      r.tabIndex = -1;
      document.body.appendChild(r);
      m.ghost = r;
    }
    m.ghost.style.transform = "translate(-50%,-50%) translate(" + e + "px," + i + "px)";
    (a = p("#target")) == null || a.classList.toggle("hover", !!Xt(e, i));
  });
  document.addEventListener("pointerup", (t) => {
    if ((m == null ? undefined : m.id) !== t.pointerId) return;
    const { ghost: e, el: i } = m;
    X();
    e && ((Nt = performance.now() + 260), Xt(t.clientX, t.clientY) && Ot(Number(i.dataset.id), i));
  });
  document.addEventListener("pointercancel", X);
  const at = {
    map: Ut,
    tab: (t) => Lt(+t),
    go: (t) => F(+t),
    next: () => F(s.l + 1),
    change: Jt,
    yes: () => F(s.l, true),
    pick: (t, e) => Ot(+t, e),
    record: Vt,
    listen: Rt,
    help: $t,
    hint: At,
    review: _t,
    practice: () => yt(W(o.review).slice(0, 5)),
    single: (t) => yt([t]),
    close: ft,
    pause: () => J(false),
    resume: ne,
    quit: () => J(true),
    skip: se,
    exit: ae,
    audio() {
      o.sound = !o.sound;
      z();
      qt();
      o.sound ? y("touch") : x.pause();
      Y(o.sound ? "游戏音效已开启" : "已关闭音效，仍可点读规则");
    },
  };
  document.addEventListener("click", (t) => {
    var i;
    if (q || (m != null && m.ghost)) return;
    if (t.target === V) {
      ft();
      return;
    }
    const e = t.target.closest("[data-act]");
    !e ||
      e.disabled ||
      (!V.hidden && !j.contains(e)) ||
      (e.dataset.act === "pick" && performance.now() < Nt && t.detail) ||
      (i = at[e.dataset.act]) == null ||
      i.call(at, e.dataset.id, e);
  });
  document.addEventListener("keydown", (t) => {
    var e, i;
    if (!(t.repeat || q)) {
      if (!V.hidden) {
        if ((t.key === "Escape" && ft(), t.key === "Tab")) {
          const a = H("#panel button:not(:disabled),#panel select"),
            r = a[0],
            c = a[a.length - 1];
          document.activeElement === (t.shiftKey ? r : c) &&
            (t.preventDefault(), (e = t.shiftKey ? c : r) == null || e.focus());
        }
        return;
      }
      if (t.key === "Escape" && n) {
        J();
        return;
      }
      !t.ctrlKey &&
        !t.metaKey &&
        !t.altKey &&
        /^[abcd]$/i.test(t.key) &&
        ((i = H("[data-act=pick]")["abcd".indexOf(t.key.toLowerCase())]) == null || i.click());
    }
  });
  function Qt() {
    L();
    X();
    x.pause();
    n && J();
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && Qt();
  });
  window.addEventListener("pagehide", Qt);
  ht();
})();
