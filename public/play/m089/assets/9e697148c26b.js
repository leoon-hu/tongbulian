(() => {
  const At = {
      calc: [
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算三个加法，再看看减法能不能对上。",
          options: ["9−3", "7−2", "8−2", "3+3", "2+4", "1+5"],
          answer: 1,
          why: "7−2＝5，其余五个算式都等于6。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "给每个算式找一个结果相同的伙伴。",
          options: ["4+3", "11−3", "10−2", "5+3", "2+6", "9−1"],
          answer: 0,
          why: "4+3＝7，其余五个算式都等于8。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "加上几就多几，减去几就少几。",
          options: ["11−4", "1+6", "3+4", "12−4", "2+5", "9−2"],
          answer: 3,
          why: "12−4＝8，其余五个算式都等于7。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "看看哪些算式刚好能凑成十。",
          options: ["5+5", "16−6", "15−4", "8+2", "3+7", "13−3"],
          answer: 2,
          why: "15−4＝11，其余五个算式都等于10。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算减法，再看看加法的结果。",
          options: ["13−4", "3+6", "2+7", "4+6", "10−1", "14−5"],
          answer: 3,
          why: "4+6＝10，其余五个算式都等于9。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "加法先凑十，再加剩下的数。",
          options: ["20−7", "6+7", "8+5", "15−2", "9+3", "17−4"],
          answer: 4,
          why: "9+3＝12，其余五个算式都等于13。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "十几减几，可以先减个位。",
          options: ["14−3", "15−5", "3+8", "16−5", "5+6", "4+7"],
          answer: 1,
          why: "15−5＝10，其余五个算式都等于11。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算两个相同的数相加的算式。",
          options: ["19−5", "7+7", "20−6", "9+5", "6+8", "18−3"],
          answer: 5,
          why: "18−3＝15，其余五个算式都等于14。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先记下减法的结果，再比一比加法。",
          options: ["9+4", "7+5", "3+9", "18−6", "17−5", "15−3"],
          answer: 0,
          why: "9+4＝13，其余五个算式都等于12。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先凑十，别漏掉还要加的数。",
          options: ["17−2", "8+7", "9+7", "16−1", "20−5", "6+9"],
          answer: 2,
          why: "9+7＝16，其余五个算式都等于15。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "哪些算式的结果刚好是整十数？",
          options: ["14+7", "7+13", "29−9", "23−3", "12+8", "26−6"],
          answer: 0,
          why: "14+7＝21，其余五个算式都等于20。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "看看个位相加能不能凑十。",
          options: ["22+8", "14+16", "34−4", "38−8", "37−6", "18+12"],
          answer: 4,
          why: "37−6＝31，其余五个算式都等于30。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "减9时，可以先减10再加1。",
          options: ["32−9", "12+12", "15+9", "42−18", "16+8", "31−7"],
          answer: 0,
          why: "32−9＝23，其余五个算式都等于24。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先比较各个算式结果的个位。",
          options: ["40−4", "45−9", "17+19", "52−16", "28+8", "18+17"],
          answer: 5,
          why: "18+17＝35，其余五个算式都等于36。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算整十数加减，记住结果再比较。",
          options: ["50−5", "38+7", "59−13", "26+19", "20+25", "60−15"],
          answer: 2,
          why: "59−13＝46，其余五个算式都等于45。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算几个减法，再看看加法。",
          options: ["31+19", "28+21", "62−12", "85−35", "24+26", "70−20"],
          answer: 1,
          why: "28+21＝49，其余五个算式都等于50。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "减两位数，可以先减整十再减个位。",
          options: ["27+15", "23+19", "16+26", "56−14", "65−22", "70−28"],
          answer: 4,
          why: "65−22＝43，其余五个算式都等于42。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "个位相加满十，别忘了向十位进1。",
          options: ["72−9", "46+17", "32+31", "26+36", "80−17", "91−28"],
          answer: 3,
          why: "26+36＝62，其余五个算式都等于63。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "个位不够减，向十位借1后要记得扣掉。",
          options: ["31+27", "34+24", "82−24", "29+29", "75−17", "94−26"],
          answer: 5,
          why: "94−26＝68，其余五个算式都等于58。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "个位相同，十位也一样吗？",
          options: ["90−18", "48+34", "36+36", "84−12", "95−23", "27+45"],
          answer: 1,
          why: "48+34＝82，其余五个算式都等于72。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先做加法，再用乘法口诀比较。",
          options: ["4+8", "6×2", "3×4", "5+7", "3×5", "10+2"],
          answer: 4,
          why: "3×5＝15，其余五个算式都等于12。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "想一想，除数乘几等于被除数？",
          options: ["48÷6", "16÷2", "24÷3", "3×3", "32÷4", "2×4"],
          answer: 3,
          why: "3×3＝9，其余五个算式都等于8。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "把每个积和几个减法的差比一比。",
          options: ["21−3", "26−8", "4×4", "9×2", "3×6", "23−5"],
          answer: 2,
          why: "4×4＝16，其余五个算式都等于18。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先用口诀算出商，再算减法。",
          options: ["12−6", "35÷5", "15−8", "21÷3", "49÷7", "13−6"],
          answer: 0,
          why: "12−6＝6，其余五个算式都等于7。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先算出两个积，再比较加减法。",
          options: ["13+11", "3×8", "19+5", "37−14", "4×6", "39−15"],
          answer: 3,
          why: "37−14＝23，其余五个算式都等于24。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "用商乘除数，看看能不能还原被除数。",
          options: ["81÷9", "54÷6", "17−8", "27÷3", "72÷8", "16−8"],
          answer: 5,
          why: "16−8＝8，其余五个算式都等于9。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "减法算好后，把差和减数加起来验算。",
          options: ["4×9", "53−17", "60−26", "6×6", "24+12", "15+21"],
          answer: 2,
          why: "60−26＝34，其余五个算式都等于36。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "试着用同一个数乘每个除数。",
          options: ["54÷9", "28÷4", "48÷8", "42÷7", "12÷2", "18÷3"],
          answer: 1,
          why: "28÷4＝7，其余五个算式都等于6。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "先比较和与差，再看每个积。",
          options: ["17+31", "61−13", "6×8", "29+19", "5×9", "65−17"],
          answer: 4,
          why: "5×9＝45，其余五个算式都等于48。",
        },
        {
          prompt: "哪个算式的结果不同？",
          hint: "两个积很接近，分别和加法的结果比。",
          options: ["83−27", "90−34", "28+28", "7×8", "39+17", "6×9"],
          answer: 5,
          why: "6×9＝54，其余五个算式都等于56。",
        },
      ],
      seq: [
        {
          prompt: "每次加1，哪行有错？",
          hint: "从左往右数，下一个数应多1。",
          options: [
            [3, 4, 5, 7],
            [8, 9, 10, 11],
            [1, 2, 3, 4],
            [5, 6, 7, 8],
          ],
          answer: 0,
          why: "以3开头的这行，5+1＝6，7应改为6。",
        },
        {
          prompt: "每次减1，哪行有错？",
          hint: "从左往右倒着数，一个也别跳过。",
          options: [
            [10, 9, 8, 7],
            [13, 12, 11, 10],
            [8, 7, 6, 4],
            [6, 5, 4, 3],
          ],
          answer: 2,
          why: "以8开头的这行，6−1＝5，4应改为5。",
        },
        {
          prompt: "每次加2，哪行有错？",
          hint: "每一步都往前跳两格。",
          options: [
            [2, 4, 7, 8],
            [1, 3, 5, 7],
            [7, 9, 11, 13],
            [4, 6, 8, 10],
          ],
          answer: 0,
          why: "以2开头的这行，4+2＝6，7应改为6。",
        },
        {
          prompt: "每次减2，哪行有错？",
          hint: "用前一个数减后一个数，差应为2。",
          options: [
            [10, 8, 6, 4],
            [13, 10, 9, 7],
            [8, 6, 4, 2],
            [17, 15, 13, 11],
          ],
          answer: 1,
          why: "以13开头的这行，13−2＝11，10应改为11。",
        },
        {
          prompt: "每次加3，哪行有错？",
          hint: "每一步都多3，逐对检查。",
          options: [
            [6, 9, 12, 15],
            [9, 12, 15, 18],
            [5, 8, 10, 14],
            [3, 6, 9, 12],
          ],
          answer: 2,
          why: "以5开头的这行，8+3＝11，10应改为11。",
        },
        {
          prompt: "每次加5，哪行有错？",
          hint: "加5后，个位会在两个数字之间交替。",
          options: [
            [2, 7, 12, 17],
            [4, 10, 14, 19],
            [0, 5, 10, 15],
            [5, 10, 15, 20],
          ],
          answer: 1,
          why: "以4开头的这行，4+5＝9，10应改为9。",
        },
        {
          prompt: "每次减3，哪行有错？",
          hint: "从第一个数开始，连续减三次3。",
          options: [
            [20, 17, 14, 12],
            [15, 12, 9, 6],
            [11, 8, 5, 2],
            [18, 15, 12, 9],
          ],
          answer: 0,
          why: "以20开头的这行，14−3＝11，12应改为11。",
        },
        {
          prompt: "每次加4，哪行有错？",
          hint: "两次加2，就等于加一次4。",
          options: [
            [8, 12, 16, 20],
            [2, 6, 10, 14],
            [5, 9, 13, 17],
            [3, 6, 11, 15],
          ],
          answer: 3,
          why: "以3开头的这行，3+4＝7，6应改为7。",
        },
        {
          prompt: "每次减5，哪行有错？",
          hint: "每减两次5，就会少10。",
          options: [
            [25, 20, 15, 10],
            [23, 18, 14, 8],
            [17, 12, 7, 2],
            [20, 15, 10, 5],
          ],
          answer: 1,
          why: "以23开头的这行，18−5＝13，14应改为13。",
        },
        {
          prompt: "每次加10，哪行有错？",
          hint: "十位每次多1，个位保持不变。",
          options: [
            [36, 46, 56, 66],
            [12, 22, 32, 42],
            [24, 34, 44, 54],
            [18, 28, 38, 47],
          ],
          answer: 3,
          why: "以18开头的这行，38+10＝48，47应改为48。",
        },
        {
          prompt: "每次加6，哪行有错？",
          hint: "先加5，再加1，注意进位。",
          options: [
            [9, 15, 22, 27],
            [15, 21, 27, 33],
            [13, 19, 25, 31],
            [7, 13, 19, 25],
          ],
          answer: 0,
          why: "以9开头的这行，15+6＝21，22应改为21。",
        },
        {
          prompt: "每次减8，哪行有错？",
          hint: "减8就是先减10，再加2。",
          options: [
            [62, 54, 46, 38],
            [51, 41, 35, 27],
            [58, 50, 42, 34],
            [45, 37, 29, 21],
          ],
          answer: 1,
          why: "以51开头的这行，51−8＝43，41应改为43。",
        },
        {
          prompt: "每次加9，哪行有错？",
          hint: "加9就是先加10，再减1。",
          options: [
            [42, 51, 60, 69],
            [31, 40, 49, 58],
            [34, 43, 52, 62],
            [25, 34, 43, 52],
          ],
          answer: 2,
          why: "以34开头的这行，52+9＝61，62应改为61。",
        },
        {
          prompt: "每次减12，哪行有错？",
          hint: "先减10，再减2。",
          options: [
            [88, 76, 64, 52],
            [72, 60, 48, 36],
            [65, 53, 41, 29],
            [93, 81, 71, 57],
          ],
          answer: 3,
          why: "以93开头的这行，81−12＝69，71应改为69。",
        },
        {
          prompt: "每次加15，哪行有错？",
          hint: "每加两次15，就会多30。",
          options: [
            [35, 50, 65, 80],
            [26, 41, 56, 71],
            [49, 59, 79, 94],
            [13, 28, 43, 58],
          ],
          answer: 2,
          why: "以49开头的这行，49+15＝64，59应改为64。",
        },
        {
          prompt: "每次减11，哪行有错？",
          hint: "减去一个十和一个一。",
          options: [
            [95, 84, 73, 62],
            [67, 56, 45, 34],
            [82, 71, 60, 49],
            [74, 63, 53, 41],
          ],
          answer: 3,
          why: "以74开头的这行，63−11＝52，53应改为52。",
        },
        {
          prompt: "每次乘2，哪行有错？",
          hint: "每一步都把前一个数和自己相加。",
          options: [
            [3, 6, 12, 22],
            [2, 4, 8, 16],
            [4, 8, 16, 32],
            [7, 14, 28, 56],
          ],
          answer: 0,
          why: "以3开头的这行，12×2＝24，22应改为24。",
        },
        {
          prompt: "每次除以2，哪行有错？",
          hint: "倒着看，每个数都应变成原来的2倍。",
          options: [
            [64, 32, 16, 8],
            [40, 20, 10, 5],
            [16, 8, 4, 2],
            [48, 24, 14, 6],
          ],
          answer: 3,
          why: "以48开头的这行，24÷2＝12，14应改为12。",
        },
        {
          prompt: "连乘两次2再加3，哪行有错？",
          hint: "先翻倍，再翻倍，最后一步才加3。",
          options: [
            [11, 22, 44, 47],
            [12, 26, 48, 51],
            [9, 18, 36, 39],
            [6, 12, 24, 27],
          ],
          answer: 1,
          why: "以12开头的这行，12×2＝24，26应改为24。",
        },
        {
          prompt: "连除两次2再减3，哪行有错？",
          hint: "前两步都减半，最后一步减去3。",
          options: [
            [80, 40, 20, 17],
            [32, 16, 8, 5],
            [96, 48, 24, 23],
            [56, 28, 14, 11],
          ],
          answer: 2,
          why: "以96开头的这行，24−3＝21，23应改为21。",
        },
        {
          prompt: "依次加1、2、3，哪行有错？",
          hint: "从左往右，每次比上一次多加1。",
          options: [
            [18, 19, 21, 24],
            [13, 14, 16, 19],
            [23, 24, 26, 29],
            [37, 38, 41, 43],
          ],
          answer: 3,
          why: "以37开头的这行，38+2＝40，41应改为40。",
        },
        {
          prompt: "依次减2、4、6，哪行有错？",
          hint: "每一步减去的数比上次多2。",
          options: [
            [38, 36, 32, 28],
            [24, 22, 18, 12],
            [46, 44, 40, 34],
            [61, 59, 55, 49],
          ],
          answer: 0,
          why: "以38开头的这行，32−6＝26，28应改为26。",
        },
        {
          prompt: "加5、减2交替，哪行有错？",
          hint: "先加5，再减2，最后再加5。",
          options: [
            [12, 17, 15, 20],
            [45, 51, 48, 53],
            [36, 41, 39, 44],
            [24, 29, 27, 32],
          ],
          answer: 1,
          why: "以45开头的这行，45+5＝50，51应改为50。",
        },
        {
          prompt: "减6、加3交替，哪行有错？",
          hint: "第一步和第三步做相同的减法。",
          options: [
            [55, 49, 52, 46],
            [49, 43, 46, 40],
            [32, 26, 28, 23],
            [27, 21, 24, 18],
          ],
          answer: 2,
          why: "以32开头的这行，26+3＝29，28应改为29。",
        },
        {
          prompt: "依次加2、4、8，哪行有错？",
          hint: "每次加的数是上次所加数的2倍。",
          options: [
            [54, 56, 60, 68],
            [15, 17, 21, 29],
            [28, 30, 34, 42],
            [73, 75, 79, 85],
          ],
          answer: 3,
          why: "以73开头的这行，79+8＝87，85应改为87。",
        },
        {
          prompt: "依次减9、6、3，哪行有错？",
          hint: "每次比上一次少减3。",
          options: [
            [84, 75, 69, 66],
            [72, 63, 57, 54],
            [63, 53, 48, 45],
            [56, 47, 41, 38],
          ],
          answer: 2,
          why: "以63开头的这行，63−9＝54，53应改为54。",
        },
        {
          prompt: "乘2、加3交替，哪行有错？",
          hint: "先把数翻倍，再加3，最后再翻倍。",
          options: [
            [5, 10, 13, 26],
            [19, 38, 42, 82],
            [14, 28, 31, 62],
            [8, 16, 19, 38],
          ],
          answer: 1,
          why: "以19开头的这行，38+3＝41，42应改为41。",
        },
        {
          prompt: "加4、乘2交替，哪行有错？",
          hint: "第二个数翻倍，才是第三个数。",
          options: [
            [33, 37, 74, 76],
            [7, 11, 22, 26],
            [19, 23, 46, 50],
            [28, 32, 64, 68],
          ],
          answer: 0,
          why: "以33开头的这行，74+4＝78，76应改为78。",
        },
        {
          prompt: "除以2、加4交替，哪行有错？",
          hint: "第二个数先加4，再把和减半。",
          options: [
            [24, 12, 16, 8],
            [88, 44, 46, 24],
            [72, 36, 40, 20],
            [40, 20, 24, 12],
          ],
          answer: 1,
          why: "以88开头的这行，44+4＝48，46应改为48。",
        },
        {
          prompt: "减6、除以2交替，哪行有错？",
          hint: "中间一步减半，首尾两步各减6。",
          options: [
            [94, 86, 44, 38],
            [68, 62, 31, 25],
            [32, 26, 13, 7],
            [46, 40, 20, 14],
          ],
          answer: 0,
          why: "以94开头的这行，94−6＝88，86应改为88。",
        },
      ],
    },
    Pt = {},
    select = (t) => document.querySelector(t),
    U = (t) => Array.from(document.querySelectorAll(t)),
    v = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, n) => n,
      ),
    st = (t) => Pt[t] || "./" + t,
    Ht = {
      grid: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" fill="currentColor" stroke-width=".6"/>',
      number:
        '<path stroke="#fff" stroke-width="5.5" d="m2 9 3-3v13m5-10a3 3 0 1 1 6 1l-6 8h7"/><path stroke="#f7624c" stroke-width="3.3" d="m2 9 3-3v13"/><path stroke="#087ccf" stroke-width="3.3" d="M10 9a3 3 0 1 1 6 1l-6 8h7"/><path stroke="#3ed79f" fill="#87ffd0" stroke-width="1" d="M19 2v5m-2.5-2.5h5"/>',
      shape:
        '<path d="M3 11 9 2l6 9Z" fill="#ff754f" stroke="#fff" stroke-width="1.5"/><circle cx="7" cy="16" r="6" stroke="#fff" fill="#39d9a5" stroke-width="1.5"/><rect x="12" y="10" width="10" height="11" rx="2" fill="#4f9dff" stroke="#fff" stroke-width="1.5"/>',
      seq: '<path d="M3 16 10 7l5 9 6-10" stroke="#fff" stroke-width="2.5"/><g stroke="#fff" stroke-width="1.2"><circle cx="4" cy="16" r="3.2" fill="#59e8ba"/><circle cx="10" cy="7" r="3.2" fill="#ff8843"/><circle cx="15" cy="16" r="3.2" fill="#59e8ba"/><circle cx="21" cy="6" r="3" fill="#ff8843"/></g>',
      pair: '<rect x="2" y="3" width="17" height="15" rx="3" fill="#ff87af" stroke="#fff" stroke-width="1.6"/><rect x="6" y="7" width="16" height="14" rx="2" fill="#76cfff" stroke="#fff" stroke-width="1.6"/><path d="m7 18 5-5 3 3 2-2 4 4v2H7z" fill="#10b995" stroke="none"/><circle cx="17" cy="11" r="2" fill="#ffec74" stroke="none"/>',
      clock:
        '<circle cx="12" cy="13" r="9" stroke="#a35b1b" fill="#ffcf3a" stroke-width="1.5"/><circle cx="12" cy="13" r="6.5" stroke="none" fill="#fff8dd"/><path d="M12 9v4l3 1M10 2h4" stroke="#915114"/>',
      lens: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6" stroke-width="4"/>',
      play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
      loop: '<path d="M3 11a9 9 0 0 1 16-4l1 2M21 4v6h-6M21 13a9 9 0 0 1-16 4l-1-2M3 20v-6h6"/>',
      calc: '<rect x="3" y="2" width="18" height="20" rx="4" fill="#ffac4b"/><rect x="6" y="5" width="12" height="5" rx="2" fill="#fff"/><path stroke="#894122" d="M7 16h4m-2-2v4m5-2h3"/>',
      star: '<path stroke="#de8611" fill="#ffcd21" d="M12 2 15 8.1l6.9 1-5 4.9 1.2 7-6.1-3.3L5.8 21 7 14 2 9.1l6.9-1Z"/><path stroke="#fff8bb" d="m10 9 2-4"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      hint: '<path d="M9 17c0-4-4-5-4-9a7 7 0 0 1 14 0c0 4-4 5-4 9Z" fill="#ffc925" stroke="#ce7d11"/><path d="M8 9q0-3 3-4" stroke="#fffad5"/><path d="M9.5 20h5M11 22h2" stroke="#735441"/>',
      redo: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      ok: '<path d="m4 12 5 5L20 6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      pin: '<path d="M5 22V4q4-3 7 0t8 0v10q-4 3-8 0t-7 0" fill="#fa6c55" stroke="#be4b37"/>',
      swap: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      bin: '<path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v6m4-6v6"/>',
      edit: '<path d="M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      hand: '<path d="m9 13-3-2c-2-1-4 1-2 3l5 6c2 2 8 2 10-1 1-2 1-6 1-8L13 8V4a2 2 0 0 0-4 0z" fill="#fff"/><path d="M5 4H3M17 4h2"/>',
    },
    p = (t) =>
      `<svg class="ic ${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${Ht[t]}</svg>`;
  function g(t, e, n = "", r = "", l = "", c = "") {
    return `<button type="button" data-act="${t}" data-v="${r}" class="${n}" ${l ? 'aria-label="' + l + '"' : ""} ${c}>${e}</button>`;
  }
  const K = ["数字", "算式", "图形", "规律", "双图"],
    R = ["number", "calc", "shape", "seq", "pair"],
    tt = ["入门", "进阶", "挑战"],
    gt = "spot.space.2",
    H = select("#voice"),
    D = select("#fx"),
    V = select("#veil"),
    J = select("article"),
    Ft = select("#stage"),
    k = select("#desk");
  let u = {
    sound: true,
    mode: 0,
    levels: [0, 0, 0, 0, 0],
    won: {},
    review: [],
  };
  var mt;
  try {
    const t = JSON.parse(localStorage.getItem(gt));
    ((mt = t == null ? undefined : t.levels) == null ? undefined : mt.length) === 5 &&
      t.won &&
      Array.isArray(t.review) &&
      (u = t);
  } catch {}
  let a = u.mode,
    s,
    S = "",
    W,
    I = 0,
    vt,
    X,
    et;
  const nt = () => Object.keys(u.won).length;
  function q() {
    try {
      localStorage.setItem(gt, JSON.stringify(u));
    } catch {}
  }
  function rt(t) {
    clearTimeout(X);
    select("output").textContent = t;
    X = setTimeout(() => (select("output").textContent = ""), 1750);
  }
  function j(t) {
    u.sound && (D.pause(), (D.src = st("audio/" + t + ".mp3")), (D.volume = 0.49), D.play().catch(() => {}));
  }
  function x() {
    I++;
    clearTimeout(vt);
    H.onended = H.onerror = null;
    H.pause();
    U(".speaking").forEach((t) => t.classList.remove("speaking"));
  }
  function F(t, e, n = false) {
    const r = e == null ? undefined : e.classList.contains("speaking");
    if ((x(), r || (!n && !u.sound))) return;
    const l = I,
      c = [].concat(t);
    e == null || e.classList.add("speaking");
    const d = () => {
      I === l && (x(), rt("请再点一次喇叭"));
    };
    function i() {
      if (l !== I) return;
      if (!c.length) {
        x();
        return;
      }
      const m = c.shift();
      H.src = st("audio/" + (typeof m == "number" ? "n" + m : m) + ".mp3");
      H.onended = () => {
        l === I && (vt = setTimeout(i, 60));
      };
      H.onerror = d;
      H.play().catch(d);
    }
    i();
  }
  function G(t, e, n) {
    x();
    S = t;
    clearTimeout(X);
    select("output").textContent = "";
    V.hidden &&
      ((W = document.activeElement),
      (select("main").inert = true),
      (V.hidden = false),
      document.body.classList.add("lock"));
    J.innerHTML = g("exit", p("close"), "closeBtn", "", "关闭") + `<h2 id="title">${e}</h2>${n}`;
    J.scrollTop = 0;
    J.focus({
      preventScroll: true,
    });
  }
  function B() {
    x();
    S = "";
    V.hidden = true;
    select("main").inert = false;
    J.innerHTML = "";
    document.body.classList.remove("lock");
    W == null ||
      W.focus({
        preventScroll: true,
      });
  }
  function Q() {
    select(".stars").innerHTML = p("star") + "<b>" + nt() + "</b>";
    select(".stars").setAttribute("aria-label", "我的星星，共 " + nt() + " 颗");
    const t = select("[data-act=sound]");
    t.innerHTML = p(u.sound ? "sound" : "mute");
    t.setAttribute("aria-label", u.sound ? "关闭声音" : "打开声音");
  }
  function Tt() {
    document.body.dataset.mode = a;
    select("nav").innerHTML = K.map((t, e) =>
      g("mode", p(R[e]) + t, "tab", e, "", 'aria-pressed="' + (a === e) + '"'),
    ).join("");
  }
  function Kt() {
    const t = document.createElement("div");
    t.className = "party";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = v(24)
      .map(
        (e) => `<i style="--d:${e * 15}deg;--len:${75 + Math.random() * 106}px;--t:${(e % 6) * 0.023}s"></i>`,
      )
      .join("");
    k.append(t);
    setTimeout(() => t.remove(), 1110);
  }
  const yt = ["circle", "triangle", "square", "rectangle", "star", "heart", "pentagon", "hexagon"],
    N = ["圆形", "三角形", "正方形", "长方形", "五角星", "爱心", "五边形", "六边形"],
    dt = ["#fe7651", "#378bf8", "#ffb325", "#25c09d", "#9a67f5", "#fb558a", "#02aee2", "#f88a27"],
    Dt = [
      '<circle cx="32" cy="32" r="25"/>',
      '<path d="M32 5 60 54H4Z"/>',
      '<rect x="10" y="10" width="44" height="44" rx="1.5"/>',
      '<rect x="4" y="16" width="56" height="32" rx="1.5"/>',
      '<path d="m32 4 8.4 17.7 19.6 2.6-14.2 13.6 3.5 19.6L32 48 14.7 57.5l3.5-19.6L4 24.3l19.6-2.6Z"/>',
      '<path d="M32 57C24 49 4 37 4 22 4 4 25 3 32 17 39 3 60 4 60 22 60 37 40 49 32 57Z"/>',
      '<path d="M32 5 59 25 49 56H15L5 25Z"/>',
      '<path d="M5 32 18.5 9h27L59 32 45.5 55h-27Z"/>',
    ],
    Et = {
      "+": "plus",
      "−": "minus",
      "×": "multiply",
      "÷": "divide",
    };
  function ot(t) {
    const e = /^(\d+)([+−×÷])(\d+)$/.exec(t);
    if (!e)
      return {
        line: [Number(t)],
        value: Number(t),
      };
    const n = +e[1],
      r = +e[3],
      l = {
        "+": n + r,
        "−": n - r,
        "×": n * r,
        "÷": n / r,
      }[e[2]];
    return {
      line: [n, Et[e[2]], r, "equal", l],
      value: l,
    };
  }
  const P = (t) => Math.floor(Math.random() * t);
  function T(t) {
    const e = t.slice();
    for (let n = e.length - 1; n > 0; n--) {
      const r = P(n + 1);
      [e[n], e[r]] = [e[r], e[n]];
    }
    return e;
  }
  function z(t, e, n, r, l, c, d = {}) {
    return {
      prompt: t,
      hint: e,
      why: n,
      options: r,
      targets: [l],
      voice: c,
      ...d,
    };
  }
  function xt(t) {
    const e = T(v(t.options.length));
    t.avoid != null && e[t.avoid] === t.targets[0] && e.push(e.shift());
    const n = {
      ...t,
      targets: t.targets.map((r) => e.indexOf(r)),
      options: e.map((r) => t.options[r]),
    };
    t.base && (n.base = e.map((r) => t.base[r]));
    return n;
  }
  function St(t) {
    if (t < 10) {
      const [o, C] = [
          [6, 9],
          [8, 3],
          [2, 5],
          [7, 1],
          [5, 6],
          [12, 21],
          [18, 13],
          [36, 39],
          [58, 85],
          [69, 96],
        ][t],
        Lt = t < 5 ? 16 : 20;
      return z(
        "找出不一样的数字",
        t < 5 ? "看看数字的弯钩和开口方向。" : "先看十位，再看个位。",
        "找到啦！只有这里是 " + C + "，其余都是 " + o + "。",
        [C, ...Array(Lt - 1).fill(o)],
        0,
        ["digit", C],
      );
    }
    const e = (o) => Math.floor(o / 10) + (o % 10),
      n = [
        ["找出唯一的单数", "个位是 1、3、5、7 或 9。", (o) => o % 2 === 1],
        ["找出唯一的双数", "个位是 0、2、4、6 或 8。", (o) => o % 2 === 0],
        ["哪一个数比 50 小？", "比一比每个数的十位。", (o) => o < 50],
        ["哪个数的个位不是 6？", "从右边第一位开始看。", (o) => o % 10 !== 6],
        ["找出唯一的两位数", "两位数从 10 开始。", (o) => o >= 10],
        ["哪一个数比 70 大？", "70 本身不比 70 大。", (o) => o > 70],
        ["哪个数的十位不是 4？", "40 到 49 的十位都是 4。", (o) => Math.floor(o / 10) !== 4],
        ["找出不是整十的数", "整十数的个位是 0。", (o) => o % 10 !== 0],
        ["找出两个数字相同的数", "比较每个数的十位和个位。", (o) => Math.floor(o / 10) === o % 10],
        ["哪个数的个位是 0？", "整十数的个位都是 0。", (o) => o % 10 === 0],
        ["哪个不是 3 的倍数？", "试试除以 3，看有没有余数。", (o) => o % 3 !== 0],
        ["哪个不是 5 的倍数？", "5 的倍数，个位是 0 或 5。", (o) => o % 5 !== 0],
        ["哪个数的两位之和是 9？", "把每个数的十位和个位相加。", (o) => e(o) === 9],
        ["找出唯一的 4 的倍数", "除以 4，没有余数才算。", (o) => o % 4 === 0],
        ["哪个数的十位比个位大？", "逐个比较左边和右边的数字。", (o) => Math.floor(o / 10) > o % 10],
        ["哪个不是 6 的倍数？", "用六的乘法口诀试一试。", (o) => o % 6 !== 0],
        ["哪个数的两位之和不是 10？", "左右两个数字相加，逐个凑十。", (o) => e(o) !== 10],
        ["找出唯一的 7 的倍数", "想想七的乘法口诀。", (o) => o % 7 === 0],
        ["找出唯一的 9 的倍数", "个位与十位相加，和是 9 的倍数。", (o) => o % 9 === 0],
        ["哪个数同时是 3 和 5 的倍数？", "先找 5 的倍数，再看能否被 3 整除。", (o) => o % 15 === 0],
      ],
      [r, l, c] = n[t - 10],
      d = v(100).filter(
        (o) => ([10, 11, 14].includes(t) || o >= 10) && (t !== 25 || o <= 54) && (t !== 27 || o <= 63),
      ),
      i = T(d.filter(c))[0],
      m = T(d.filter((o) => !c(o))),
      h = m.length >= 15 ? 16 : 9,
      y = i % 10,
      w = Math.floor(i / 10),
      L = (o) => i + " ÷ " + o + " = " + Math.floor(i / o) + (i % o ? " 余 " + (i % o) : ""),
      _ = [
        "只有 " + i + " 是单数，个位是 " + y + "。",
        "只有 " + i + " 是双数，个位是 " + y + "。",
        i + " ＜ 50，其余都大于或等于 50。",
        i + " 的个位是 " + y + "，其余都是 6。",
        i + " 是两位数，其余都是一位数。",
        i + " ＞ 70，其余都不超过 70。",
        i + " 的十位是 " + w + "，其余都是 4。",
        i + " 的个位不是 0，其余都是整十数。",
        i + " 的十位和个位都是 " + y + "。",
        i + " 的个位是 0，是整十数。",
        L(3) + "，不能整除。",
        i + " 的个位既不是 0，也不是 5。",
        i + " 的两位之和是 " + w + " + " + y + " = 9。",
        L(4) + "，能整除。",
        i + " 的十位比个位大，" + w + " ＞ " + y + "。",
        L(6) + "，不能整除。",
        w + " + " + y + " = " + e(i) + "，没有凑成 10。",
        L(7) + "，能整除。",
        L(9) + "，能整除。",
        i + " = 3 × " + i / 3 + " = 5 × " + i / 5 + "。",
      ];
    return z(r, l, _[t - 10], [i, ...m.slice(0, h - 1)], 0, ["digit", i]);
  }
  function qt(t) {
    const e = t < 10 ? 12 : 9;
    if (t < 20) {
      const [c, d] = [
          [6, 7],
          [0, 2],
          [5, 4],
          [1, 6],
          [2, 3],
          [0, 5],
          [4, 1],
          [3, 2],
          [7, 6],
          [6, 1],
          [7, 6],
          [2, 1],
          [6, 3],
          [1, 7],
          [6, 2],
          [1, 6],
          [2, 7],
          [7, 3],
          [3, 1],
          [6, 7],
        ][t],
        i = [0, 3, 4, 4, 0, 0, 5, 6],
        m = [2, 1, 5, 3, 4, 0, 2, 6][t % 8],
        h = (o, C) => ({
          kind: o,
          color: t < 10 ? m : (m + C * 3) % 8,
          turn: t < 10 ? 0 : P(12) * 15,
        }),
        y = v(e).map((o) => h(o === 0 ? d : c, o)),
        w = t < 10 ? "哪个图形的形状不同？" : "哪个图形的边数不同？",
        L =
          t === 4 || t === 7
            ? "看每个图形的四条边是否一样长。"
            : t < 10
              ? "对照轮廓，数数角和直边。"
              : "颜色和方向会变，边的条数不会变。",
        _ =
          t === 4
            ? "只有这个长方形的四条边不全相等。"
            : t === 7
              ? "只有这个长方形的四条边都相等，是正方形。"
              : t < 10
                ? "只有它是" + N[d] + "，其余都是" + N[c] + "。"
                : N[d] + "有 " + i[d] + " 条边，其余图形有 " + i[c] + " 条边。";
      return z(w, L, _, y, 0, [yt[d]]);
    }
    const n = [4, 5, 6, 7, 8, 9, 6, 8, 7, 9][t - 20],
      r = n + (t % 2 && n < 9 ? 1 : -1),
      l = v(e).map((c) => ({
        dots: T(v(9)).slice(0, c === 0 ? r : n),
        color: (c + 2) % 8,
      }));
    return z(
      "哪一格的点数不同？",
      "按行数一数，再把各行的点数加起来。",
      "这一格有 " + r + " 个点，其余每格有 " + n + " 个。",
      l,
      0,
      [r],
    );
  }
  function Gt(t) {
    const e = Math.floor(t / 10),
      n = [9, 12, 12][e],
      r = e + 2,
      l = T(v(10)),
      c = T(v(8)),
      d = v(n).map((h) =>
        h % 3 === 0 || (h % 3 === 2 && e === 0)
          ? {
              kind: c[h % 8],
              color: P(8),
              turn: 0,
            }
          : e === 2
            ? 10 + P(90)
            : l[h % 10],
      ),
      i = T(v(n)).slice(0, r);
    i.some((h) => typeof d[h] == "number") || (i[0] = v(n).find((h) => typeof d[h] == "number"));
    const m = d.map((h, y) =>
      i.includes(y)
        ? typeof h == "number"
          ? e === 2
            ? Math.floor(h / 10) * 10 + (((h % 10) + 1 + P(9)) % 10)
            : (h + 1 + P(9)) % 10
          : {
              ...h,
              kind: (h.kind + 1 + P(7)) % 8,
            }
        : h,
    );
    return {
      base: d,
      options: m,
      targets: i,
      prompt: "在右图找出 " + r + " 处不同",
      hint: "左右对照，从上往下一行一行看。",
      why: r + " 处全找到了，看看左右同一格的变化！",
      voice: ["pair"],
    };
  }
  function Ct(t, e) {
    if (t === 0) return St(e);
    if (t === 2) return qt(e);
    if (t === 4) return Gt(e);
    const n = At[t === 1 ? "calc" : "seq"][e],
      r = n.options[n.answer];
    if (t === 1)
      return {
        ...n,
        targets: [n.answer],
        voice: ot(r).line,
      };
    const l = n.why.match(/(\d+)应改为(\d+)/),
      c = r.slice(),
      d = c.indexOf(+l[1]);
    c[d] = +l[2];
    return {
      ...n,
      targets: [n.answer],
      voice: c,
      pos: d,
    };
  }
  const O = Array(5).fill(null),
    at = (t, e) => t * 30 + e;
  const b = (t, e) => Object.hasOwnProperty.call(u.won, at(t, e)),
    Y = (t) => v(30).filter((e) => b(t, e)).length;
  function It(t, e, n) {
    var d;
    const r = n || Ct(t, e),
      l = at(t, e),
      c = xt({
        ...r,
        avoid: ((d = O[t]) == null ? undefined : d.n) === e ? O[t].q.targets[0] : null,
      });
    return {
      id: l,
      m: t,
      n: e,
      raw: r,
      q: c,
      found: [],
      hints: 0,
      errors: [],
      done: false,
      helped: false,
      mark: -1,
    };
  }
  function A(t, e, n = null) {
    x();
    clearTimeout(et);
    clearTimeout(X);
    select("output").textContent = "";
    S && B();
    a = t;
    (e != null || !O[a]) && (O[a] = It(a, e ?? u.levels[a], n));
    s = O[a];
    u.mode = a;
    u.levels[a] = s.done ? (s.n + 1) % 30 : s.n;
    q();
    Q();
    Tt();
    kt();
    M();
    E();
    Mt();
    window.scrollY > 10 && window.scrollTo(0, 0);
  }
  function kt() {
    const t = Math.floor(s.n / 10);
    select("[data-act=levels]").innerHTML = p("grid") + "第 " + (s.n + 1) + " 关" + p("down");
    select("[data-act=levels]").setAttribute("aria-label", "第" + (s.n + 1) + "关，选关");
    const e = t * 10;
    select("#progress").innerHTML =
      "<span>" +
      tt[t] +
      "</span><div>" +
      v(10)
        .map((r) => '<i class="' + (b(a, r + e) ? "on " : "") + (s.n === r + e ? "here" : "") + '"></i>')
        .join("") +
      "</div>";
    select("#progress").setAttribute(
      "aria-label",
      tt[t] + "，本组已完成 " + v(10).filter((r) => b(a, r + e)).length + " 关",
    );
  }
  function Jt(t) {
    return t.dots
      ? `<span class="dots" style="--tone:${dt[t.color]}">${v(9)
          .map((e) => '<i class="' + (t.dots.includes(e) ? "dot" : "") + '"></i>')
          .join("")}</span>`
      : `<svg class="piece" viewBox="-3 -3 70 70" style="color:${dt[t.color]}" aria-hidden="true" stroke="currentColor" fill="currentColor" stroke-linejoin="round" stroke-width="2"><g transform="rotate(${t.turn} 32 32)">${Dt[t.kind]}</g></svg>`;
  }
  const ft = (t) =>
    typeof t == "object"
      ? Array.isArray(t)
        ? t.join("，")
        : t.dots
          ? t.dots.length + " 个点"
          : N[t.kind]
      : String(t);
  function ut(t, e = false) {
    return Array.isArray(t)
      ? t
          .map((n, r) =>
            e && s.done && r === s.q.pos
              ? '<span class="term fix">' + s.q.voice[r] + "</span>"
              : '<span class="term">' + n + "</span>",
          )
          .join('<span class="step" aria-hidden="true">→</span>')
      : typeof t == "object"
        ? Jt(t)
        : a === 1
          ? '<span class="sum">' + t + "</span>" + (s.done ? "<small>= " + ot(t).value + "</small>" : "")
          : '<span class="digit">' + t + "</span>";
  }
  function E() {
    const { q: t, done: e, found: n, errors: r } = s,
      l = t.options.length,
      c = a === 3 ? 1 : a === 4 ? 3 : a === 1 ? 2 : l === 9 ? 3 : 4;
    k.className = R[a] + (e ? " solved" : "");
    k.style.setProperty("--cols", c);
    k.style.setProperty("--rows", l / c);
    k.dataset.count = l;
    const d = t.options
      .map((i, m) => {
        const h = n.includes(m),
          y = r.includes(m) && !e,
          w = h ? " correct" : y ? " wrong" : "";
        return g(
          "pick",
          ut(i, h) +
            (h ? '<i class="tick">' + p("ok") + "</i>" : y ? '<i class="cross">' + p("close") + "</i>" : ""),
          "tile" + w,
          m,
          (a === 4 ? "右图" : "") +
            "第" +
            (m + 1) +
            "格，" +
            ft(a === 3 && h ? t.voice : i) +
            (h ? "，已找到" : "") +
            (e ? "，点读" : ""),
        );
      })
      .join("");
    if (a === 4) {
      const i = t.base
        .map((m, h) =>
          g(
            "reference",
            ut(m),
            "tile" + (n.includes(h) ? " marked" : ""),
            h,
            "左图第" + (h + 1) + "格，" + ft(m),
          ),
        )
        .join("");
      k.innerHTML = `<div class="pairside"><b>左图</b><div class="field">${i}</div></div><div class="pairside"><b>右图 · ${n.length} / ${t.targets.length}</b><div class="field">${d}</div></div>`;
    } else k.innerHTML = '<div class="field">' + d + "</div>";
    s.mark >= 0 && Zt(s.mark);
  }
  function M(t = "", e = "") {
    clearTimeout(et);
    let n = s.q.prompt;
    a === 4 && s.found.length && (n = "右图还剩 " + (s.q.targets.length - s.found.length) + " 处不同");
    const r = s.done ? (a === 4 ? "全部找到了！" : "答对啦！") : n,
      l = t || r,
      c = s.done ? "won" : e,
      d = e === "tip" ? p("hint") : s.done ? p("star") : "",
      i = s.done ? (a === 4 ? "再听规则" : "听答案") : "听玩法",
      m = select("#prompt");
    m.className = c + (l.length > 15 ? " long" : l.length > 11 ? " medium" : "");
    m.innerHTML = `<h2 aria-live="polite">${d}<span>${l.replace(/不一样|不同|有错|单数|双数/, "<strong>$&</strong>")}</span></h2>${g("say", p("sound"), "listen", "", i, 'title="' + i + '"')}`;
    (e === "error" || e === "tip") && (et = setTimeout(() => M(), e === "error" ? 2200 : 5600));
  }
  function Mt() {
    const t = g("next", (s.n === 29 ? "看成绩" : "下一关") + p("go"), "primary");
    select("#actions").className = s.done ? "after" : "";
    select("#actions").innerHTML = s.done
      ? `<div class="why" role="status">${s.q.why}</div>${g("repeat", p("redo"), "again", "", "再玩一次")}${t}`
      : g("hint", p("hint") + "提示", "hintBtn") + g("shuffle", p("loop") + "重排", "again") + t;
  }
  function wt() {
    u.review.some((t) => t.id === s.id) ||
      u.review.push({
        id: s.id,
        spec: s.raw,
      });
    q();
  }
  function Ot() {
    s.done = true;
    s.mark = -1;
    const t = !s.mistake && !s.helped;
    u.won[s.id] = 1;
    t && (u.review = u.review.filter((r) => r.id !== s.id));
    u.levels[a] = (s.n + 1) % 30;
    q();
    Q();
    kt();
    M();
    E();
    Mt();
    Kt();
    const n = s.n % 10 === 9;
    j(n ? "finish" : "hit");
    F(n ? "end" : "win");
  }
  function Vt(t, e) {
    u.sound || ((u.sound = true), q(), Q());
    const n = Array.isArray(t)
      ? t
      : typeof t == "object"
        ? t.dots
          ? [t.dots.length]
          : [yt[t.kind]]
        : typeof t == "string"
          ? ot(t).line
          : [t];
    F(n, e);
  }
  function ht(t, e, n = false) {
    const r = s.q;
    if (s.done) {
      Vt(a === 3 && s.found.includes(t) ? r.voice : (n ? r.base : r.options)[t], e);
      return;
    }
    if (n) {
      M("请在右图点出不同的格子", "error");
      return;
    }
    if (s.found.includes(t)) {
      rt("这一处已经找到了");
      return;
    }
    if ((x(), !r.targets.includes(t))) {
      s.mistake = true;
      s.errors.includes(t) || s.errors.push(t);
      wt();
      j("no");
      const l = [
        "再仔细看一看",
        "这个得数和大多数相同",
        "再看看图形的特点",
        "这一行符合规律",
        "左右这两格是一样的",
      ][a];
      M(l, "error");
      E();
      select('[data-act=pick][data-v="' + t + '"]').classList.add("shake");
      s.errors.length === 1 && F("try");
      return;
    }
    if ((s.found.push(t), (s.mark = -1), s.found.length === r.targets.length)) {
      Ot();
      return;
    }
    j("hit");
    M();
    E();
  }
  function Zt(t) {
    const e = +k.style.getPropertyValue("--cols"),
      n = U("[data-act=pick]"),
      r = Math.floor(t / e);
    n.forEach((l, c) => {
      (a === 3 ? Math.floor(t / 2) === Math.floor(c / 2) : Math.floor(c / e) === r) &&
        !s.found.includes(c) &&
        l.classList.add("near");
      c === t && s.hints > 2 && l.classList.add("point");
    });
  }
  function Qt() {
    if (s.done) return;
    s.hints++;
    s.helped = true;
    x();
    wt();
    j("hint");
    const t = s.q.targets.find((e) => !s.found.includes(e));
    if (s.hints === 1) {
      M(s.q.hint, "tip");
      return;
    }
    s.mark = t;
    E();
    M(s.hints === 2 ? "缩小范围，看看黄色区域。" : "注意闪亮的格子，再想想为什么。", "tip");
  }
  function Wt() {
    if (s.done) return;
    const t = s.q,
      e = s.found.map((n) => t.targets.indexOf(n));
    s.q = xt({
      ...t,
      avoid: t.targets.find((n) => !s.found.includes(n)),
    });
    s.found = e.map((n) => s.q.targets[n]);
    s.errors = [];
    s.mark = -1;
    s.hints = 0;
    M();
    E();
    j("next");
  }
  function pt() {
    const t = (e) =>
      v(10)
        .map((n) => {
          const r = n + e * 10,
            l = at(a, r),
            c = u.review.some((d) => d.id === l);
          return g(
            "choose",
            r + 1 + (b(a, r) ? p("star") : ""),
            (c ? "weak " : b(a, r) ? "passed " : "") + (r === s.n ? "current" : ""),
            r,
            "第" + (r + 1) + "关" + (c ? "，再练练" : b(a, r) ? "，已通过" : ""),
          );
        })
        .join("");
    G(
      "levels",
      K[a] + " · 选关",
      `<div class="legend">${p("star")} 已完成　<i></i> 再练练</div>${tt.map((e, n) => "<h3>" + e + "<small>" + v(10).filter((r) => b(a, n * 10 + r)).length + ' / 10</small></h3><div class="levels">' + t(n) + "</div>").join("")}`,
    );
  }
  function bt() {
    const t = K.map((e, n) =>
      g(
        "category",
        p(R[n]) +
          e +
          '<span class="meter"><i style="width:' +
          (Y(n) * 100) / 30 +
          '%"></i></span><b>' +
          Y(n) +
          " / 30</b>" +
          p("go"),
        "",
        n,
      ),
    ).join("");
    G(
      "stats",
      "我的星星",
      `<div class="score">${p("star")} ${nt()} <small>/ 150</small></div><div class="lines">${t}</div>
 <p>每关首次通过得一颗星。答错或用过提示的题，独立答对一次就能移出重练记录。</p>
 ${u.review.length ? g("review", p("redo") + "错题重练（" + u.review.length + "）", "gold") : g("exit", "继续挑战" + p("go"), "primary")}`,
    );
  }
  function Nt() {
    const t = u.review
      .map(({ id: e }, n) => g("practice", K[Math.floor(e / 30)] + " · 第 " + ((e % 30) + 1) + " 关", "", n))
      .join("");
    G("review", "再练一次", '<div class="practice">' + t + "</div>");
  }
  function Ut() {
    const t = [
      "看清题目，点出唯一不同的数字。后面还会考单双数、数位和倍数。",
      "分别算出六个算式的结果，找出得数和其他五个不同的那一个。",
      "按题目要求比较形状、边数或点的个数。不要被颜色和方向迷惑哦。",
      "每行从左向右看。哪一行有一个数不符合题目给的规律？找对以后会显示改正的数。",
      "对照左右两图，在右边点出每一处不同。左图只用来观察。",
    ][a];
    G(
      "help",
      "怎么玩",
      `<div class="helpTop">${p(R[a])}${K[a]}找不同</div><p>${t}</p>
 <p>点小喇叭听玩法。过关后，再点格子可以听数字、算式、图形名称或正确的数列。</p>
 <p>点左上角的关卡号选难度，点星星查看进度和错题。不计时，慢慢看。</p>
 <p>点「提示」能逐步缩小范围。点「重排」可以打乱位置，点「下一关」可以跳过。</p>${g("exit", "知道啦", "primary")}`,
    );
  }
  function Xt() {
    const t = v(30).find((e) => !b(a, e));
    G(
      "end",
      K[a] + "挑战",
      `<div class="score">${p("star")} ${Y(a)} <small>/ 30</small></div><p class="center">${t === undefined ? "这一组的星星全都集齐了！" : "还有 " + (30 - Y(a)) + " 关可以收集星星。"}</p>
 ${t !== undefined ? g("choose", "去第 " + (t + 1) + " 关" + p("go"), "primary", t) : g("category", "再玩一组" + p("go"), "primary", (a + 1) % 5)}${g("record", "查看总进度", "again")}`,
    );
  }
  function zt(t) {
    u.sound || ((u.sound = true), q(), Q());
    const e = ["find", "calc", "find", "pattern", "pair"][a];
    F(s.done ? s.q.voice : e, t);
  }
  function Yt(t) {
    const e = t.dataset.act,
      n = +t.dataset.v;
    switch ((["sound", "say", "pick", "reference", "hint", "shuffle", "next"].includes(e) || j("tap"), e)) {
      case "mode":
        n !== a && A(n);
        return;
      case "category":
        A(n);
        pt();
        return;
      case "say":
        return zt(t);
      case "sound":
        u.sound = !u.sound;
        x();
        D.pause();
        Q();
        q();
        j("tap");
        rt(u.sound ? "声音已开启" : "声音已关闭");
        return;
      case "help":
        return Ut();
      case "exit":
        return B();
      case "record":
        return bt();
      case "review":
        return Nt();
      case "practice": {
        const r = u.review[n];
        r && A(Math.floor(r.id / 30), r.id % 30, r.spec);
        return;
      }
      case "levels":
        return pt();
      case "choose":
        return A(a, n);
      case "pick":
        return ht(n, t);
      case "reference":
        return ht(n, t, true);
      case "hint":
        return Qt();
      case "shuffle":
        return Wt();
      case "repeat":
        return A(a, s.n, s.raw);
      case "next":
        j("next");
        return s.n === 29 ? Xt() : A(a, s.n + 1);
    }
  }
  document.addEventListener("click", (t) => {
    const e = t.target.closest("button[data-act]");
    e && !e.disabled && (!S || V.contains(e)) ? Yt(e) : t.target === V && B();
  });
  document.addEventListener("keydown", (t) => {
    var e;
    if (!(t.altKey || t.metaKey || t.ctrlKey)) {
      if (S) {
        if (t.key === "Escape") B();
        else if (t.key === "Tab") {
          const n = U("article button:not(:disabled)");
          t.shiftKey && (t.target === n[0] || t.target === J)
            ? (t.preventDefault(), n[n.length - 1].focus())
            : !t.shiftKey && t.target === n[n.length - 1] && (t.preventDefault(), n[0].focus());
        }
        return;
      }
      if (t.key === "Enter" && s.done && t.target.tagName !== "BUTTON") {
        select("[data-act=next]").click();
        return;
      }
      if (t.key.startsWith("Arrow")) {
        const n = U("[data-act=pick]"),
          r = n.indexOf(t.target),
          l = +k.style.getPropertyValue("--cols"),
          c = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: -l,
            ArrowDown: l,
          }[t.key];
        t.preventDefault();
        (e = n[r === -1 ? 0 : (r + c + n.length) % n.length]) == null || e.focus();
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), D.pause());
  });
  function Rt() {
    const t = (l) => `<img draggable="false" alt="" src="${st("images/" + l + ".webp")}" class="${l}">`,
      e = matchMedia("(min-width:761px) and (min-height:561px) and (min-aspect-ratio:4/5)"),
      n = matchMedia("(min-height:561px), (orientation:portrait)"),
      r = () => {
        n.matches && !select(".dog") && select("main").insertAdjacentHTML("afterbegin", t("dog"));
        e.matches && !select(".ship") && select("main").insertAdjacentHTML("afterbegin", t("ship"));
      };
    r();
    e.addEventListener("change", r);
    n.addEventListener("change", r);
  }
  Rt();
  A(a);
})();
