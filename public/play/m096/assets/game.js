(() => {
  const getById = (e) => document.getElementById(e),
    ne = (e) => [...document.querySelectorAll(e)],
    m = [
      [
        "闪闪星星",
        ["ffe677", "ffb820", "e99015"],
        [
          [300, 53],
          [375, 186],
          [539, 205],
          [418, 319],
          [446, 464],
          [300, 396],
          [154, 464],
          [182, 319],
          [61, 205],
          [225, 186],
        ],
        [300, 276, 1.12],
        26,
        '<path d="M284 132L298 107M125 222L188 215M200 362l-7 43" fill="none" stroke="#fff9bd" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="276" cy="150" r="6" fill="#fff"/>',
        "",
      ],
      [
        "甜甜屋",
        ["ffd67b", "ff9048", "de6b31"],
        [
          [300, 56],
          [493, 211],
          [493, 447],
          [107, 447],
          [107, 211],
        ],
        [300, 292, 1.13],
        14,
        '<path d="M72 228L299 34 528 228q8 38-30 34L300 103 100 262Q64 268 72 228Z" fill="#fb5c50" stroke="#c8583e" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="300" cy="175" r="34" fill="#fff6cf"/><circle cx="300" cy="175" r="24" fill="#7ae2ff"/><path d="M300 152v45M278 175h44" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="240" y="366" width="120" height="84" rx="16" fill="#994c32"/><rect x="252" y="377" width="96" height="74" rx="10" fill="#b96e46"/><circle cx="330" cy="413" r="7" fill="#ffce35"/>',
        '<rect x="392" y="95" width="50" height="117" rx="8" fill="#a96043"/>',
      ],
      [
        "小皇冠",
        ["ffe677", "ffb820", "e99015"],
        [
          [300, 60],
          [404, 213],
          [530, 117],
          [471, 431],
          [129, 431],
          [70, 117],
          [196, 213],
        ],
        [300, 285, 0.97],
        20,
        '<path d="M130 370H470" fill="none" stroke="#fff8bf" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M145 400H455" fill="none" stroke="#ff9b29" stroke-width="21" stroke-linejoin="round" stroke-linecap="round"/><circle cx="181" cy="398" r="21" fill="#ffefcb"/><circle cx="181" cy="398" r="15" fill="#48cddb"/><circle cx="300" cy="398" r="21" fill="#ffefcb"/><circle cx="300" cy="398" r="15" fill="#fc6e74"/><circle cx="419" cy="398" r="21" fill="#ffefcb"/><circle cx="419" cy="398" r="15" fill="#53d1aa"/><circle cx="300" cy="62" r="27" fill="#ffb11c"/><circle cx="293" cy="55" r="14" fill="#ffeb79"/><circle cx="531" cy="120" r="27" fill="#ffb11c"/><circle cx="524" cy="113" r="14" fill="#ffeb79"/><circle cx="69" cy="120" r="27" fill="#ffb11c"/><circle cx="62" cy="113" r="14" fill="#ffeb79"/>',
        "",
      ],
      [
        "西瓜笑脸",
        ["ff9b99", "ff576d", "df435e"],
        [
          [300, 58],
          [419, 218],
          [534, 376],
          [433, 443],
          [300, 467],
          [167, 443],
          [66, 376],
          [181, 218],
        ],
        [300, 287, 1.1],
        36,
        '<path d="M95 331Q300 492 505 331l28 44Q300 563 67 375Z" fill="#30c486" stroke="#119269" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M98 330Q300 487 502 330" fill="none" stroke="#f3ffc1" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="300" cy="167" rx="7" ry="13" fill="#702f3f"/><ellipse cx="240" cy="215" rx="7" ry="13" fill="#702f3f"/><ellipse cx="360" cy="215" rx="7" ry="13" fill="#702f3f"/><ellipse cx="150" cy="321" rx="7" ry="13" fill="#702f3f"/><ellipse cx="450" cy="321" rx="7" ry="13" fill="#702f3f"/>',
        "",
      ],
      [
        "小帆船",
        ["8ceafb", "3c9cfa", "216fcf"],
        [
          [287, 50],
          [504, 295],
          [340, 295],
          [340, 364],
          [545, 364],
          [454, 459],
          [146, 459],
          [55, 364],
          [268, 364],
          [268, 295],
          [98, 295],
        ],
        [280, 400, 0.66],
        12,
        '<path d="M119 289L281 76V289Z" fill="#ff8052" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M296 69L489 294H296Z" fill="#fff6cf" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M292 62V352" fill="none" stroke="#ac734a" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="M299 42l105 36-105 31z" fill="#ff6548" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M97 374h86m202 0h90" fill="none" stroke="#fff7c4" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "蓝宝石",
        ["b7f6ff", "62bdff", "398ae2"],
        [
          [190, 79],
          [410, 79],
          [538, 212],
          [417, 340],
          [300, 462],
          [183, 340],
          [62, 212],
        ],
        [300, 248, 0.92],
        17,
        '<path d="M64 212H538L402 79 354 211 300 456 238 211 190 79Z" fill="#f2fcff55" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M64 211H537M186 79L232 211 299 447 368 211 410 81M234 209L300 82 367 211" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M201 91H282L230 187Z" fill="#61beff" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M110 192L172 128 203 192Z" fill="#fff" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "泡泡鱼",
        ["ffd67b", "ff9048", "de6b31"],
        [
          [114, 250],
          [173, 119],
          [316, 96],
          [425, 179],
          [531, 104],
          [508, 260],
          [531, 410],
          [425, 333],
          [307, 422],
          [163, 396],
          [62, 306],
        ],
        [251, 261, 1.14],
        59,
        '<path d="M350 119Q454 279 345 411Q403 385 421 331L529 405 508 260 532 107 424 177Z" fill="#ff6e48" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M332 112Q442 274 328 413" fill="none" stroke="#fff8da" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="M465 237L495 211M465 285L495 312" fill="none" stroke="#ffca58" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M233 361Q260 414 308 355Q276 337 233 361Z" fill="#ff7747" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
        '<circle cx="78" cy="194" r="23" fill="#83dff2"/><circle cx="65" cy="130" r="14" fill="#a7ecff"/>',
      ],
      [
        "橘子猫",
        ["ffd67b", "ff9048", "de6b31"],
        [
          [134, 57],
          [252, 128],
          [351, 128],
          [476, 57],
          [497, 247],
          [486, 369],
          [379, 447],
          [219, 447],
          [108, 358],
          [102, 233],
        ],
        [299, 278, 1.56],
        65,
        '<path d="M136 93L153 196 224 148Z M455 96L391 150 459 196Z" fill="#ff9685" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M229 131L257 195 271 129 300 207 323 129 341 185 362 129Z" fill="#ec833b" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="300" cy="355" rx="144" ry="84" fill="#fff2cb"/><path d="M166 307L65 285M161 334L69 355M434 303L532 285M440 335L536 353" fill="none" stroke="#89502e" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "爱心糖",
        ["ff9b99", "ff576d", "df435e"],
        [
          [300, 144],
          [394, 69],
          [488, 89],
          [539, 169],
          [517, 274],
          [420, 371],
          [300, 462],
          [180, 371],
          [83, 274],
          [61, 169],
          [112, 89],
          [206, 69],
        ],
        [300, 248, 1.24],
        110,
        '<path d="M108 194Q118 131 170 124" fill="none" stroke="#fff4eb" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><circle cx="198" cy="118" r="10" fill="#fff"/><path d="M432 262q15-28 31-10q16 18-31 56q-50-38-30-57q18-13 30 11" fill="#ffe0d6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "松树宝宝",
        ["99ec87", "24c594", "139d78"],
        [
          [300, 49],
          [442, 185],
          [378, 188],
          [489, 307],
          [404, 308],
          [512, 422],
          [351, 422],
          [300, 475],
          [246, 422],
          [88, 422],
          [196, 308],
          [111, 307],
          [222, 188],
          [158, 185],
        ],
        [300, 244, 0.98],
        21,
        '<path d="M205 164L268 103M282 91l9-9" fill="none" stroke="#d6ffba" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M255 402H342V469H255Z" fill="#b37a49" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="216" cy="334" r="19" fill="#fff6cf"/><circle cx="216" cy="334" r="14" fill="#fa9163"/><circle cx="314" cy="370" r="19" fill="#fff6cf"/><circle cx="314" cy="370" r="14" fill="#ffab53"/><circle cx="388" cy="341" r="19" fill="#fff6cf"/><circle cx="388" cy="341" r="14" fill="#ff6673"/><circle cx="300" cy="145" r="19" fill="#fff6cf"/><circle cx="300" cy="145" r="14" fill="#ffd223"/>',
        "",
      ],
      [
        "红苹果",
        ["ff9b99", "ff576d", "df435e"],
        [
          [303, 132],
          [391, 92],
          [482, 141],
          [513, 234],
          [482, 345],
          [418, 440],
          [339, 458],
          [266, 438],
          [178, 451],
          [109, 357],
          [80, 244],
          [116, 140],
          [201, 99],
        ],
        [299, 270, 1.32],
        100,
        '<path d="M145 222Q159 161 213 156" fill="none" stroke="#fff5df" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><circle cx="139" cy="249" r="9" fill="#fffadb"/><path d="M302 150q-5-72 36-108" fill="none" stroke="#865631" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M304 104Q284-2 161 46Q192 119 304 104Z" fill="#52c272" stroke="#23865d" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "兜风小汽车",
        ["8ceafb", "3c9cfa", "216fcf"],
        [
          [64, 269],
          [153, 222],
          [217, 100],
          [325, 91],
          [423, 111],
          [470, 226],
          [539, 264],
          [550, 385],
          [462, 413],
          [385, 412],
          [290, 410],
          [202, 410],
          [124, 410],
          [51, 381],
        ],
        [300, 316, 0.92],
        36,
        '<path d="M175 218L228 120Q263 109 298 112V218Z M325 112L407 129 445 218H325Z" fill="#f1fdff" stroke="#396eb5" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M210 203L273 122H247L190 203Z M361 200L400 129 382 126 339 201Z" fill="#a2ddff" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><rect x="74" y="282" width="65" height="36" rx="17" fill="#ffe581"/><rect x="483" y="281" width="50" height="36" rx="15" fill="#ff655a"/><circle cx="154" cy="402" r="58" fill="#344865"/><circle cx="154" cy="402" r="36" fill="#fff6cf"/><circle cx="154" cy="402" r="22" fill="#7996ae"/><circle cx="448" cy="402" r="58" fill="#344865"/><circle cx="448" cy="402" r="36" fill="#fff6cf"/><circle cx="448" cy="402" r="22" fill="#7996ae"/>',
        "",
      ],
      [
        "奶油蛋糕",
        ["ffbeeb", "ff80b2", "e75b95"],
        [
          [297, 55],
          [338, 125],
          [435, 153],
          [478, 221],
          [535, 294],
          [453, 330],
          [408, 464],
          [302, 464],
          [190, 464],
          [144, 330],
          [65, 294],
          [122, 221],
          [165, 153],
          [248, 125],
        ],
        [300, 232, 0.98],
        49,
        '<path d="M143 321Q195 366 238 319Q299 363 354 319Q405 366 456 321L410 463H190Z" fill="#ffb24e" stroke="#d77a37" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M211 367L228 429M267 370L272 433M327 370L323 433M389 367L371 429" fill="none" stroke="#fff6cf" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="299" cy="104" r="48" fill="#ec4561"/><path d="M304 76Q304 51 334 36" fill="none" stroke="#339c65" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M166 231l25 10M395 203l12-21M402 262l27 4M228 171l21-12" fill="none" stroke="#fff6cf" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "蘑菇屋",
        ["ff9b99", "ff576d", "df435e"],
        [
          [294, 49],
          [388, 75],
          [460, 133],
          [520, 218],
          [541, 286],
          [457, 318],
          [386, 308],
          [406, 413],
          [329, 465],
          [236, 455],
          [189, 398],
          [211, 308],
          [130, 318],
          [54, 278],
          [83, 183],
          [175, 83],
        ],
        [300, 364, 0.78],
        61,
        '<path d="M207 274L391 274 407 409Q390 468 305 468Q197 462 191 405Z" fill="#ffedbc" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="302" cy="283" rx="219" ry="38" fill="#c54749"/><path d="M80 278Q298 238 520 278" fill="none" stroke="#fa615a" stroke-width="31" stroke-linejoin="round" stroke-linecap="round"/><circle cx="208" cy="138" r="48" fill="#fff6cf"/><circle cx="372" cy="165" r="55" fill="#fff6cf"/><circle cx="121" cy="226" r="24" fill="#fff6cf"/><circle cx="485" cy="236" r="22" fill="#fff6cf"/>',
        "",
      ],
      [
        "彩虹伞",
        ["a3f2ff", "60c2fa", "2683b2"],
        [
          [300, 62],
          [399, 83],
          [487, 145],
          [533, 215],
          [548, 313],
          [470, 269],
          [393, 313],
          [300, 272],
          [207, 313],
          [131, 269],
          [52, 313],
          [67, 215],
          [113, 145],
          [201, 83],
        ],
        [300, 193, 0.93],
        63,
        '<path d="M299 65Q150 106 202 312Q129 238 53 307Q58 117 299 65 M302 65Q450 110 397 312Q470 238 548 307Q532 117 302 65" fill="#ffb443" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M303 66Q152 99 204 302M303 66Q450 99 396 302" fill="none" stroke="#fff5dc" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>',
        '<path d="M301 38V405Q301 467 246 457Q199 455 199 411" fill="none" stroke="#ab6545" stroke-width="25" stroke-linejoin="round" stroke-linecap="round"/><path d="M301 319V406Q301 465 246 456Q199 454 199 411" fill="none" stroke="#f27651" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M87 362q-32 58 0 58q32 0 0-58" fill="#67c9f5" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M159 402q-32 58 0 58q32 0 0-58" fill="#67c9f5" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M430 362q-32 58 0 58q32 0 0-58" fill="#67c9f5" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M520 402q-32 58 0 58q32 0 0-58" fill="#67c9f5" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
      ],
      [
        "星际火箭",
        ["8ceafb", "3c9cfa", "216fcf"],
        [
          [299, 46],
          [388, 115],
          [429, 196],
          [434, 286],
          [496, 350],
          [505, 443],
          [409, 398],
          [370, 458],
          [301, 422],
          [229, 458],
          [190, 398],
          [95, 443],
          [104, 350],
          [166, 286],
          [171, 196],
          [212, 115],
        ],
        [300, 252, 0.75],
        37,
        '<path d="M300 49Q370 85 400 142H200Q231 82 300 49Z M167 283L107 348 97 441 191 398Z M432 283L494 348 502 441 409 397Z" fill="#ff6550" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="300" cy="251" r="93" fill="#3185be"/><circle cx="300" cy="251" r="76" fill="#e8fcff"/><path d="M204 370h195" fill="none" stroke="#fff6cf" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>',
        '<path d="M241 385Q206 446 299 500Q398 447 358 385Z" fill="#ff7626" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M267 403Q260 457 300 480Q344 457 335 403Z" fill="#ffdf49" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
      ],
      [
        "长耳兔",
        ["fff8e4", "ffe1c2", "d38753"],
        [
          [297, 211],
          [339, 128],
          [402, 51],
          [468, 65],
          [477, 140],
          [421, 238],
          [482, 300],
          [460, 385],
          [382, 452],
          [294, 467],
          [206, 451],
          [128, 402],
          [108, 311],
          [171, 244],
          [115, 147],
          [119, 65],
          [181, 49],
          [243, 123],
        ],
        [294, 329, 1.24],
        79,
        '<path d="M192 214Q88 70 171 88Q226 125 248 209Z M346 213Q412 51 445 89Q462 136 402 223Z" fill="#ffadab" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M262 364h64v46q-32 28-64 0Z" fill="#fff" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M294 365v48" fill="none" stroke="#c7897d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "蝴蝶花",
        ["d8bcff", "9871ee", "8051c9"],
        [
          [300, 219],
          [381, 133],
          [462, 76],
          [531, 92],
          [552, 190],
          [508, 250],
          [454, 296],
          [497, 371],
          [459, 446],
          [364, 439],
          [300, 364],
          [236, 439],
          [141, 446],
          [103, 371],
          [146, 296],
          [86, 250],
          [48, 190],
          [69, 92],
          [138, 76],
          [219, 133],
        ],
        [300, 245, 0.64],
        78,
        '<circle cx="145" cy="176" r="58" fill="#ffc0df"/><circle cx="145" cy="176" r="22" fill="#fff6cf"/><circle cx="455" cy="176" r="58" fill="#ffc0df"/><circle cx="455" cy="176" r="22" fill="#fff6cf"/><circle cx="183" cy="375" r="45" fill="#a3f3fa"/><circle cx="183" cy="375" r="22" fill="#fff6cf"/><circle cx="417" cy="375" r="45" fill="#a3f3fa"/><circle cx="417" cy="375" r="22" fill="#fff6cf"/><ellipse cx="300" cy="314" rx="46" ry="85" fill="#76469b"/><path d="M265 218Q210 53 166 60M335 218Q390 53 434 60" fill="none" stroke="#694e88" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="166" cy="60" r="16" fill="#835ca9"/><circle cx="434" cy="60" r="16" fill="#835ca9"/><circle cx="300" cy="241" r="71" fill="#ffdd84"/>',
        "",
      ],
      [
        "太阳公公",
        ["ffd67b", "ff9048", "de6b31"],
        [
          [300, 42],
          [347, 115],
          [428, 84],
          [423, 171],
          [507, 193],
          [452, 260],
          [507, 327],
          [423, 349],
          [428, 436],
          [347, 405],
          [300, 478],
          [253, 405],
          [172, 436],
          [177, 349],
          [93, 327],
          [148, 260],
          [93, 193],
          [177, 171],
          [172, 84],
          [253, 115],
        ],
        [300, 253, 1.36],
        19,
        '<circle cx="300" cy="260" r="152" fill="#ff9f36"/><circle cx="300" cy="260" r="144" fill="#ffde5e"/><path d="M180 221Q201 157 265 145" fill="none" stroke="#fffab8" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "蓝鲸宝宝",
        ["8ceafb", "3c9cfa", "216fcf"],
        [
          [50, 320],
          [55, 220],
          [134, 138],
          [219, 112],
          [302, 141],
          [358, 204],
          [382, 282],
          [449, 301],
          [418, 161],
          [482, 205],
          [548, 138],
          [553, 238],
          [516, 332],
          [440, 384],
          [348, 383],
          [268, 434],
          [180, 455],
          [97, 419],
        ],
        [177, 257, 1.04],
        71,
        '<path d="M51 316Q175 396 317 308Q255 431 99 380Z" fill="#d6f9ff" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M232 311Q323 407 345 278Z" fill="#297dc1" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
        '<path d="M163 151Q184 19 252 56Q287 97 211 86Q176 101 163 151M156 145Q153 36 117 45Q76 57 112 82Q148 83 156 145" fill="#58c6f1" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
      ],
      [
        "仙人掌",
        ["99ec87", "24c594", "139d78"],
        [
          [298, 49],
          [375, 101],
          [374, 239],
          [451, 239],
          [451, 132],
          [535, 142],
          [536, 264],
          [477, 328],
          [380, 327],
          [388, 459],
          [291, 469],
          [208, 457],
          [215, 355],
          [120, 352],
          [62, 287],
          [62, 191],
          [134, 163],
          [144, 267],
          [211, 267],
          [212, 132],
        ],
        [295, 173, 0.77],
        46,
        '<path d="M158 367H444L405 480H202Z" fill="#ff8758" stroke="#bf6245" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><rect x="142" y="349" width="312" height="47" rx="16" fill="#ffbe62"/><path d="M223 429h32m34 0h27m32 0h34" fill="none" stroke="#fff6cf" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M94 215v32M177 313h13M320 278v37M276 253v27M492 170v34" fill="none" stroke="#dcffac" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="244" cy="84" r="36" fill="#ff79ac"/><circle cx="242" cy="84" r="18" fill="#ffe784"/>',
        "",
      ],
      [
        "彩色城堡",
        ["d8bcff", "9871ee", "8051c9"],
        [
          [298, 50],
          [370, 174],
          [334, 227],
          [334, 297],
          [424, 296],
          [431, 212],
          [483, 117],
          [556, 214],
          [518, 273],
          [518, 447],
          [403, 447],
          [301, 447],
          [198, 447],
          [83, 447],
          [83, 272],
          [45, 214],
          [117, 117],
          [177, 212],
          [176, 296],
          [266, 297],
          [266, 227],
          [230, 174],
        ],
        [300, 389, 0.75],
        14,
        '<path d="M44 220L115 111 188 220ZM208 186L299 45 393 186ZM412 220L481 112 554 220Z" fill="#ff7567" stroke="#b55570" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><rect x="96" y="251" width="53" height="71" rx="18" fill="#fff6cf"/><rect x="451" y="251" width="53" height="71" rx="18" fill="#fff6cf"/><path d="M226 446V395Q226 322 300 322Q374 322 374 395V446Z" fill="#fff6cf" stroke="#8b56b8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="282" y="225" width="36" height="54" rx="14" fill="#fff6cf"/>',
        '<path d="M306 56V4l99 23Z" fill="#ffc532" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
      ],
      [
        "小恐龙",
        ["99ec87", "24c594", "139d78"],
        [
          [258, 104],
          [323, 53],
          [377, 113],
          [447, 105],
          [506, 153],
          [517, 235],
          [471, 288],
          [378, 290],
          [369, 355],
          [411, 405],
          [389, 469],
          [313, 458],
          [264, 403],
          [213, 467],
          [134, 458],
          [158, 380],
          [91, 333],
          [51, 260],
          [109, 214],
          [94, 142],
          [173, 154],
          [195, 79],
        ],
        [408, 194, 0.88],
        42,
        '<path d="M127 340Q146 231 258 192Q237 344 332 376Q236 447 127 340Z" fill="#e6f79c" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M224 300q32 57 79 8M325 314l20-16" fill="none" stroke="#128866" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><circle cx="156" cy="246" r="16" fill="#53b685"/><circle cx="200" cy="202" r="12" fill="#48b17d"/><path d="M100 206L161 194 95 140ZM181 147L230 133 194 80ZM270 98L321 54 351 118Z" fill="#ffbd44" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>',
        "",
      ],
      [
        "彩虹花",
        ["ffbeeb", "ff80b2", "e75b95"],
        [
          [300, 108],
          [334, 45],
          [399, 66],
          [389, 137],
          [454, 106],
          [494, 161],
          [445, 213],
          [515, 226],
          [515, 294],
          [445, 307],
          [494, 359],
          [454, 414],
          [389, 383],
          [399, 454],
          [334, 475],
          [300, 412],
          [266, 475],
          [201, 454],
          [211, 383],
          [146, 414],
          [106, 359],
          [155, 307],
          [85, 294],
          [85, 226],
          [155, 213],
          [106, 161],
          [146, 106],
          [211, 137],
          [201, 66],
          [266, 45],
        ],
        [300, 255, 1.23],
        40,
        '<ellipse cx="300" cy="100" rx="46" ry="57" fill="#ff8669" transform="rotate(18 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#ffb458" transform="rotate(54 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#ffe46b" transform="rotate(90 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#a1e980" transform="rotate(126 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#60deac" transform="rotate(162 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#61cff3" transform="rotate(198 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#8198fc" transform="rotate(234 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#b48aff" transform="rotate(270 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#ef92df" transform="rotate(306 300 260)"/><ellipse cx="300" cy="100" rx="46" ry="57" fill="#ff84a4" transform="rotate(342 300 260)"/><circle cx="300" cy="260" r="133" fill="#fff6cf"/><circle cx="300" cy="260" r="121" fill="#ffdc55"/>',
        "",
      ],
    ],
    ie = (e) => e,
    ye = {
      star: "M10.6 3.4q1.4-2.7 2.8 0l2.45 4.9 5 .74q2.3.32.75 2L18 14.8l.83 5.1q.4 2.4-1.9 1.21L12 18.6 7.1 21.1q-2.35 1.1-1.95-1.2l.9-5.1-3.7-3.8Q.7 9.4 3 9l5.1-.7Z",
      grid: "M5 3h3q2 0 2 2v3q0 2-2 2H5Q3 10 3 8V5q0-2 2-2ZM16 3h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2ZM5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM16 14h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2Z",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      flag: "M5 22V4C11-1 15 8 21 4V15C15 19 11 10 5 15",
      help: "M21.4 12A9.4 9.4 0 1 1 2.6 12a9.4 9.4 0 0 1 18.8 0M9 9q0-3 3-3t3 2.7c0 2.6-3 2.3-3 5m0 3.4v.15",
      right: "M9 5l7 7-7 7",
      left: "M15 5l-7 7 7 7",
      down: "M5 9l7 7 7-7",
      x: "M6 6l12 12M6 18 18 6",
      tick: "M4 12l5 5 11-11",
      reset: "M3 10a9 9 0 1 1 1 7M3 4v6h6",
      undo: "M9 5 3 11l6 6M3 11h11q7 0 7 8",
      pen: "M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1zM14 6l4 4M5 16l3 3",
      save: "M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
      bulb: "M9 17c0-4-3.5-4.3-3.5-9a6.5 6.5 0 1 1 13 0c0 4.7-3.5 5-3.5 9ZM10 20h4m-3 2h2M9 8q0-2 2-2",
      play: "M6 4v16l13-8z",
      lock: "M7 10V8a5 5 0 0 1 10 0v2M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M12 14v3",
      book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
      ribbon: "M5 5h14v5a7 7 0 0 1-14 0ZM5 6H2q0 6 4 6m13-6h3q0 6-4 6M12 17v4M8 21h8",
    };
  function f(e) {
    return `<svg class="ico i-${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ye[e]}"/></svg>`;
  }
  ne("[data-icon]").forEach((e) => (e.outerHTML = f(e.dataset.icon)));
  function je(e, t) {
    const a = e.length,
      r = (o, i, d) => [o[0] * (1 - d) + i[0] * d, o[1] * (1 - d) + i[1] * d].map((b) => Math.round(b));
    return (
      e
        .map((o, i) => {
          let d = e[(i + a - 1) % a],
            b = e[(i + 1) % a],
            R = (j) => Math.min(0.495, t / Math.hypot(o[0] - j[0], o[1] - j[1]));
          return (i === 0 ? "M" : "L") + r(o, d, R(d)) + "Q" + o + " " + r(o, b, R(b));
        })
        .join("") + "Z"
    );
  }
  function le([e, t, a], r = false) {
    return `<g transform="translate(${e} ${t}) scale(${a})" opacity="${r ? 0.83 : 1}">
 ${[-1, 1].map((o) => `<g transform="scale(${o} 1)"><ellipse cx="64" cy="9" rx="20" ry="11" fill="#ff8987" opacity=".82"/><ellipse cx="46" cy="-9" rx="10.8" ry="14" fill="#533529"/><circle cx="43" cy="-15" r="4.4" fill="white"/><circle cx="49" cy="-6" r="2" fill="#e7a872"/></g>`).join("")}
 <path d="M-19 7Q-18 33 0 33Q18 33 19 7Q0 11-19 7" fill="#68342a" stroke="#533529" stroke-width="4" stroke-linejoin="round"/><path d="M-11 23Q0 17 12 23Q1 40-11 23" fill="#ff9491"/></g>`;
  }
  function qe(e, t, a, r) {
    return `<path transform="translate(${e} ${t}) scale(${a / 20})" d="M0-23C4-6 4-4 19 0C4 3 3 7 0 23C-3 7-4 4-19 0C-4-3-3-6 0-23" fill="${r}"/>`;
  }
  let Ce = 0;
  function B(e, t = false) {
    const [a, [r, o, i], d, b, R, j, Y] = m[e],
      u = "f" + ++Ce,
      q = je(d, R),
      C = `<defs><linearGradient id="${u}" x2=".3" y2="1"><stop stop-color="#${r}"/><stop offset="1" stop-color="#${o}"/></linearGradient></defs>${Y}<path d="${q}" transform="translate(0 8)" fill="#${i}" stroke="#${i}" stroke-width="9"/><path d="${q}" stroke="#${i}" stroke-width="8" fill="url(#${u})" stroke-linejoin="round"/>${j}${le(b)}`;
    return t ? `<svg viewBox="0 0 600 520" class="pic" aria-hidden="true">${C}</svg>` : C;
  }
  function _() {
    return [
      [65, 72, 14, "#ffcb4c"],
      [507, 393, 16, "#ffc642"],
      [111, 335, 11, "#76d8ca"],
      [539, 119, 11, "#9ddada"],
      [96, 93, 7, "#ffd874"],
      [494, 368, 7, "#ffac69"],
    ]
      .map((e) => qe(...e))
      .join("");
  }
  function oe(e, t) {
    return t ? _() + B(e) : e === 0 ? _() + le(m[0][3], true) : "";
  }
  const re = "forest_draw_n1",
    n = {
      level: 0,
      mode: 0,
      color: 0,
      sound: true,
      progress: {},
      medals: {},
    };
  try {
    Object.assign(n, JSON.parse(localStorage.getItem(re)) || {});
  } catch {}
  const U = ["顺数", "倒数", "跳数"],
    Te = ["up", "down", "even"],
    O = ["#288df3", "#0ab48b", "#995fe8", "#ff6076", "#f29924"],
    ee = ["天蓝", "薄荷绿", "紫罗兰", "玫红", "橙黄"];
  let g = [],
    l = 0,
    v = 0,
    c = false,
    h = null,
    p = "",
    E = null,
    ce = false,
    de,
    te,
    ue,
    X,
    fe,
    he = true,
    Z = 0,
    y = 0;
  const J = new Audio(),
    I = new Audio();
  J.preload = I.preload = "none";
  function T(e, t = false) {
    clearTimeout(X);
    !(!n.sound && !t) &&
      (J.pause(),
      (J.src = ie("./audio/" + e + ".mp3")),
      J.play().catch((a) => {
        a.name !== "AbortError" && a.name !== "NotAllowedError" && F("声音没有加载好，再点一次吧");
      }));
  }
  function k(e, t = 0.38) {
    n.sound && (I.pause(), (I.src = ie("./audio/" + e + ".mp3")), (I.volume = t), I.play().catch(() => {}));
  }
  function P() {
    clearTimeout(X);
    I.pause();
    J.pause();
  }
  function ve() {
    getById("sound").innerHTML = f(n.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-pressed", n.sound);
    getById("sound").title = n.sound ? "关闭声音" : "开启声音";
  }
  function K() {
    try {
      localStorage.setItem(re, JSON.stringify(n));
    } catch {
      he = false;
    }
  }
  function F(e) {
    getById("toast").hidden = false;
    getById("toast").textContent = e;
    clearTimeout(te);
    te = setTimeout(() => (getById("toast").hidden = true), 1550);
  }
  function N() {
    return n.mode + "-" + n.level;
  }
  function Q() {
    return m.filter((e, t) => n.medals[t]).length;
  }
  function L(e, t = n.mode, a = v) {
    return t === 1 ? a - e : t === 2 ? 2 * (e + 1) : e + 1;
  }
  function G() {
    const e = L(v - 1);
    return n.mode === 2
      ? "每次加 2，从 2 连到 " + e
      : n.mode === 1
        ? "从 " + v + " 倒着数到 1"
        : "从 1 开始，按顺序连到 " + v;
  }
  function He() {
    const e = Q();
    getById("badge").hidden = !e;
    getById("badge").textContent = e;
    getById("level").textContent = "第 " + (n.level + 1) + " 关";
    getById("count").innerHTML = `<b>${l}</b><span> / ${v}</span>`;
    getById("track").setAttribute("aria-valuemax", v);
    getById("track").setAttribute("aria-valuenow", l);
    getById("track").classList.toggle("complete", c);
    getById("fill").style.width = (l / v) * 100 + "%";
    getById("undo").disabled = l === 0 || c;
    getById("reset").disabled = l === 0;
    getById("rule").textContent = c ? "本关已完成 · " + U[n.mode] : G();
    getById("cue").textContent = c ? "连好啦！" : l ? "接着找" : "请找到";
    getById("number").textContent = c ? m[n.level][0] : L(l);
    getById("bubble").classList.toggle("good", c);
    getById("bubble").setAttribute("aria-label", c ? "听通关鼓励" : "听数字 " + L(l));
    getById("hint").disabled = c;
    getById("hint").innerHTML = c ? f("star") + "查看贴纸" : f("bulb") + "提示一下";
    c && (getById("hint").disabled = false);
    getById("readout").textContent = c ? "连线完成，画出了" + m[n.level][0] : "请找数字 " + L(l);
  }
  function pe(e) {
    n.color = e;
    K();
    document.documentElement.style.setProperty("--ink", O[e]);
    getById("colors").innerHTML = O.map(
      (t, a) =>
        `<button class="swatch" data-go="color" data-i="${a}" style="--sw:${t}" aria-label="${ee[a]}画笔" title="${ee[a]}画笔" aria-pressed="${e === a}">${e === a ? f("tick") : ""}</button>`,
    ).join("");
  }
  function xe() {
    getById("modes").innerHTML = U.map(
      (e, t) => `<button data-go="mode" data-i="${t}" aria-pressed="${t === n.mode}">${e}</button>`,
    ).join("");
  }
  function Pe() {
    getById("paint").setAttribute("d", l > 1 ? "M" + g.slice(0, l).join("L") + (c ? "Z" : "") : "");
    getById("ghost").setAttribute("d", "");
  }
  function D() {
    for (const [e, t] of [...getById("spots").children].entries())
      ((t.className =
        "dot" +
        (e < l ? " passed" : "") +
        (e === l - 1 ? " head" : "") +
        (l === 0 && e === 0 ? " start" : "")),
        (t.tabIndex = e < l ? -1 : 0),
        t.setAttribute("aria-label", L(e) + (e < l ? " 已连" : "")));
    Pe();
    He();
  }
  function Ae() {
    clearTimeout(fe);
    getById("paper").classList.remove("closing");
    H();
    A();
    P();
    getById("art").innerHTML = oe(n.level, c);
    getById("paper").classList.toggle("success", c);
    getById("toolbar").hidden = c;
    getById("finish").hidden = !c;
    getById("spots").hidden = c;
    getById("strings").style.visibility = c ? "hidden" : "visible";
    getById("next").innerHTML = (n.level === 23 ? "去贴纸册" : "下一关") + f("right");
    getById("field").className = v > 16 ? "dense" : v >= 12 ? "normal" : "easy";
    getById("spots").innerHTML = g
      .map(
        ([e, t], a) =>
          `<button class="dot" style="left:${e / 6}%;top:${t / 5.2}%" data-n="${a}"><span>${L(a)}</span></button>`,
      )
      .join("");
    getById("sparkles").innerHTML = "";
    D();
    xe();
    ve();
  }
  function W(e, t = n.mode, a = false) {
    p && S();
    n.level = e;
    n.mode = t;
    g = m[e][2];
    v = g.length;
    l = a ? 0 : Math.max(0, Math.min(v - 1, n.progress[N()] || 0));
    c = false;
    n.progress[N()] = l;
    K();
    Ae();
  }
  function me() {
    l < 1 || c || (A(), P(), H(), k("back"), l--, (n.progress[N()] = l), K(), D());
  }
  function H() {
    clearTimeout(de);
    clearTimeout(ue);
    getById("guide").setAttribute("d", "");
    ce = false;
    ne(".dot.hint,.dot.bad").forEach((e) => e.classList.remove("hint", "bad"));
    getById("bubble").classList.remove("oops");
  }
  function ze() {
    if (c) {
      M("album");
      return;
    }
    H();
    P();
    k("magic", 0.3);
    T("find");
    ce = true;
    getById("spots").children[l].classList.add("hint");
    l && getById("guide").setAttribute("d", "M" + g[l - 1] + "L" + g[l]);
    de = setTimeout(H, 4400);
  }
  function be(e) {
    if (c || p || e < l) return;
    const t = getById("spots").children[e];
    t &&
      (H(),
      k("soft", 0.23),
      T("oops"),
      getById("bubble").classList.add("oops"),
      t.classList.add("bad"),
      (ue = setTimeout(() => {
        t.classList.remove("bad");
        getById("bubble").classList.remove("oops");
      }, 540)));
  }
  function V(e) {
    e !== l ||
      c ||
      p ||
      (H(),
      l++,
      k("b" + ((l - 1) % 8), 0.22),
      T("n" + L(e)),
      (c = l === v),
      c
        ? (delete n.progress[N()], (n.medals[n.level] = (n.medals[n.level] || 0) | (1 << n.mode)))
        : (n.progress[N()] = l),
      K(),
      D(),
      c &&
        (A(),
        getById("paper").classList.add("closing"),
        (getById("toolbar").hidden = true),
        (getById("finish").hidden = false),
        (fe = setTimeout(() => {
          getById("paper").classList.remove("closing");
          getById("paper").classList.add("success");
          getById("spots").hidden = true;
          getById("strings").style.visibility = "hidden";
          getById("art").innerHTML = oe(n.level, true);
          getById("sparkles").innerHTML = Array.from(
            {
              length: 21,
            },
            (t, a) =>
              `<i style="--x:${3 + Math.random() * 94}%;--d:${Math.random() * 0.55}s;--r:${Math.random() * 110 - 55}deg;background:${O[a % 5]}"></i>`,
          ).join("");
          !(p || document.hidden) &&
            (k("chime", 0.38), (X = setTimeout(() => T(n.level % 2 ? "nice" : "win"), 1060)));
        }, 485))));
  }
  function A() {
    h = null;
    getById("ghost").setAttribute("d", "");
  }
  function ke(e) {
    const t = getById("field").getBoundingClientRect();
    return [((e.clientX - t.left) * 600) / t.width, ((e.clientY - t.top) * 520) / t.height];
  }
  function ge() {
    const e = getById("field").clientWidth;
    return Math.max(28, Math.min(v > 11 ? 34 : 45, Math.max(31, 13200 / e)));
  }
  const $ = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
  function Ze(e) {
    let t = ge(),
      a = -1;
    for (let r = 0; r < g.length; r++) {
      const o = $(e, g[r]);
      o <= t && ((t = o), (a = r));
    }
    return a;
  }
  function Ie(e, t, a) {
    const r = t[0] - e[0],
      o = t[1] - e[1],
      i = Math.min(1, Math.max(0, ((a[0] - e[0]) * r + (a[1] - e[1]) * o) / (r * r + o * o || 1)));
    return {
      dist: $([e[0] + r * i, e[1] + o * i], a),
      t: i,
    };
  }
  const x = getById("field");
  x.addEventListener("pointerdown", (e) => {
    if (c || p || h || e.button !== 0) return;
    const t = ke(e),
      a = Ze(t);
    if (a !== l && !(l && a === l - 1)) {
      a >= l && be(a);
      return;
    }
    e.preventDefault();
    h = {
      id: e.pointerId,
      last: t,
    };
    x.setPointerCapture(e.pointerId);
    a === l && V(l);
  });
  function Me(e) {
    if (!h || h.id !== e.pointerId || p || c) return;
    const t = ke(e),
      a = h.last;
    let r = -1;
    for (; h && l < v;) {
      const o = Ie(a, t, g[l]);
      if (o.t < r || o.dist > ge()) break;
      r = o.t;
      V(l);
    }
    h &&
      ((h.last = t),
      l && $(t, g[l - 1]) > 19
        ? getById("ghost").setAttribute("d", "M" + g[l - 1] + "L" + t)
        : getById("ghost").setAttribute("d", ""));
  }
  x.addEventListener("pointermove", Me);
  x.addEventListener("pointerup", (e) => {
    (h == null ? undefined : h.id) === e.pointerId && (Me(e), A());
  });
  for (const e of ["pointercancel", "lostpointercapture"])
    x.addEventListener(e, (t) => {
      (h == null ? undefined : h.id) === t.pointerId && A();
    });
  x.addEventListener("click", (e) => {
    const t = e.target.closest("[data-n]");
    if (t && e.detail === 0 && !c && !p) {
      let a = +t.dataset.n;
      a === l
        ? (V(a),
          c ||
            getById("spots").children[l].focus({
              preventScroll: true,
            }))
        : be(a);
    }
  });
  x.addEventListener("contextmenu", (e) => e.preventDefault());
  let w = "";
  function S() {
    p = "";
    w = "";
    P();
    getById("shield").hidden = true;
    getById("inside").innerHTML = "";
    getById("shell").inert = false;
    document.body.classList.remove("covered");
    E == null ||
      E.focus({
        preventScroll: true,
      });
  }
  function se(e) {
    return (
      '<span class="marks">' +
      U.map((t, a) => `<i class="${n.medals[e] & (1 << a) ? "gold" : ""}">${f("star")}</i>`).join("") +
      "</span>"
    );
  }
  const z = (e, t, a = "light", r = "") => `<button class="${a}" data-go="${e}" data-i="${r}">${t}</button>`;
  function M(e, t = "") {
    A();
    H();
    P();
    p || ((E = document.activeElement), (Z = Math.floor(n.level / 8)));
    p = e;
    w = t;
    getById("shell").inert = true;
    document.body.classList.add("covered");
    getById("shield").hidden = false;
    getById("dialog").className = "d-" + e;
    getById("return").hidden = !t;
    getById("heading").textContent = {
      levels: "选择关卡",
      album: "我的贴纸册",
      help: "怎么玩",
      sticker: m[y][0],
      save: "保存图片",
      reset: "重新开始？",
    }[e];
    let a = "";
    if (
      (e === "levels" &&
        (a = `<div class="pages">${["入门", "进阶", "挑战"].map((r, o) => `<button data-go="page" data-i="${o}" aria-pressed="${Z === o}">${r}<small>${o * 8 + 1} ~ ${o * 8 + 8} 关</small></button>`).join("")}</div>
 <div class="choices">${m
   .slice(Z * 8, Z * 8 + 8)
   .map((r, o) => {
     const i = Z * 8 + o;
     return `<button class="levelChoice ${n.level === i ? "selected" : ""}" data-go="choose" data-i="${i}">
 <b>第 ${i + 1} 关</b><div class="preview">${n.medals[i] ? B(i, true) : `<svg viewBox="0 0 600 520">${r[2].map((d) => `<circle cx="${d[0]}" cy="${d[1]}" r="22" fill="#479bed"/>`).join("")}</svg>`}</div>
 <small>${r[2].length} 个点</small>${se(i)}</button>`;
   })
   .join("")}</div><p class="note">每关可直接玩，顺数、倒数、跳数各得一颗星。</p>`),
      e === "album")
    ) {
      const r = m.map((o, i) => [1, 2, 4].filter((d) => d & n.medals[i]).length).reduce((o, i) => o + i, 0);
      a = `<div class="albumCount">${f("book")}贴纸 ${Q()} / 24　${f("star")}星星 ${r} / 72</div>
 <p class="note">${Q() === 24 ? "收集齐啦！点贴纸可以保存。" : "每连成一幅画，就能收集一张贴纸。"}</p>
 <div class="album">${m.map((o, i) => `<button data-go="${n.medals[i] ? "sticker" : "choose"}" data-i="${i}" class="${n.medals[i] ? "got" : "missing"}">${n.medals[i] ? B(i, true) : f("lock")}<b>${n.medals[i] ? o[0] : "第 " + (i + 1) + " 关"}</b></button>`).join("")}</div>`;
    }
    e === "sticker" &&
      (a = `<div class="one">${B(y, true)}${se(y)}
 <p>${U.map((r, o) => `<span class="${n.medals[y] & (1 << o) ? "earned" : ""}">${r}</span>`).join("")}</p>
 <div class="duo">${z("choose", f("play") + "玩这一关", "light", y)}${z("keep", f("save") + "保存贴纸", "primary", y)}</div></div>`);
    e === "help" &&
      (a = `<article class="manual">
 <div class="duo">${z("listen", f("sound") + "听玩法") + z("sheet", f("save") + "保存练习纸", "primary")}</div>
 <h3>从发光的数字开始</h3><p>可以依次点数字，也可以按住起点，一路滑到下一个数字。中途松手没关系，点下一个数或从刚连好的点继续。最后一个点会自动封口。</p>
 <h3>三种玩法</h3><p>顺数，从 1 开始。倒数，从最大的数往回数。跳数，从 2 开始，每次加 2。三种玩法分别保存进度。</p>
 <h3>找不到下一个数字？</h3><p>点小灯泡，下一颗数字会发光。点小熊猫旁的数字就能听报数。点画笔换线条颜色，点撤销可以退回一步。</p>
 <h3>给家长</h3><p>保存练习纸后可打印出来，用铅笔连线。24 关共 72 颗星。${he ? "进度仅存在当前浏览器，清理浏览器数据会丢失记录。" : "当前浏览器无法保存进度，关闭页面后可能丢失记录。"}语音为预先合成。声音开关控制自动报数和提示音，手动点读仍可用。</p></article>`);
    e === "reset" &&
      (a = `<div class="confirm"><p>本关已连了 ${l} 个点，要从头再来吗？</p><div class="duo">${z("close", "继续连线") + z("clear", "重新开始", "primary")}</div></div>`);
    e === "save" && (a = '<div id="output">正在准备图片…</div>');
    getById("inside").innerHTML = a;
    getById("inside").scrollTop = 0;
    getById("close").focus({
      preventScroll: true,
    });
  }
  async function Ue(e, t, a = "") {
    M("save", a);
    const r = getById("output"),
      o = document.createElement("canvas"),
      i = o.getContext("2d"),
      d = m[e][0],
      b = m[e][2];
    o.width = 1500;
    o.height = t ? 1780 : 1310;
    const R = (u, q, C, Re) => {
      i.textAlign = "center";
      i.fillStyle = C;
      i.font = "bold " + Re + 'px "Microsoft YaHei",sans-serif';
      i.fillText(u, 750, q);
    };
    if (t) {
      i.fillStyle = "#fff";
      i.fillRect(0, 0, o.width, o.height);
      R("数字连线    第 " + (e + 1) + " 关", 133, "#253a50", 70);
      R(U[n.mode] + "　" + G(), 243, "#344659", 45);
      i.strokeStyle = "#bccad3";
      i.lineWidth = 3;
      i.strokeRect(60, 310, 1380, 1340);
      i.textAlign = "center";
      i.textBaseline = "middle";
      for (let u = 0; u < b.length; u++) {
        let q = 120 + 2.1 * b[u][0],
          C = 415 + 2.1 * b[u][1];
        i.fillStyle = u ? "white" : "#e5ebee";
        i.strokeStyle = "#354956";
        i.lineWidth = u ? 3 : 9;
        i.beginPath();
        i.arc(q, C, 45, 0, Math.PI * 2);
        i.fill();
        i.stroke();
        i.font = "bold 44px Arial";
        i.fillStyle = "#162539";
        i.fillText(L(u, n.mode, b.length), q, C + 2);
      }
      R("连到最后一个数字，再把起点和终点连起来。", 1710, "#344659", 36);
    } else {
      const u = new Image();
      u.src =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(
          '<svg width="1500" height="1300" viewBox="0 0 600 520" xmlns="http://www.w3.org/2000/svg">' +
            B(e) +
            "</svg>",
        );
      await u.decode();
      i.drawImage(u, 0, 5);
    }
    if (!r.isConnected) return;
    const j = o.toDataURL("image/png"),
      Y = t ? "数字连线-第" + (e + 1) + "关-" + U[n.mode] + "练习纸" : d + "-贴纸";
    getById("heading").textContent = t ? "打印练习纸" : "保存贴纸";
    r.innerHTML = `<img src="${j}" alt="${Y}"><a class="primary" href="${j}" download="${Y}.png">${f("save")}下载图片</a><p class="note">手机也可以长按图片保存</p>`;
  }
  function ae() {
    W(n.level, n.mode, true);
    k("back");
  }
  function Le() {
    w ? M(w, w === "sticker" ? "album" : "") : S();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go]");
    if (!t || t.disabled || (p && !getById("dialog").contains(t))) return;
    const a = t.dataset.go,
      r = Number(t.dataset.i);
    switch (a) {
      case "mode":
        r !== n.mode && W(n.level, r);
        n.sound ? T(Te[r]) : F(G());
        break;
      case "sound":
        n.sound = !n.sound;
        K();
        P();
        ve();
        n.sound && k("pop");
        F(n.sound ? "报数和音效已开启" : "自动报数和音效已关闭");
        break;
      case "color":
        pe(r);
        k("pop", 0.22);
        break;
      case "say":
        T(c ? "win" : "n" + L(l), true);
        break;
      case "hint":
        c ? ((y = n.level), M("sticker", "album")) : ze();
        break;
      case "undo":
        me();
        break;
      case "reset":
        c || l <= 1 ? ae() : M("reset");
        break;
      case "clear":
        ae();
        break;
      case "help":
      case "levels":
      case "album":
        M(a);
        k("pop");
        break;
      case "listen":
        T("help", true);
        break;
      case "page":
        Z = r;
        M("levels");
        break;
      case "sticker":
        y = r;
        M("sticker", "album");
        break;
      case "choose":
        W(r);
        k("pop");
        break;
      case "next":
        n.level === 23 ? M("album") : (W(n.level + 1), k("pop"));
        break;
      case "close":
        S();
        break;
      case "return":
        Le();
        break;
      case "save":
      case "sheet":
      case "keep":
        Ue(
          a === "keep" ? r : n.level,
          a === "sheet",
          a === "sheet" ? "help" : a === "keep" ? "sticker" : "",
        ).catch(() => {
          getById("output") && (getById("output").textContent = "当前浏览器无法生成图片，请换用系统浏览器。");
        });
        break;
    }
  });
  getById("shield").onclick = (e) => {
    e.target === getById("shield") && S();
  };
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && p && Le();
    !p && e.key === "Backspace" && !c && (e.preventDefault(), me());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (P(), A());
  });
  document.querySelector(".binding").innerHTML = "<i></i>".repeat(10);
  W(n.level);
  pe(n.color);
})();
