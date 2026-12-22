"use strict";

(() => {
  const D = {
      ask: "audio/ask.mp3?v=df1dc664fd",
      d1: "audio/d1.mp3?v=7cbff44243",
      d15: "audio/d15.mp3?v=3f2af13f85",
      d30: "audio/d30.mp3?v=9da865991b",
      d5: "audio/d5.mp3?v=5e237bc5c7",
      d60: "audio/d60.mp3?v=0ffb17a777",
      finish: "audio/finish.mp3?v=7b34d70aff",
      half: "audio/half.mp3?v=449f39e79d",
      hint: "audio/hint.mp3?v=47bf4eebdc",
      hour: "audio/hour.mp3?v=a18b0a9c56",
      lamp: "audio/lamp.mp3?v=40b14dd175",
      minute: "audio/minute.mp3?v=7cfb7b3bf3",
      no: "audio/no.mp3?v=700033fd7e",
      out: "audio/out.mp3?v=34bd518179",
      quarter: "audio/quarter.mp3?v=09033731f1",
      right: "audio/right.mp3?v=ab6c025f45",
      set: "audio/set.mp3?v=bde2fa3ab1",
      t0: "audio/t0.mp3?v=63e2105ce0",
      t1: "audio/t1.mp3?v=385747f53f",
      t10: "audio/t10.mp3?v=33ec378d42",
      t100: "audio/t100.mp3?v=99626fe654",
      t101: "audio/t101.mp3?v=2bdcae336e",
      t102: "audio/t102.mp3?v=a086b4be92",
      t103: "audio/t103.mp3?v=a1422633b2",
      t104: "audio/t104.mp3?v=4d004dd760",
      t105: "audio/t105.mp3?v=3fba8ebac3",
      t106: "audio/t106.mp3?v=ccf18187cd",
      t107: "audio/t107.mp3?v=a656e24e27",
      t108: "audio/t108.mp3?v=87020beda2",
      t109: "audio/t109.mp3?v=406be51618",
      t11: "audio/t11.mp3?v=c41b651f72",
      t110: "audio/t110.mp3?v=48e5c3dcba",
      t111: "audio/t111.mp3?v=ce871a5f06",
      t112: "audio/t112.mp3?v=efe5cf6ac7",
      t113: "audio/t113.mp3?v=f93e6853ac",
      t114: "audio/t114.mp3?v=f4da6fe355",
      t115: "audio/t115.mp3?v=ff1f9d7d0b",
      t116: "audio/t116.mp3?v=e56c1cd216",
      t117: "audio/t117.mp3?v=ba6fae3e4e",
      t118: "audio/t118.mp3?v=237c2c66cd",
      t119: "audio/t119.mp3?v=d62ef969d7",
      t12: "audio/t12.mp3?v=455dcb9d5c",
      t120: "audio/t120.mp3?v=bf89349ef8",
      t121: "audio/t121.mp3?v=d2c4d08097",
      t122: "audio/t122.mp3?v=ed4310e1c3",
      t123: "audio/t123.mp3?v=9e1be5565d",
      t124: "audio/t124.mp3?v=9b1165906d",
      t125: "audio/t125.mp3?v=b083a90f89",
      t126: "audio/t126.mp3?v=53844b9de5",
      t127: "audio/t127.mp3?v=d5f4b2ec4f",
      t128: "audio/t128.mp3?v=7a6bbfe4cf",
      t129: "audio/t129.mp3?v=0dbe504329",
      t13: "audio/t13.mp3?v=5e965b4bf8",
      t130: "audio/t130.mp3?v=250ace4305",
      t131: "audio/t131.mp3?v=8fb4458d19",
      t132: "audio/t132.mp3?v=0a40b0559b",
      t133: "audio/t133.mp3?v=3878192c6e",
      t134: "audio/t134.mp3?v=46d93071f5",
      t135: "audio/t135.mp3?v=3c216399f7",
      t136: "audio/t136.mp3?v=50cd3e5e15",
      t137: "audio/t137.mp3?v=1d4efea522",
      t138: "audio/t138.mp3?v=0e965a16f6",
      t139: "audio/t139.mp3?v=b0708eda14",
      t14: "audio/t14.mp3?v=5324abe8cb",
      t140: "audio/t140.mp3?v=174efff4c8",
      t141: "audio/t141.mp3?v=d6d7f17918",
      t142: "audio/t142.mp3?v=4499faab45",
      t143: "audio/t143.mp3?v=4101eb760f",
      t144: "audio/t144.mp3?v=d0caca3a22",
      t145: "audio/t145.mp3?v=80b35d3b95",
      t146: "audio/t146.mp3?v=4dce51f54c",
      t147: "audio/t147.mp3?v=33a91907a4",
      t148: "audio/t148.mp3?v=8962a7d3c5",
      t149: "audio/t149.mp3?v=5d4d97d670",
      t15: "audio/t15.mp3?v=4d1eb8bde8",
      t150: "audio/t150.mp3?v=65379903ea",
      t151: "audio/t151.mp3?v=c183d5b508",
      t152: "audio/t152.mp3?v=ac7c292d03",
      t153: "audio/t153.mp3?v=f9a1f61d0a",
      t154: "audio/t154.mp3?v=6b3972434b",
      t155: "audio/t155.mp3?v=20fdb8fd34",
      t156: "audio/t156.mp3?v=97b64e949d",
      t157: "audio/t157.mp3?v=76de99bf27",
      t158: "audio/t158.mp3?v=7294e68a91",
      t159: "audio/t159.mp3?v=b76b84d5f4",
      t16: "audio/t16.mp3?v=2b03dd9e2f",
      t160: "audio/t160.mp3?v=a4761f0249",
      t161: "audio/t161.mp3?v=710154828d",
      t162: "audio/t162.mp3?v=4361d8efcb",
      t163: "audio/t163.mp3?v=7ab7af8a8d",
      t164: "audio/t164.mp3?v=58612b2e6c",
      t165: "audio/t165.mp3?v=94a414a871",
      t166: "audio/t166.mp3?v=bbdb40cb02",
      t167: "audio/t167.mp3?v=2ce85616c4",
      t168: "audio/t168.mp3?v=d01c1754e1",
      t169: "audio/t169.mp3?v=3707a80430",
      t17: "audio/t17.mp3?v=8790f014e3",
      t170: "audio/t170.mp3?v=5666d56e0d",
      t171: "audio/t171.mp3?v=cd84edc41a",
      t172: "audio/t172.mp3?v=d72089940a",
      t173: "audio/t173.mp3?v=da69771bf3",
      t174: "audio/t174.mp3?v=17bcd0c518",
      t175: "audio/t175.mp3?v=80838e1469",
      t176: "audio/t176.mp3?v=c7f939a613",
      t177: "audio/t177.mp3?v=c07612a9ac",
      t178: "audio/t178.mp3?v=edf41047d4",
      t179: "audio/t179.mp3?v=0f8c54684d",
      t18: "audio/t18.mp3?v=f0ee98fa95",
      t180: "audio/t180.mp3?v=2e89b31f70",
      t181: "audio/t181.mp3?v=28d0ae7b87",
      t182: "audio/t182.mp3?v=8651aeb57f",
      t183: "audio/t183.mp3?v=f117f1a28e",
      t184: "audio/t184.mp3?v=163f62dcd7",
      t185: "audio/t185.mp3?v=271edd3282",
      t186: "audio/t186.mp3?v=07418057aa",
      t187: "audio/t187.mp3?v=4451f2e32a",
      t188: "audio/t188.mp3?v=fe2702af4d",
      t189: "audio/t189.mp3?v=8b6df1e23f",
      t19: "audio/t19.mp3?v=f40096f1db",
      t190: "audio/t190.mp3?v=78d3fde0bb",
      t191: "audio/t191.mp3?v=f7f4a60c5f",
      t192: "audio/t192.mp3?v=6940d3441f",
      t193: "audio/t193.mp3?v=5a8dc36769",
      t194: "audio/t194.mp3?v=40701ba271",
      t195: "audio/t195.mp3?v=1ecc6f3df8",
      t196: "audio/t196.mp3?v=bc24b6f92d",
      t197: "audio/t197.mp3?v=d4bf0ad384",
      t198: "audio/t198.mp3?v=94e05f7ea0",
      t199: "audio/t199.mp3?v=0e9f590d61",
      t2: "audio/t2.mp3?v=01d418f618",
      t20: "audio/t20.mp3?v=f89f7b4788",
      t200: "audio/t200.mp3?v=f704f054c1",
      t201: "audio/t201.mp3?v=c3a05c9168",
      t202: "audio/t202.mp3?v=cc2d973787",
      t203: "audio/t203.mp3?v=df0bffe619",
      t204: "audio/t204.mp3?v=d7863ddba0",
      t205: "audio/t205.mp3?v=03d2493555",
      t206: "audio/t206.mp3?v=77f33336bd",
      t207: "audio/t207.mp3?v=af6635e85f",
      t208: "audio/t208.mp3?v=23ffeb25bc",
      t209: "audio/t209.mp3?v=2f8dd46444",
      t21: "audio/t21.mp3?v=fb8079eba8",
      t210: "audio/t210.mp3?v=1c0799bd3d",
      t211: "audio/t211.mp3?v=ebda8bada2",
      t212: "audio/t212.mp3?v=cd8e72b499",
      t213: "audio/t213.mp3?v=983dfedb81",
      t214: "audio/t214.mp3?v=fd3b099c2e",
      t215: "audio/t215.mp3?v=6997eaf248",
      t216: "audio/t216.mp3?v=78af440054",
      t217: "audio/t217.mp3?v=9a3685d826",
      t218: "audio/t218.mp3?v=319231a38e",
      t219: "audio/t219.mp3?v=025f31ca40",
      t22: "audio/t22.mp3?v=b8940b6796",
      t220: "audio/t220.mp3?v=868fcf8927",
      t221: "audio/t221.mp3?v=346e48fe32",
      t222: "audio/t222.mp3?v=28c4090b75",
      t223: "audio/t223.mp3?v=b2d7bf5015",
      t224: "audio/t224.mp3?v=9511ad128c",
      t225: "audio/t225.mp3?v=ea78998a1f",
      t226: "audio/t226.mp3?v=367e9e8d42",
      t227: "audio/t227.mp3?v=46ff96d761",
      t228: "audio/t228.mp3?v=6a1e4ab6e6",
      t229: "audio/t229.mp3?v=ff15b9523b",
      t23: "audio/t23.mp3?v=f98ced6d2d",
      t230: "audio/t230.mp3?v=94f6d5f9e4",
      t231: "audio/t231.mp3?v=c841b91137",
      t232: "audio/t232.mp3?v=644e8becd4",
      t233: "audio/t233.mp3?v=dba9cba4da",
      t234: "audio/t234.mp3?v=9b9cf5ff08",
      t235: "audio/t235.mp3?v=0ed1da8adf",
      t236: "audio/t236.mp3?v=720de66241",
      t237: "audio/t237.mp3?v=ff77885c2c",
      t238: "audio/t238.mp3?v=c14e12ccdf",
      t239: "audio/t239.mp3?v=06ca58898f",
      t24: "audio/t24.mp3?v=a4a0260ae1",
      t240: "audio/t240.mp3?v=e6cc3481d8",
      t241: "audio/t241.mp3?v=e5a23edf23",
      t242: "audio/t242.mp3?v=3e29de0076",
      t243: "audio/t243.mp3?v=823ff5f70e",
      t244: "audio/t244.mp3?v=aebd252e57",
      t245: "audio/t245.mp3?v=8fa78a278e",
      t246: "audio/t246.mp3?v=c862e9d896",
      t247: "audio/t247.mp3?v=bd722686ec",
      t248: "audio/t248.mp3?v=5f7f8ce4f5",
      t249: "audio/t249.mp3?v=b78ee5e333",
      t25: "audio/t25.mp3?v=b7d8e2f894",
      t250: "audio/t250.mp3?v=c1faef5668",
      t251: "audio/t251.mp3?v=5f75388424",
      t252: "audio/t252.mp3?v=35ccb88733",
      t253: "audio/t253.mp3?v=108586c99e",
      t254: "audio/t254.mp3?v=6c4953a72e",
      t255: "audio/t255.mp3?v=d3f944655d",
      t256: "audio/t256.mp3?v=f228366883",
      t257: "audio/t257.mp3?v=f9a4481a43",
      t258: "audio/t258.mp3?v=d4fe4c9854",
      t259: "audio/t259.mp3?v=7a953776ea",
      t26: "audio/t26.mp3?v=bcd4969caa",
      t260: "audio/t260.mp3?v=95e1e3d760",
      t261: "audio/t261.mp3?v=00f4558164",
      t262: "audio/t262.mp3?v=ce357f8177",
      t263: "audio/t263.mp3?v=3f6c3ea899",
      t264: "audio/t264.mp3?v=3d004d5dce",
      t265: "audio/t265.mp3?v=db593f01f3",
      t266: "audio/t266.mp3?v=44508c546b",
      t267: "audio/t267.mp3?v=08a4db71e3",
      t268: "audio/t268.mp3?v=9201d150f4",
      t269: "audio/t269.mp3?v=3f362d9155",
      t27: "audio/t27.mp3?v=4443eff535",
      t270: "audio/t270.mp3?v=c79fe1eeaa",
      t271: "audio/t271.mp3?v=3e4483ef4d",
      t272: "audio/t272.mp3?v=7809f9fee4",
      t273: "audio/t273.mp3?v=d85b4f77d7",
      t274: "audio/t274.mp3?v=b15eaf12e3",
      t275: "audio/t275.mp3?v=a2fb0745cf",
      t276: "audio/t276.mp3?v=3a72aa9eec",
      t277: "audio/t277.mp3?v=24e8fc6b27",
      t278: "audio/t278.mp3?v=33de4fb376",
      t279: "audio/t279.mp3?v=13f9803943",
      t28: "audio/t28.mp3?v=fabb917488",
      t280: "audio/t280.mp3?v=12fe7c3f73",
      t281: "audio/t281.mp3?v=c65cf18213",
      t282: "audio/t282.mp3?v=88c588dc31",
      t283: "audio/t283.mp3?v=c94b26cf3b",
      t284: "audio/t284.mp3?v=dcb483bd32",
      t285: "audio/t285.mp3?v=f01cbba5b3",
      t286: "audio/t286.mp3?v=e28f394b47",
      t287: "audio/t287.mp3?v=a8e2db1111",
      t288: "audio/t288.mp3?v=717def9dbb",
      t289: "audio/t289.mp3?v=74b8aa20ca",
      t29: "audio/t29.mp3?v=da991a3e01",
      t290: "audio/t290.mp3?v=f6cbf73fc3",
      t291: "audio/t291.mp3?v=8b3857e979",
      t292: "audio/t292.mp3?v=65f581a859",
      t293: "audio/t293.mp3?v=fadee07db7",
      t294: "audio/t294.mp3?v=44318ec1a3",
      t295: "audio/t295.mp3?v=97b15c25d0",
      t296: "audio/t296.mp3?v=5145152d4d",
      t297: "audio/t297.mp3?v=22e8554a1f",
      t298: "audio/t298.mp3?v=6f472b0e8c",
      t299: "audio/t299.mp3?v=d6751f82ed",
      t3: "audio/t3.mp3?v=764abeeb3b",
      t30: "audio/t30.mp3?v=eb13b91a7a",
      t300: "audio/t300.mp3?v=5d8155a0fa",
      t301: "audio/t301.mp3?v=10b6e61255",
      t302: "audio/t302.mp3?v=562426a092",
      t303: "audio/t303.mp3?v=ed441e836a",
      t304: "audio/t304.mp3?v=934b9ecfad",
      t305: "audio/t305.mp3?v=b71174dd4f",
      t306: "audio/t306.mp3?v=ecf874c088",
      t307: "audio/t307.mp3?v=5f292807e6",
      t308: "audio/t308.mp3?v=ed4d5ec430",
      t309: "audio/t309.mp3?v=41ec268b1b",
      t31: "audio/t31.mp3?v=a5b53917b7",
      t310: "audio/t310.mp3?v=32fc7175d5",
      t311: "audio/t311.mp3?v=d71cfb0004",
      t312: "audio/t312.mp3?v=7aa0552fea",
      t313: "audio/t313.mp3?v=7090ea7a2f",
      t314: "audio/t314.mp3?v=34dd3e253a",
      t315: "audio/t315.mp3?v=d6e32fe090",
      t316: "audio/t316.mp3?v=cddecf90da",
      t317: "audio/t317.mp3?v=ff8f0357e0",
      t318: "audio/t318.mp3?v=6353efc44d",
      t319: "audio/t319.mp3?v=171fecd892",
      t32: "audio/t32.mp3?v=a1cc370f22",
      t320: "audio/t320.mp3?v=ef9d6c875f",
      t321: "audio/t321.mp3?v=0efa5b0696",
      t322: "audio/t322.mp3?v=1e69d26068",
      t323: "audio/t323.mp3?v=ea565d82e4",
      t324: "audio/t324.mp3?v=f0fd586641",
      t325: "audio/t325.mp3?v=2b76ec9fa3",
      t326: "audio/t326.mp3?v=465ec0606a",
      t327: "audio/t327.mp3?v=80cb85d9fc",
      t328: "audio/t328.mp3?v=4b69a595a2",
      t329: "audio/t329.mp3?v=2034231267",
      t33: "audio/t33.mp3?v=1bd150f070",
      t330: "audio/t330.mp3?v=445eb53ad2",
      t331: "audio/t331.mp3?v=d051e17923",
      t332: "audio/t332.mp3?v=59b8ab6798",
      t333: "audio/t333.mp3?v=cc68d57e63",
      t334: "audio/t334.mp3?v=1141a72087",
      t335: "audio/t335.mp3?v=fd78badb98",
      t336: "audio/t336.mp3?v=2b461578ae",
      t337: "audio/t337.mp3?v=5bb96ad07a",
      t338: "audio/t338.mp3?v=14deb35d0b",
      t339: "audio/t339.mp3?v=c6ca39d6e9",
      t34: "audio/t34.mp3?v=5dde7d85b8",
      t340: "audio/t340.mp3?v=b60fb96aa0",
      t341: "audio/t341.mp3?v=148af3625a",
      t342: "audio/t342.mp3?v=d73e378266",
      t343: "audio/t343.mp3?v=2dc7bcd7d5",
      t344: "audio/t344.mp3?v=db62baa90e",
      t345: "audio/t345.mp3?v=464ed957c7",
      t346: "audio/t346.mp3?v=15a5f0e58d",
      t347: "audio/t347.mp3?v=356d5c8184",
      t348: "audio/t348.mp3?v=3bca66f95f",
      t349: "audio/t349.mp3?v=f89532878e",
      t35: "audio/t35.mp3?v=1a7c805258",
      t350: "audio/t350.mp3?v=46cbe77c65",
      t351: "audio/t351.mp3?v=1ae748b0ea",
      t352: "audio/t352.mp3?v=27d8ce75fc",
      t353: "audio/t353.mp3?v=c501a3f955",
      t354: "audio/t354.mp3?v=ffa1103c93",
      t355: "audio/t355.mp3?v=b6ae6cc614",
      t356: "audio/t356.mp3?v=b69761f619",
      t357: "audio/t357.mp3?v=956292cb6b",
      t358: "audio/t358.mp3?v=dd02526661",
      t359: "audio/t359.mp3?v=c543aa9e19",
      t36: "audio/t36.mp3?v=08fb40556a",
      t360: "audio/t360.mp3?v=11d6c4a76c",
      t361: "audio/t361.mp3?v=113f700325",
      t362: "audio/t362.mp3?v=b592ae4692",
      t363: "audio/t363.mp3?v=dfbb334cb0",
      t364: "audio/t364.mp3?v=0467ab9a82",
      t365: "audio/t365.mp3?v=2ca4cd975e",
      t366: "audio/t366.mp3?v=5719cd0872",
      t367: "audio/t367.mp3?v=42e95453e5",
      t368: "audio/t368.mp3?v=1207a0e80c",
      t369: "audio/t369.mp3?v=d3027371d0",
      t37: "audio/t37.mp3?v=a5f551e795",
      t370: "audio/t370.mp3?v=9c493966f4",
      t371: "audio/t371.mp3?v=7e7f471724",
      t372: "audio/t372.mp3?v=885b6cea41",
      t373: "audio/t373.mp3?v=483b4bf2ea",
      t374: "audio/t374.mp3?v=ac4acebeb8",
      t375: "audio/t375.mp3?v=c3f5ce7c30",
      t376: "audio/t376.mp3?v=f6ad5844c8",
      t377: "audio/t377.mp3?v=30dad62348",
      t378: "audio/t378.mp3?v=e3fe23ffae",
      t379: "audio/t379.mp3?v=e6fe9fb7de",
      t38: "audio/t38.mp3?v=f7aca05d1f",
      t380: "audio/t380.mp3?v=90f8f41bec",
      t381: "audio/t381.mp3?v=a0735ac40e",
      t382: "audio/t382.mp3?v=2b767e7d17",
      t383: "audio/t383.mp3?v=790cd0264d",
      t384: "audio/t384.mp3?v=cae752fd6c",
      t385: "audio/t385.mp3?v=6410d28c56",
      t386: "audio/t386.mp3?v=af81f49f62",
      t387: "audio/t387.mp3?v=18afa392d3",
      t388: "audio/t388.mp3?v=8e97a2f56f",
      t389: "audio/t389.mp3?v=32d29cbc09",
      t39: "audio/t39.mp3?v=1916b4072b",
      t390: "audio/t390.mp3?v=435daab9a7",
      t391: "audio/t391.mp3?v=52dfc5c5e3",
      t392: "audio/t392.mp3?v=47228680f1",
      t393: "audio/t393.mp3?v=adbf2c42d2",
      t394: "audio/t394.mp3?v=1f0bdae487",
      t395: "audio/t395.mp3?v=15f5ae1643",
      t396: "audio/t396.mp3?v=f0b1f78d3a",
      t397: "audio/t397.mp3?v=b09cc9c315",
      t398: "audio/t398.mp3?v=9a5946c6cd",
      t399: "audio/t399.mp3?v=c67b7c3871",
      t4: "audio/t4.mp3?v=9dbf82c5e4",
      t40: "audio/t40.mp3?v=922f701d9b",
      t400: "audio/t400.mp3?v=a52f10fc46",
      t401: "audio/t401.mp3?v=29029e8ea1",
      t402: "audio/t402.mp3?v=4bed855131",
      t403: "audio/t403.mp3?v=ab1cbb2add",
      t404: "audio/t404.mp3?v=00f9f5a9a2",
      t405: "audio/t405.mp3?v=437130fb1d",
      t406: "audio/t406.mp3?v=c869c0c247",
      t407: "audio/t407.mp3?v=8dc9e97ff3",
      t408: "audio/t408.mp3?v=2dbcc29cd0",
      t409: "audio/t409.mp3?v=68a5517b36",
      t41: "audio/t41.mp3?v=6fe5995fec",
      t410: "audio/t410.mp3?v=d8b83a9ea3",
      t411: "audio/t411.mp3?v=3dda787c54",
      t412: "audio/t412.mp3?v=34861fb5e2",
      t413: "audio/t413.mp3?v=04e3b086c5",
      t414: "audio/t414.mp3?v=319c98692c",
      t415: "audio/t415.mp3?v=8a00ce511b",
      t416: "audio/t416.mp3?v=dfd173b934",
      t417: "audio/t417.mp3?v=87eea246b7",
      t418: "audio/t418.mp3?v=36b14093a7",
      t419: "audio/t419.mp3?v=2ecfc065fe",
      t42: "audio/t42.mp3?v=4e80f814ef",
      t420: "audio/t420.mp3?v=e596ebd215",
      t421: "audio/t421.mp3?v=e1ccafe4a9",
      t422: "audio/t422.mp3?v=1a7514e678",
      t423: "audio/t423.mp3?v=a3b6cb621f",
      t424: "audio/t424.mp3?v=c651908c5b",
      t425: "audio/t425.mp3?v=57c4eb37a8",
      t426: "audio/t426.mp3?v=6fce185f95",
      t427: "audio/t427.mp3?v=0eceb2e452",
      t428: "audio/t428.mp3?v=57c7fcb381",
      t429: "audio/t429.mp3?v=29bcd7b04c",
      t43: "audio/t43.mp3?v=e7626e1cb3",
      t430: "audio/t430.mp3?v=127a64cc34",
      t431: "audio/t431.mp3?v=02f2346756",
      t432: "audio/t432.mp3?v=a1442d94d2",
      t433: "audio/t433.mp3?v=2da048d6a0",
      t434: "audio/t434.mp3?v=50045cf757",
      t435: "audio/t435.mp3?v=2c5f9ee4d2",
      t436: "audio/t436.mp3?v=2dea2b5606",
      t437: "audio/t437.mp3?v=79eac154a4",
      t438: "audio/t438.mp3?v=b6c63bfac9",
      t439: "audio/t439.mp3?v=c6de854941",
      t44: "audio/t44.mp3?v=fa426804fe",
      t440: "audio/t440.mp3?v=10cc8938a4",
      t441: "audio/t441.mp3?v=ba161c1b20",
      t442: "audio/t442.mp3?v=79372d9982",
      t443: "audio/t443.mp3?v=603279c9bc",
      t444: "audio/t444.mp3?v=d6201b6dd1",
      t445: "audio/t445.mp3?v=7726bb07b2",
      t446: "audio/t446.mp3?v=e2bbc2fe45",
      t447: "audio/t447.mp3?v=9b713ff7b7",
      t448: "audio/t448.mp3?v=a45a634709",
      t449: "audio/t449.mp3?v=77ef03765e",
      t45: "audio/t45.mp3?v=4d59113c9a",
      t450: "audio/t450.mp3?v=b8b06f31d1",
      t451: "audio/t451.mp3?v=5b3433ee9e",
      t452: "audio/t452.mp3?v=28b1237070",
      t453: "audio/t453.mp3?v=f1d81adac7",
      t454: "audio/t454.mp3?v=2498b5c69c",
      t455: "audio/t455.mp3?v=4d34c44bb9",
      t456: "audio/t456.mp3?v=ae50f2527b",
      t457: "audio/t457.mp3?v=b2cf1ed4b4",
      t458: "audio/t458.mp3?v=9c9e29f8ae",
      t459: "audio/t459.mp3?v=d4f97f7a0b",
      t46: "audio/t46.mp3?v=12f479b47e",
      t460: "audio/t460.mp3?v=c22f8621b4",
      t461: "audio/t461.mp3?v=1f3579158d",
      t462: "audio/t462.mp3?v=9cd30b9aa4",
      t463: "audio/t463.mp3?v=d4e34d6f05",
      t464: "audio/t464.mp3?v=bb26f0defa",
      t465: "audio/t465.mp3?v=3c25d1dbff",
      t466: "audio/t466.mp3?v=c6cdd09747",
      t467: "audio/t467.mp3?v=d633fd7e8a",
      t468: "audio/t468.mp3?v=eef764ba7e",
      t469: "audio/t469.mp3?v=7456f27fc8",
      t47: "audio/t47.mp3?v=e9b16e90ea",
      t470: "audio/t470.mp3?v=42b7ba1da6",
      t471: "audio/t471.mp3?v=bbf8bcc71e",
      t472: "audio/t472.mp3?v=09a4161495",
      t473: "audio/t473.mp3?v=c310511a98",
      t474: "audio/t474.mp3?v=0b96fa4d20",
      t475: "audio/t475.mp3?v=20516009e7",
      t476: "audio/t476.mp3?v=9809a0e5ed",
      t477: "audio/t477.mp3?v=8cdbe0912b",
      t478: "audio/t478.mp3?v=9d5aecb68b",
      t479: "audio/t479.mp3?v=aa34354550",
      t48: "audio/t48.mp3?v=340ecd7d4f",
      t480: "audio/t480.mp3?v=caed7736aa",
      t481: "audio/t481.mp3?v=f4730ae17c",
      t482: "audio/t482.mp3?v=a460b09929",
      t483: "audio/t483.mp3?v=0e9fa69ea5",
      t484: "audio/t484.mp3?v=742f6eaa14",
      t485: "audio/t485.mp3?v=b83f99f8e2",
      t486: "audio/t486.mp3?v=bbc6ab9ebe",
      t487: "audio/t487.mp3?v=6812fea0e1",
      t488: "audio/t488.mp3?v=398693d792",
      t489: "audio/t489.mp3?v=143a4a8afe",
      t49: "audio/t49.mp3?v=66d0d309cf",
      t490: "audio/t490.mp3?v=4bdb75964d",
      t491: "audio/t491.mp3?v=67d0168d2c",
      t492: "audio/t492.mp3?v=a0c18ba76b",
      t493: "audio/t493.mp3?v=16db71a364",
      t494: "audio/t494.mp3?v=69ff184e99",
      t495: "audio/t495.mp3?v=8112446bed",
      t496: "audio/t496.mp3?v=685ed40357",
      t497: "audio/t497.mp3?v=be8ce8f921",
      t498: "audio/t498.mp3?v=2b84712dab",
      t499: "audio/t499.mp3?v=046dcbf769",
      t5: "audio/t5.mp3?v=461b1cc7f0",
      t50: "audio/t50.mp3?v=7ecf764d7a",
      t500: "audio/t500.mp3?v=1c387d3692",
      t501: "audio/t501.mp3?v=b73e6a635a",
      t502: "audio/t502.mp3?v=7a374678c9",
      t503: "audio/t503.mp3?v=f9900d1ecc",
      t504: "audio/t504.mp3?v=9fe88018fc",
      t505: "audio/t505.mp3?v=2d2d6deb0d",
      t506: "audio/t506.mp3?v=4acae30aeb",
      t507: "audio/t507.mp3?v=5919468e1c",
      t508: "audio/t508.mp3?v=2134ea7d4c",
      t509: "audio/t509.mp3?v=391f92b91d",
      t51: "audio/t51.mp3?v=8129b31c38",
      t510: "audio/t510.mp3?v=50cb2bbe86",
      t511: "audio/t511.mp3?v=27b670b0b4",
      t512: "audio/t512.mp3?v=8122cca2e2",
      t513: "audio/t513.mp3?v=7d01955f12",
      t514: "audio/t514.mp3?v=5ad548c6f1",
      t515: "audio/t515.mp3?v=44fd12defe",
      t516: "audio/t516.mp3?v=43642ed292",
      t517: "audio/t517.mp3?v=9b6a1b0d22",
      t518: "audio/t518.mp3?v=6299916ba4",
      t519: "audio/t519.mp3?v=dbae0866c5",
      t52: "audio/t52.mp3?v=49909217b4",
      t520: "audio/t520.mp3?v=969faf8cff",
      t521: "audio/t521.mp3?v=fab9d48b5c",
      t522: "audio/t522.mp3?v=992492a0c8",
      t523: "audio/t523.mp3?v=c3f6744890",
      t524: "audio/t524.mp3?v=75f8b64ba8",
      t525: "audio/t525.mp3?v=be43221677",
      t526: "audio/t526.mp3?v=913793fd79",
      t527: "audio/t527.mp3?v=941b3b3ea3",
      t528: "audio/t528.mp3?v=01655c2f06",
      t529: "audio/t529.mp3?v=54f98a70e2",
      t53: "audio/t53.mp3?v=b6024e99b0",
      t530: "audio/t530.mp3?v=23ad56b988",
      t531: "audio/t531.mp3?v=ea2169eab6",
      t532: "audio/t532.mp3?v=8d55837754",
      t533: "audio/t533.mp3?v=6064789a67",
      t534: "audio/t534.mp3?v=426737b6b5",
      t535: "audio/t535.mp3?v=a27de6ae58",
      t536: "audio/t536.mp3?v=21bbfe4228",
      t537: "audio/t537.mp3?v=db9b5e65e3",
      t538: "audio/t538.mp3?v=9e6836c236",
      t539: "audio/t539.mp3?v=85496f1762",
      t54: "audio/t54.mp3?v=997dd14556",
      t540: "audio/t540.mp3?v=ac89dd936a",
      t541: "audio/t541.mp3?v=ddcfcef846",
      t542: "audio/t542.mp3?v=ef0d47cf50",
      t543: "audio/t543.mp3?v=15cf501873",
      t544: "audio/t544.mp3?v=1471f0fea1",
      t545: "audio/t545.mp3?v=70e95c17fd",
      t546: "audio/t546.mp3?v=985ef45869",
      t547: "audio/t547.mp3?v=06c9a693b5",
      t548: "audio/t548.mp3?v=53646dc8a9",
      t549: "audio/t549.mp3?v=766b2907b2",
      t55: "audio/t55.mp3?v=233fdabfef",
      t550: "audio/t550.mp3?v=2132b422f5",
      t551: "audio/t551.mp3?v=d9cc41c3a2",
      t552: "audio/t552.mp3?v=0e32215e14",
      t553: "audio/t553.mp3?v=6f47e1c7ef",
      t554: "audio/t554.mp3?v=f53ba9b5b7",
      t555: "audio/t555.mp3?v=4d1e1f5415",
      t556: "audio/t556.mp3?v=6b4bac7490",
      t557: "audio/t557.mp3?v=a358eab565",
      t558: "audio/t558.mp3?v=1fe004a88f",
      t559: "audio/t559.mp3?v=683bbfefef",
      t56: "audio/t56.mp3?v=d678401db4",
      t560: "audio/t560.mp3?v=f04c3b212a",
      t561: "audio/t561.mp3?v=bd99a1831b",
      t562: "audio/t562.mp3?v=040f6a3222",
      t563: "audio/t563.mp3?v=75d4cd49cc",
      t564: "audio/t564.mp3?v=eee3d3a3bf",
      t565: "audio/t565.mp3?v=21d4cd706b",
      t566: "audio/t566.mp3?v=01e7d06dc6",
      t567: "audio/t567.mp3?v=bf869ef8d2",
      t568: "audio/t568.mp3?v=6c956b107d",
      t569: "audio/t569.mp3?v=c0e9d5bd30",
      t57: "audio/t57.mp3?v=0fa5ffb1c1",
      t570: "audio/t570.mp3?v=f657699cbb",
      t571: "audio/t571.mp3?v=8e157b5a87",
      t572: "audio/t572.mp3?v=66411c9161",
      t573: "audio/t573.mp3?v=6b40d9db0c",
      t574: "audio/t574.mp3?v=f8d7956cc9",
      t575: "audio/t575.mp3?v=24902f4f01",
      t576: "audio/t576.mp3?v=b61c0e2ecc",
      t577: "audio/t577.mp3?v=947c2803dd",
      t578: "audio/t578.mp3?v=a5ac393e2b",
      t579: "audio/t579.mp3?v=9a347d0485",
      t58: "audio/t58.mp3?v=8ca8386a34",
      t580: "audio/t580.mp3?v=8c3d370520",
      t581: "audio/t581.mp3?v=2afbf0cd93",
      t582: "audio/t582.mp3?v=6ff6a7aa79",
      t583: "audio/t583.mp3?v=47af8828d3",
      t584: "audio/t584.mp3?v=deeec3450c",
      t585: "audio/t585.mp3?v=b754876fb7",
      t586: "audio/t586.mp3?v=3ecfcb3874",
      t587: "audio/t587.mp3?v=5bdb3d24f9",
      t588: "audio/t588.mp3?v=0d73c6700a",
      t589: "audio/t589.mp3?v=1cba1acaaa",
      t59: "audio/t59.mp3?v=8994a8f860",
      t590: "audio/t590.mp3?v=be1c27e942",
      t591: "audio/t591.mp3?v=12100c7482",
      t592: "audio/t592.mp3?v=e702ae51db",
      t593: "audio/t593.mp3?v=00787a57e8",
      t594: "audio/t594.mp3?v=8ec949df2a",
      t595: "audio/t595.mp3?v=3097ea29e4",
      t596: "audio/t596.mp3?v=3d36dd903e",
      t597: "audio/t597.mp3?v=7acb148643",
      t598: "audio/t598.mp3?v=4fcb1907aa",
      t599: "audio/t599.mp3?v=43f8ea9986",
      t6: "audio/t6.mp3?v=ec6b9dd7f3",
      t60: "audio/t60.mp3?v=fcb15f9e6b",
      t600: "audio/t600.mp3?v=66ee2f61fd",
      t601: "audio/t601.mp3?v=c450391152",
      t602: "audio/t602.mp3?v=44ebc25b23",
      t603: "audio/t603.mp3?v=2cea6f09b9",
      t604: "audio/t604.mp3?v=6a83c6c8fd",
      t605: "audio/t605.mp3?v=b19f785d49",
      t606: "audio/t606.mp3?v=a30ea59453",
      t607: "audio/t607.mp3?v=b0b3e14b48",
      t608: "audio/t608.mp3?v=74129a12d9",
      t609: "audio/t609.mp3?v=935ee555fe",
      t61: "audio/t61.mp3?v=17ba958813",
      t610: "audio/t610.mp3?v=1d20df7597",
      t611: "audio/t611.mp3?v=f758ff2df3",
      t612: "audio/t612.mp3?v=14721dbbe4",
      t613: "audio/t613.mp3?v=8de114b99e",
      t614: "audio/t614.mp3?v=0cd56719d6",
      t615: "audio/t615.mp3?v=47cf38ce1b",
      t616: "audio/t616.mp3?v=37966d78b3",
      t617: "audio/t617.mp3?v=3b07f33c66",
      t618: "audio/t618.mp3?v=4b3b7d3bd0",
      t619: "audio/t619.mp3?v=19d31579dd",
      t62: "audio/t62.mp3?v=0e3952b71c",
      t620: "audio/t620.mp3?v=3afe6e3d6b",
      t621: "audio/t621.mp3?v=13ee92d760",
      t622: "audio/t622.mp3?v=02e48ab52f",
      t623: "audio/t623.mp3?v=d8311e6ee7",
      t624: "audio/t624.mp3?v=5e601b2285",
      t625: "audio/t625.mp3?v=adf7a41a72",
      t626: "audio/t626.mp3?v=d75a056ade",
      t627: "audio/t627.mp3?v=1c8589e9c6",
      t628: "audio/t628.mp3?v=5a8bb5fbf6",
      t629: "audio/t629.mp3?v=639b457796",
      t63: "audio/t63.mp3?v=b04765a5b6",
      t630: "audio/t630.mp3?v=a4b6e69b87",
      t631: "audio/t631.mp3?v=393f0db629",
      t632: "audio/t632.mp3?v=a54e7a6069",
      t633: "audio/t633.mp3?v=8a4f281d52",
      t634: "audio/t634.mp3?v=76e9dc0cea",
      t635: "audio/t635.mp3?v=a1570341c2",
      t636: "audio/t636.mp3?v=2bd91f73c5",
      t637: "audio/t637.mp3?v=33b1135ccd",
      t638: "audio/t638.mp3?v=e0ac3eea69",
      t639: "audio/t639.mp3?v=5efbffb578",
      t64: "audio/t64.mp3?v=aa7ac2b3ca",
      t640: "audio/t640.mp3?v=ad2c96d4b0",
      t641: "audio/t641.mp3?v=24f6442a39",
      t642: "audio/t642.mp3?v=ebe68ce571",
      t643: "audio/t643.mp3?v=f760113453",
      t644: "audio/t644.mp3?v=3ad86e1cc4",
      t645: "audio/t645.mp3?v=d6ed5ae6ca",
      t646: "audio/t646.mp3?v=a7d8b2059d",
      t647: "audio/t647.mp3?v=a2bf7ed87f",
      t648: "audio/t648.mp3?v=9990496e3a",
      t649: "audio/t649.mp3?v=d0d67fc89f",
      t65: "audio/t65.mp3?v=d8ca8cd1d9",
      t650: "audio/t650.mp3?v=ea10cb922e",
      t651: "audio/t651.mp3?v=02659b0005",
      t652: "audio/t652.mp3?v=f9034c7245",
      t653: "audio/t653.mp3?v=00f4ce4947",
      t654: "audio/t654.mp3?v=ef5f0ecc9a",
      t655: "audio/t655.mp3?v=810c6e755e",
      t656: "audio/t656.mp3?v=abac4974b4",
      t657: "audio/t657.mp3?v=97adb7b22c",
      t658: "audio/t658.mp3?v=e27f38f9d1",
      t659: "audio/t659.mp3?v=ab9e2b121f",
      t66: "audio/t66.mp3?v=cd1282d69a",
      t660: "audio/t660.mp3?v=c14bb6ef16",
      t661: "audio/t661.mp3?v=0998bb3211",
      t662: "audio/t662.mp3?v=289daca34a",
      t663: "audio/t663.mp3?v=b599302e0a",
      t664: "audio/t664.mp3?v=a1cff52938",
      t665: "audio/t665.mp3?v=fc051e4778",
      t666: "audio/t666.mp3?v=8f28b6cde4",
      t667: "audio/t667.mp3?v=9d2f20b702",
      t668: "audio/t668.mp3?v=6e6ad2e273",
      t669: "audio/t669.mp3?v=ef14530a31",
      t67: "audio/t67.mp3?v=c7d1e56fea",
      t670: "audio/t670.mp3?v=6857bcf394",
      t671: "audio/t671.mp3?v=0b3514e1b0",
      t672: "audio/t672.mp3?v=8056f5aaf8",
      t673: "audio/t673.mp3?v=177ed35ced",
      t674: "audio/t674.mp3?v=b54a3c24b2",
      t675: "audio/t675.mp3?v=8c992219fe",
      t676: "audio/t676.mp3?v=a67f3a606b",
      t677: "audio/t677.mp3?v=bdb17a542e",
      t678: "audio/t678.mp3?v=5a4497d06f",
      t679: "audio/t679.mp3?v=7a8dc41913",
      t68: "audio/t68.mp3?v=1fb02b85f6",
      t680: "audio/t680.mp3?v=ec04c9aae4",
      t681: "audio/t681.mp3?v=6e61b1afef",
      t682: "audio/t682.mp3?v=5450b4f5c6",
      t683: "audio/t683.mp3?v=41ce1cf7dd",
      t684: "audio/t684.mp3?v=039bb7bf8e",
      t685: "audio/t685.mp3?v=782b9ae2f1",
      t686: "audio/t686.mp3?v=368f32f8e9",
      t687: "audio/t687.mp3?v=d91b230263",
      t688: "audio/t688.mp3?v=e79bd241af",
      t689: "audio/t689.mp3?v=b4943711ed",
      t69: "audio/t69.mp3?v=ee6823560a",
      t690: "audio/t690.mp3?v=4a02496922",
      t691: "audio/t691.mp3?v=fd6dc891e1",
      t692: "audio/t692.mp3?v=09016a3107",
      t693: "audio/t693.mp3?v=a3af45e626",
      t694: "audio/t694.mp3?v=1e70ce1f47",
      t695: "audio/t695.mp3?v=757559d67b",
      t696: "audio/t696.mp3?v=22e91a4379",
      t697: "audio/t697.mp3?v=c5989b18b9",
      t698: "audio/t698.mp3?v=a0399ac353",
      t699: "audio/t699.mp3?v=2a4eae87e8",
      t7: "audio/t7.mp3?v=170f4d6490",
      t70: "audio/t70.mp3?v=68c86921f9",
      t700: "audio/t700.mp3?v=9074838f23",
      t701: "audio/t701.mp3?v=5cc2792220",
      t702: "audio/t702.mp3?v=bb470af8e1",
      t703: "audio/t703.mp3?v=62def7cdcc",
      t704: "audio/t704.mp3?v=761e3e22ba",
      t705: "audio/t705.mp3?v=a0fd8b0870",
      t706: "audio/t706.mp3?v=0f227f0fe1",
      t707: "audio/t707.mp3?v=48c3bfe87b",
      t708: "audio/t708.mp3?v=4098a958b6",
      t709: "audio/t709.mp3?v=9f4df8fefc",
      t71: "audio/t71.mp3?v=638d2a9a6e",
      t710: "audio/t710.mp3?v=c53a89ff3e",
      t711: "audio/t711.mp3?v=3571c19e2a",
      t712: "audio/t712.mp3?v=42c40e9264",
      t713: "audio/t713.mp3?v=339714271d",
      t714: "audio/t714.mp3?v=9b8e772c3a",
      t715: "audio/t715.mp3?v=c2fe2a074f",
      t716: "audio/t716.mp3?v=e416af8623",
      t717: "audio/t717.mp3?v=b431db3c86",
      t718: "audio/t718.mp3?v=7ef46cc926",
      t719: "audio/t719.mp3?v=beb0db3497",
      t72: "audio/t72.mp3?v=1f1c88b99f",
      t73: "audio/t73.mp3?v=19e764e4f5",
      t74: "audio/t74.mp3?v=5d4bab3eb4",
      t75: "audio/t75.mp3?v=e59f349728",
      t76: "audio/t76.mp3?v=74189e054c",
      t77: "audio/t77.mp3?v=3f9a28a9c3",
      t78: "audio/t78.mp3?v=12343f8638",
      t79: "audio/t79.mp3?v=198ba3f3f3",
      t8: "audio/t8.mp3?v=ae8d422d46",
      t80: "audio/t80.mp3?v=c8929e0c50",
      t81: "audio/t81.mp3?v=55df929dc8",
      t82: "audio/t82.mp3?v=9b8c9343d0",
      t83: "audio/t83.mp3?v=10848288f8",
      t84: "audio/t84.mp3?v=2dfc1159c3",
      t85: "audio/t85.mp3?v=17b6830c74",
      t86: "audio/t86.mp3?v=fd56819bdb",
      t87: "audio/t87.mp3?v=be892db7ad",
      t88: "audio/t88.mp3?v=570591fbed",
      t89: "audio/t89.mp3?v=9b37f42baa",
      t9: "audio/t9.mp3?v=afc2d76841",
      t90: "audio/t90.mp3?v=67fb2d5b53",
      t91: "audio/t91.mp3?v=1a66a348a7",
      t92: "audio/t92.mp3?v=1c90173dfe",
      t93: "audio/t93.mp3?v=d3e663f586",
      t94: "audio/t94.mp3?v=945e884704",
      t95: "audio/t95.mp3?v=672fc00d1d",
      t96: "audio/t96.mp3?v=74d167a4b5",
      t97: "audio/t97.mp3?v=aa761b03e3",
      t98: "audio/t98.mp3?v=f586f175de",
      t99: "audio/t99.mp3?v=f652e626b6",
      tap: "audio/tap.mp3?v=c6817645bc",
      three: "audio/three.mp3?v=81beb0d525",
      try: "audio/try.mp3?v=a56f3e4a0a",
      welcome: "audio/welcome.mp3?v=19a8cd20d8",
      whole: "audio/whole.mp3?v=3aea0f3c39",
      win: "audio/win.mp3?v=f0acf87d4c",
      yay: "audio/yay.mp3?v=1805e78c81",
    },
    ut = [
      "十二点整",
      "十二点零一分",
      "十二点零二分",
      "十二点零三分",
      "十二点零四分",
      "十二点零五分",
      "十二点零六分",
      "十二点零七分",
      "十二点零八分",
      "十二点零九分",
      "十二点十分",
      "十二点十一分",
      "十二点十二分",
      "十二点十三分",
      "十二点十四分",
      "十二点十五分",
      "十二点十六分",
      "十二点十七分",
      "十二点十八分",
      "十二点十九分",
      "十二点二十分",
      "十二点二十一分",
      "十二点二十二分",
      "十二点二十三分",
      "十二点二十四分",
      "十二点二十五分",
      "十二点二十六分",
      "十二点二十七分",
      "十二点二十八分",
      "十二点二十九分",
      "十二点半",
      "十二点三十一分",
      "十二点三十二分",
      "十二点三十三分",
      "十二点三十四分",
      "十二点三十五分",
      "十二点三十六分",
      "十二点三十七分",
      "十二点三十八分",
      "十二点三十九分",
      "十二点四十分",
      "十二点四十一分",
      "十二点四十二分",
      "十二点四十三分",
      "十二点四十四分",
      "十二点四十五分",
      "十二点四十六分",
      "十二点四十七分",
      "十二点四十八分",
      "十二点四十九分",
      "十二点五十分",
      "十二点五十一分",
      "十二点五十二分",
      "十二点五十三分",
      "十二点五十四分",
      "十二点五十五分",
      "十二点五十六分",
      "十二点五十七分",
      "十二点五十八分",
      "十二点五十九分",
      "一点整",
      "一点零一分",
      "一点零二分",
      "一点零三分",
      "一点零四分",
      "一点零五分",
      "一点零六分",
      "一点零七分",
      "一点零八分",
      "一点零九分",
      "一点十分",
      "一点十一分",
      "一点十二分",
      "一点十三分",
      "一点十四分",
      "一点十五分",
      "一点十六分",
      "一点十七分",
      "一点十八分",
      "一点十九分",
      "一点二十分",
      "一点二十一分",
      "一点二十二分",
      "一点二十三分",
      "一点二十四分",
      "一点二十五分",
      "一点二十六分",
      "一点二十七分",
      "一点二十八分",
      "一点二十九分",
      "一点半",
      "一点三十一分",
      "一点三十二分",
      "一点三十三分",
      "一点三十四分",
      "一点三十五分",
      "一点三十六分",
      "一点三十七分",
      "一点三十八分",
      "一点三十九分",
      "一点四十分",
      "一点四十一分",
      "一点四十二分",
      "一点四十三分",
      "一点四十四分",
      "一点四十五分",
      "一点四十六分",
      "一点四十七分",
      "一点四十八分",
      "一点四十九分",
      "一点五十分",
      "一点五十一分",
      "一点五十二分",
      "一点五十三分",
      "一点五十四分",
      "一点五十五分",
      "一点五十六分",
      "一点五十七分",
      "一点五十八分",
      "一点五十九分",
      "两点整",
      "两点零一分",
      "两点零二分",
      "两点零三分",
      "两点零四分",
      "两点零五分",
      "两点零六分",
      "两点零七分",
      "两点零八分",
      "两点零九分",
      "两点十分",
      "两点十一分",
      "两点十二分",
      "两点十三分",
      "两点十四分",
      "两点十五分",
      "两点十六分",
      "两点十七分",
      "两点十八分",
      "两点十九分",
      "两点二十分",
      "两点二十一分",
      "两点二十二分",
      "两点二十三分",
      "两点二十四分",
      "两点二十五分",
      "两点二十六分",
      "两点二十七分",
      "两点二十八分",
      "两点二十九分",
      "两点半",
      "两点三十一分",
      "两点三十二分",
      "两点三十三分",
      "两点三十四分",
      "两点三十五分",
      "两点三十六分",
      "两点三十七分",
      "两点三十八分",
      "两点三十九分",
      "两点四十分",
      "两点四十一分",
      "两点四十二分",
      "两点四十三分",
      "两点四十四分",
      "两点四十五分",
      "两点四十六分",
      "两点四十七分",
      "两点四十八分",
      "两点四十九分",
      "两点五十分",
      "两点五十一分",
      "两点五十二分",
      "两点五十三分",
      "两点五十四分",
      "两点五十五分",
      "两点五十六分",
      "两点五十七分",
      "两点五十八分",
      "两点五十九分",
      "三点整",
      "三点零一分",
      "三点零二分",
      "三点零三分",
      "三点零四分",
      "三点零五分",
      "三点零六分",
      "三点零七分",
      "三点零八分",
      "三点零九分",
      "三点十分",
      "三点十一分",
      "三点十二分",
      "三点十三分",
      "三点十四分",
      "三点十五分",
      "三点十六分",
      "三点十七分",
      "三点十八分",
      "三点十九分",
      "三点二十分",
      "三点二十一分",
      "三点二十二分",
      "三点二十三分",
      "三点二十四分",
      "三点二十五分",
      "三点二十六分",
      "三点二十七分",
      "三点二十八分",
      "三点二十九分",
      "三点半",
      "三点三十一分",
      "三点三十二分",
      "三点三十三分",
      "三点三十四分",
      "三点三十五分",
      "三点三十六分",
      "三点三十七分",
      "三点三十八分",
      "三点三十九分",
      "三点四十分",
      "三点四十一分",
      "三点四十二分",
      "三点四十三分",
      "三点四十四分",
      "三点四十五分",
      "三点四十六分",
      "三点四十七分",
      "三点四十八分",
      "三点四十九分",
      "三点五十分",
      "三点五十一分",
      "三点五十二分",
      "三点五十三分",
      "三点五十四分",
      "三点五十五分",
      "三点五十六分",
      "三点五十七分",
      "三点五十八分",
      "三点五十九分",
      "四点整",
      "四点零一分",
      "四点零二分",
      "四点零三分",
      "四点零四分",
      "四点零五分",
      "四点零六分",
      "四点零七分",
      "四点零八分",
      "四点零九分",
      "四点十分",
      "四点十一分",
      "四点十二分",
      "四点十三分",
      "四点十四分",
      "四点十五分",
      "四点十六分",
      "四点十七分",
      "四点十八分",
      "四点十九分",
      "四点二十分",
      "四点二十一分",
      "四点二十二分",
      "四点二十三分",
      "四点二十四分",
      "四点二十五分",
      "四点二十六分",
      "四点二十七分",
      "四点二十八分",
      "四点二十九分",
      "四点半",
      "四点三十一分",
      "四点三十二分",
      "四点三十三分",
      "四点三十四分",
      "四点三十五分",
      "四点三十六分",
      "四点三十七分",
      "四点三十八分",
      "四点三十九分",
      "四点四十分",
      "四点四十一分",
      "四点四十二分",
      "四点四十三分",
      "四点四十四分",
      "四点四十五分",
      "四点四十六分",
      "四点四十七分",
      "四点四十八分",
      "四点四十九分",
      "四点五十分",
      "四点五十一分",
      "四点五十二分",
      "四点五十三分",
      "四点五十四分",
      "四点五十五分",
      "四点五十六分",
      "四点五十七分",
      "四点五十八分",
      "四点五十九分",
      "五点整",
      "五点零一分",
      "五点零二分",
      "五点零三分",
      "五点零四分",
      "五点零五分",
      "五点零六分",
      "五点零七分",
      "五点零八分",
      "五点零九分",
      "五点十分",
      "五点十一分",
      "五点十二分",
      "五点十三分",
      "五点十四分",
      "五点十五分",
      "五点十六分",
      "五点十七分",
      "五点十八分",
      "五点十九分",
      "五点二十分",
      "五点二十一分",
      "五点二十二分",
      "五点二十三分",
      "五点二十四分",
      "五点二十五分",
      "五点二十六分",
      "五点二十七分",
      "五点二十八分",
      "五点二十九分",
      "五点半",
      "五点三十一分",
      "五点三十二分",
      "五点三十三分",
      "五点三十四分",
      "五点三十五分",
      "五点三十六分",
      "五点三十七分",
      "五点三十八分",
      "五点三十九分",
      "五点四十分",
      "五点四十一分",
      "五点四十二分",
      "五点四十三分",
      "五点四十四分",
      "五点四十五分",
      "五点四十六分",
      "五点四十七分",
      "五点四十八分",
      "五点四十九分",
      "五点五十分",
      "五点五十一分",
      "五点五十二分",
      "五点五十三分",
      "五点五十四分",
      "五点五十五分",
      "五点五十六分",
      "五点五十七分",
      "五点五十八分",
      "五点五十九分",
      "六点整",
      "六点零一分",
      "六点零二分",
      "六点零三分",
      "六点零四分",
      "六点零五分",
      "六点零六分",
      "六点零七分",
      "六点零八分",
      "六点零九分",
      "六点十分",
      "六点十一分",
      "六点十二分",
      "六点十三分",
      "六点十四分",
      "六点十五分",
      "六点十六分",
      "六点十七分",
      "六点十八分",
      "六点十九分",
      "六点二十分",
      "六点二十一分",
      "六点二十二分",
      "六点二十三分",
      "六点二十四分",
      "六点二十五分",
      "六点二十六分",
      "六点二十七分",
      "六点二十八分",
      "六点二十九分",
      "六点半",
      "六点三十一分",
      "六点三十二分",
      "六点三十三分",
      "六点三十四分",
      "六点三十五分",
      "六点三十六分",
      "六点三十七分",
      "六点三十八分",
      "六点三十九分",
      "六点四十分",
      "六点四十一分",
      "六点四十二分",
      "六点四十三分",
      "六点四十四分",
      "六点四十五分",
      "六点四十六分",
      "六点四十七分",
      "六点四十八分",
      "六点四十九分",
      "六点五十分",
      "六点五十一分",
      "六点五十二分",
      "六点五十三分",
      "六点五十四分",
      "六点五十五分",
      "六点五十六分",
      "六点五十七分",
      "六点五十八分",
      "六点五十九分",
      "七点整",
      "七点零一分",
      "七点零二分",
      "七点零三分",
      "七点零四分",
      "七点零五分",
      "七点零六分",
      "七点零七分",
      "七点零八分",
      "七点零九分",
      "七点十分",
      "七点十一分",
      "七点十二分",
      "七点十三分",
      "七点十四分",
      "七点十五分",
      "七点十六分",
      "七点十七分",
      "七点十八分",
      "七点十九分",
      "七点二十分",
      "七点二十一分",
      "七点二十二分",
      "七点二十三分",
      "七点二十四分",
      "七点二十五分",
      "七点二十六分",
      "七点二十七分",
      "七点二十八分",
      "七点二十九分",
      "七点半",
      "七点三十一分",
      "七点三十二分",
      "七点三十三分",
      "七点三十四分",
      "七点三十五分",
      "七点三十六分",
      "七点三十七分",
      "七点三十八分",
      "七点三十九分",
      "七点四十分",
      "七点四十一分",
      "七点四十二分",
      "七点四十三分",
      "七点四十四分",
      "七点四十五分",
      "七点四十六分",
      "七点四十七分",
      "七点四十八分",
      "七点四十九分",
      "七点五十分",
      "七点五十一分",
      "七点五十二分",
      "七点五十三分",
      "七点五十四分",
      "七点五十五分",
      "七点五十六分",
      "七点五十七分",
      "七点五十八分",
      "七点五十九分",
      "八点整",
      "八点零一分",
      "八点零二分",
      "八点零三分",
      "八点零四分",
      "八点零五分",
      "八点零六分",
      "八点零七分",
      "八点零八分",
      "八点零九分",
      "八点十分",
      "八点十一分",
      "八点十二分",
      "八点十三分",
      "八点十四分",
      "八点十五分",
      "八点十六分",
      "八点十七分",
      "八点十八分",
      "八点十九分",
      "八点二十分",
      "八点二十一分",
      "八点二十二分",
      "八点二十三分",
      "八点二十四分",
      "八点二十五分",
      "八点二十六分",
      "八点二十七分",
      "八点二十八分",
      "八点二十九分",
      "八点半",
      "八点三十一分",
      "八点三十二分",
      "八点三十三分",
      "八点三十四分",
      "八点三十五分",
      "八点三十六分",
      "八点三十七分",
      "八点三十八分",
      "八点三十九分",
      "八点四十分",
      "八点四十一分",
      "八点四十二分",
      "八点四十三分",
      "八点四十四分",
      "八点四十五分",
      "八点四十六分",
      "八点四十七分",
      "八点四十八分",
      "八点四十九分",
      "八点五十分",
      "八点五十一分",
      "八点五十二分",
      "八点五十三分",
      "八点五十四分",
      "八点五十五分",
      "八点五十六分",
      "八点五十七分",
      "八点五十八分",
      "八点五十九分",
      "九点整",
      "九点零一分",
      "九点零二分",
      "九点零三分",
      "九点零四分",
      "九点零五分",
      "九点零六分",
      "九点零七分",
      "九点零八分",
      "九点零九分",
      "九点十分",
      "九点十一分",
      "九点十二分",
      "九点十三分",
      "九点十四分",
      "九点十五分",
      "九点十六分",
      "九点十七分",
      "九点十八分",
      "九点十九分",
      "九点二十分",
      "九点二十一分",
      "九点二十二分",
      "九点二十三分",
      "九点二十四分",
      "九点二十五分",
      "九点二十六分",
      "九点二十七分",
      "九点二十八分",
      "九点二十九分",
      "九点半",
      "九点三十一分",
      "九点三十二分",
      "九点三十三分",
      "九点三十四分",
      "九点三十五分",
      "九点三十六分",
      "九点三十七分",
      "九点三十八分",
      "九点三十九分",
      "九点四十分",
      "九点四十一分",
      "九点四十二分",
      "九点四十三分",
      "九点四十四分",
      "九点四十五分",
      "九点四十六分",
      "九点四十七分",
      "九点四十八分",
      "九点四十九分",
      "九点五十分",
      "九点五十一分",
      "九点五十二分",
      "九点五十三分",
      "九点五十四分",
      "九点五十五分",
      "九点五十六分",
      "九点五十七分",
      "九点五十八分",
      "九点五十九分",
      "十点整",
      "十点零一分",
      "十点零二分",
      "十点零三分",
      "十点零四分",
      "十点零五分",
      "十点零六分",
      "十点零七分",
      "十点零八分",
      "十点零九分",
      "十点十分",
      "十点十一分",
      "十点十二分",
      "十点十三分",
      "十点十四分",
      "十点十五分",
      "十点十六分",
      "十点十七分",
      "十点十八分",
      "十点十九分",
      "十点二十分",
      "十点二十一分",
      "十点二十二分",
      "十点二十三分",
      "十点二十四分",
      "十点二十五分",
      "十点二十六分",
      "十点二十七分",
      "十点二十八分",
      "十点二十九分",
      "十点半",
      "十点三十一分",
      "十点三十二分",
      "十点三十三分",
      "十点三十四分",
      "十点三十五分",
      "十点三十六分",
      "十点三十七分",
      "十点三十八分",
      "十点三十九分",
      "十点四十分",
      "十点四十一分",
      "十点四十二分",
      "十点四十三分",
      "十点四十四分",
      "十点四十五分",
      "十点四十六分",
      "十点四十七分",
      "十点四十八分",
      "十点四十九分",
      "十点五十分",
      "十点五十一分",
      "十点五十二分",
      "十点五十三分",
      "十点五十四分",
      "十点五十五分",
      "十点五十六分",
      "十点五十七分",
      "十点五十八分",
      "十点五十九分",
      "十一点整",
      "十一点零一分",
      "十一点零二分",
      "十一点零三分",
      "十一点零四分",
      "十一点零五分",
      "十一点零六分",
      "十一点零七分",
      "十一点零八分",
      "十一点零九分",
      "十一点十分",
      "十一点十一分",
      "十一点十二分",
      "十一点十三分",
      "十一点十四分",
      "十一点十五分",
      "十一点十六分",
      "十一点十七分",
      "十一点十八分",
      "十一点十九分",
      "十一点二十分",
      "十一点二十一分",
      "十一点二十二分",
      "十一点二十三分",
      "十一点二十四分",
      "十一点二十五分",
      "十一点二十六分",
      "十一点二十七分",
      "十一点二十八分",
      "十一点二十九分",
      "十一点半",
      "十一点三十一分",
      "十一点三十二分",
      "十一点三十三分",
      "十一点三十四分",
      "十一点三十五分",
      "十一点三十六分",
      "十一点三十七分",
      "十一点三十八分",
      "十一点三十九分",
      "十一点四十分",
      "十一点四十一分",
      "十一点四十二分",
      "十一点四十三分",
      "十一点四十四分",
      "十一点四十五分",
      "十一点四十六分",
      "十一点四十七分",
      "十一点四十八分",
      "十一点四十九分",
      "十一点五十分",
      "十一点五十一分",
      "十一点五十二分",
      "十一点五十三分",
      "十一点五十四分",
      "十一点五十五分",
      "十一点五十六分",
      "十一点五十七分",
      "十一点五十八分",
      "十一点五十九分",
    ],
    select = (t) => document.querySelector(t),
    Mt = (t) => Array.from(document.querySelectorAll(t)),
    j = (t, a) =>
      Array.from(
        {
          length: t,
        },
        (d, e) => a(e),
      ).join(""),
    r = (t, a = 720) => ((t % a) + a) % a,
    x = (t) => ("0" + t).slice(-2),
    $ = (t) => Math.floor(t / 60) % 12 || 12,
    H = (t) => x($(t)) + ":" + x(t % 60),
    gt = {
      sound: "M11 4 6 8H3v8h3l5 4z M15 8q4 4 0 8M18 5q7 7 0 14",
      mute: "M11 4 6 8H3v8h3l5 4z M16 9l6 6m-6 0 6-6",
      expand: "M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5",
      contract: "M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5",
      clock: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 6v6l4 2",
      look: "M1.4 12Q12 -4 22.6 12 12 28 1.4 12zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0",
      hand: "M8 13V5a1.7 1.7 0 0 1 3.4 0v6-2a1.7 1.7 0 0 1 3.4 0v2-1a1.7 1.7 0 0 1 3.4 0v2a1.7 1.7 0 0 1 3.4 0v3q0 7-7 7h-2q-3 0-5-2l-5-6Q2 10 5 11l3 3M4 6q0-3 3-5",
      plus: "M12 5v14M5 12h14",
      minus: "M5 12h14",
      reset: "M4 11a8.5 8.5 0 1 1 2 7M4 4v7h7",
      play: "M6 4Q6 2 8 3l13 8q1.5 1 0 2L8 21Q6 22 6 20Z",
      pause: "M6 4h4v16H6zM14 4h4v16h-4z",
      stop: "M5 5h14v14H5z",
      next: "M3 12h17m-7-7 7 7-7 7",
      prev: "M21 12H4l7-7m-7 7 7 7",
      check: "M4 12l5 5L20 6",
      close: "M6 6l12 12M6 18 18 6",
      bulb: "M9 18q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4M9 8q0-2 3-3",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3v.1",
      star: "M12 2l3 6.3 7 .9-5 5 1.3 7L12 18l-6.3 3.2 1.3-7-5-5 7-.9Z",
      target: "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-1 4h-4V3",
    },
    f = (t) => `<svg aria-hidden="true" class="ico i-${t}" viewBox="0 0 24 24"><path d="${gt[t]}"/></svg>`,
    v = (t, a, d = "", e = "", o = "", u = "") =>
      `<button type="button" data-a="${t}" data-v="${e}" class="${d}" ${o ? 'aria-label="' + o + '" title="' + o + '"' : ""} ${u}>${a}</button>`,
    g = (t, a = "听一听", d = "") => v("read", f("sound"), "speaker " + d, t, a),
    pt = "skyclass.clock.3",
    p = {
      time: 180,
      ring: false,
      sound: true,
      level: [0, 0, 0],
      games: [null, null, null],
      best: [0, 0, 0],
    };
  try {
    Object.assign(p, JSON.parse(localStorage.getItem(pt)));
  } catch {}
  let m = 0,
    c = null,
    h = null,
    G = 0,
    i = null,
    dt;
  const S = select("#modal"),
    q = select("#side"),
    M = select("#dial");
  function s() {
    try {
      localStorage.setItem(pt, JSON.stringify(p));
    } catch {}
  }
  function z(t) {
    const a = select("#toast");
    clearTimeout(dt);
    a.textContent = t;
    a.classList.add("up");
    dt = setTimeout(() => a.classList.remove("up"), 1700);
  }
  const Y = new Audio(),
    Z = new Audio();
  function k(t = "tap") {
    p.sound && ((Y.volume = 0.36), (Y.src = D[t]), Y.play().catch(() => {}));
  }
  let Q = null;
  function w() {
    if ((Z.pause(), Q)) {
      Q.classList.remove("speaking");
      let t = Q.querySelector("svg");
      t && (t.outerHTML = f("sound"));
    }
    Q = null;
  }
  function et(t, a) {
    const d = Q;
    w();
    d !== a &&
      D[t] &&
      (a && ((Q = a), a.classList.add("speaking"), (a.querySelector("svg").outerHTML = f("stop"))),
      (Z.src = D[t]),
      (Z.onended = w),
      Z.play().catch((e) => {
        e.name !== "AbortError" && (w(), z("请再点一次播放"));
      }));
  }
  function kt() {
    select("#modes").innerHTML = ["认识钟面", "看钟选时", "动手拨钟"]
      .map((t, a) =>
        v(
          "mode",
          f(["clock", "look", "hand"][a]) + t,
          m === a ? "on" : "",
          a,
          "",
          'aria-pressed="' + (m === a) + '"',
        ),
      )
      .join("");
    O();
  }
  function O() {
    const t = document.fullscreenElement || document.body.classList.contains("big");
    select("#tools").innerHTML =
      v("help", f("help"), "tool", "", "使用帮助") +
      v("sound", f(p.sound ? "sound" : "mute"), "tool", "", p.sound ? "关闭音效" : "打开音效") +
      v("expand", f(t ? "contract" : "expand"), "tool", "", t ? "退出全屏" : "全屏显示");
  }
  function wt() {
    S.innerHTML = `<div class="between"><h2>认识时钟</h2>${v("close", f("close"), "tool", "", "关闭")}</div><p>${g("welcome", "听读钟方法")}先看橙色短时针，再看蓝色长分针。时针在两个数之间时，读它刚刚走过的数字。</p><h3>怎么拨钟？</h3><p>拖动指针，或点钟面数字选小时、点外圈刻度选分钟。两针重合时，在靠近中心的地方拖时针，靠近外端拖分针。</p><p>按住加减键可连续调整。也能用键盘左右键调分钟，上下键调小时。</p><h3>怎么练习？</h3><p>每轮 5 题，第一次独立答对得一颗星。用过提示或没答对的题，结束后可以再练。练习保存在当前浏览器。</p>${v("close", "知道了", "primary full")}`;
    S.showModal();
  }
  const _ = Math.PI / 180,
    R = (t) => Math.sin(_ * t),
    W = (t) => Math.cos(_ * t);
  function yt() {
    const t = (e, o, u = 'x2="0" y2="1"') =>
        `<linearGradient id="${e}" ${u}>${o.map((n, ht) => `<stop offset="${ht / (o.length - 1)}" stop-color="${n}"/>`).join("")}</linearGradient>`,
      a = (e, o, u = "") => `<circle r="${e}" fill="${o}" ${u}/>`,
      d = (e, o, u, n) =>
        `<text class="${n}" text-anchor="middle" x="${R(o * 30) * u}" y="${-W(o * 30) * u}" dy=".345em">${e}</text>`;
    M.innerHTML = `<svg id="face" viewBox="-242 -242 484 490" role="img" aria-label="指针钟">
 <defs>
 ${t("rim", ["#91d8ff", "#3989ff", "#1653d6"])}
 ${t("frame", ["#5cb5ff", "#337aff", "#1d69f2"])}
 ${t("inner", ["#bdcfee", "#eaf4ff", "#fff"])}
 ${t("amber", ["#ffb434", "#ff8813", "#fa681a"], 'x1="0" y1="0" x2="1" y2=".2"')}
 ${t("ocean", ["#63ceff", "#2287ff", "#175bea"], 'x1="0" y1="0" x2="1" y2=".15"')}
 ${t("cap", ["#fff9bb", "#ffd555", "#ff9d16"])}
 <radialGradient id="ivory"><stop offset=".78" stop-color="#fff"/><stop offset=".985" stop-color="#f9fcff"/><stop offset="1" stop-color="#e9f3ff"/></radialGradient>
 </defs>
 <g transform="translate(0 5)">${a(236, "#1857c8")}</g>
 ${a(238, "url(#rim)") + a(233, "url(#frame)") + a(208, "#2562d1") + a(205, "url(#inner)") + a(199, "url(#ivory)")}
 <path d="M-220 -68A230 230 0 0 1 -74 -218" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" opacity=".38"/>
 <path d="M-52 -224L-37 -227" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>
 <g id="minuteNums">${j(12, (e) => d(x(e * 5), e, 220, "mins"))}</g>
 <path id="sector" fill="#6cd9ff" opacity=".24"/>
 ${j(60, (e) => `<path transform="rotate(${6 * e})" d="M0 -192V-${e % 5 ? 184 : 175}" stroke="${e % 5 ? "#a9bcd5" : "#2f4771"}" stroke-width="${e % 5 ? 2.9 : 5.8}" stroke-linecap="round"/>`)}
 <path id="trace" fill="none" stroke="#29a8f7" stroke-width="7" stroke-linecap="round"/>
 <g id="minuteNeedle">
 <path d="M-6 18L-4.5 -161Q-11 -161 -8 -166L0 -185L8 -166Q11 -161 4.5 -161L6 18Q0 24 -6 18" fill="#155acf" stroke="#2563d8" stroke-width="3" stroke-linejoin="round"/>
 <path d="M-6 14L-4 -162H-9L0 -185L9 -162H4L6 14Z" fill="url(#ocean)"/>
 <path d="M-2 0L-1.8 -159" stroke="#b9e9ff" opacity=".54" stroke-width="2" stroke-linecap="round"/>
 </g>
 <g id="hourNeedle"><path d="M-10 16L-8 -94H-14L0 -119L14 -94H8L10 16Q0 23-10 16" fill="#fa781e" stroke="#ea6113" stroke-width="3.3" stroke-linejoin="round"/>
 <path d="M-10 12L-8 -96H-14L0 -119L14 -96H8L10 12Z" fill="url(#amber)"/>
 <path d="M-5 -10L-4 -90" stroke="#ffebbd" opacity=".66" stroke-linecap="round" stroke-width="3"/>
 </g>
 ${j(12, (e) => d(e || 12, e, 148, "hours"))}
 <g transform="translate(0 3)">${a(20, "#28406c55")}</g>
 ${a(19, "#fff") + a(15, "url(#cap)", 'stroke="#f38313" stroke-width="2.5"') + a(7, "#fff5ae")}
 <ellipse cx="-4" cy="-5" rx="4" ry="2.8" fill="white"/>
 </svg>`;
  }
  const C = () => (m === 0 ? p.time : m === 1 || i.done ? A() : i.input);
  function E() {
    return m === 0 ? !c : m === 2 && !i.done && !i.end;
  }
  function F(t = C()) {
    const a = t % 60;
    select("#minuteNeedle").setAttribute("transform", "rotate(" + a * 6 + ")");
    select("#hourNeedle").setAttribute("transform", "rotate(" + t / 2 + ")");
    select("#face").setAttribute("aria-label", m === 1 && !i.done ? "请读出钟面时间" : ut[r(Math.floor(t))]);
    M.classList.toggle("editable", E());
    select("#minuteNums").style.display = p.ring ? "" : "none";
    const d = c ? c.value : 0,
      e = c ? c.start * 6 : 0,
      o = e + Math.min(359.9999, d * 6),
      u = (n) => `M${n * R(e)},${-n * W(e)} A${n} ${n} 0 ${d > 30 ? 1 : 0} 1 ${n * R(o)} ${-n * W(o)}`;
    select("#sector").setAttribute("d", d ? u(195) + " L0 0Z" : "");
    select("#trace").setAttribute("d", d ? u(194) : "");
    m === 0 && Gt(Math.floor(t));
  }
  function vt() {
    const t =
      m === 1
        ? "先看时针，再看分针"
        : c
          ? "观察两根指针的变化"
          : m === 2 && i.done
            ? "对照钟面读一读"
            : "拖动指针试一试";
    select("#under").innerHTML =
      `<span>${f(E() ? "hand" : "look")}${t}</span>${v("ring", "分钟圈<i></i>", p.ring ? "toggle on" : "toggle", "", "", 'role="switch" aria-checked="' + p.ring + '"')}`;
  }
  function y(t) {
    t = r(Math.round(t));
    m === 0
      ? (p.time = t)
      : m === 2 && !i.done && ((i.input = t), (i.error = false), (select("#reply").textContent = ""));
    F();
  }
  function mt(t) {
    const a = select("#face").getBoundingClientRect(),
      d = ((t.clientX - a.left) * 484) / a.width - 242,
      e = ((t.clientY - a.top) * 490) / a.height - 242;
    return {
      r: Math.hypot(d, e),
      a: r(Math.atan2(d, -e) / _, 360),
      x: d,
      y: e,
    };
  }
  const L = (t, a) => r(t - a + 180, 360) - 180;
  M.onpointerdown = (t) => {
    if (!E() || h || t.button !== 0) return;
    const a = mt(t),
      d = C();
    if (a.r < 17 || a.r > 241) return;
    w();
    const e = Math.abs(L(a.a, d / 2)),
      o = Math.abs(L(a.a, d * 6)),
      u = a.r < 126 ? (e <= o + 4 ? "h" : "m") : a.r > 170 || o < 12 ? "m" : "h";
    h = {
      id: t.pointerId,
      t: d,
      hand: u,
      initial: a,
      last: a.a,
      angle: 0,
      moved: false,
      near: u === "m" ? o < 14 : e < 19,
    };
    M.setPointerCapture(t.pointerId);
    M.classList.add(u === "m" ? "movingM" : "movingH");
  };
  function ct(t) {
    if (!h || h.id !== t.pointerId) return;
    const a = mt(t),
      d = h;
    if (!(!d.moved && Math.hypot(a.x - d.initial.x, a.y - d.initial.y) < 4) && !(a.r < 15))
      if (((d.moved = true), (d.angle += L(a.a, d.last)), (d.last = a.a), d.hand === "m")) {
        const e = d.near ? d.angle : L(d.initial.a, d.t * 6) + d.angle;
        y(d.t + Math.round(e / 6));
      } else {
        const e = d.near ? d.angle : L(d.initial.a, Math.floor(d.t / 60) * 30) + d.angle;
        y(d.t + 60 * Math.round(e / 30));
      }
  }
  function Qt(t) {
    if (!h || h.id !== t.pointerId) return;
    const a = h;
    if (t.type === "pointerup") {
      if ((ct(t), !a.moved)) {
        const d = a.initial;
        d.r >= 125 && d.r < 171
          ? y(Math.round(d.a / 30) * 60 + (a.t % 60))
          : d.r >= 171 && y(Math.floor(a.t / 60) * 60 + r(Math.round(d.a / 6), 60));
      }
      a.t !== C() && k("tap");
    }
    h = null;
    M.classList.remove("movingH", "movingM");
    s();
  }
  M.onpointermove = ct;
  M.onpointerup = M.onpointercancel = M.onlostpointercapture = Qt;
  function tt(t) {
    E() && (w(), y(C() + t), s());
  }
  function ft() {
    return `<div class="readout"><div class="digits" aria-label="电子钟"><b id="hh"></b><em>:</em><b id="mm"></b></div><div class="desc"><span id="label"></span>${g("time", "听时间")}</div></div>`;
  }
  const Lt = ["整时", "一刻", "半时", "三刻"],
    xt = ["whole", "quarter", "half", "three"];
  function Gt(t) {
    select("#hh") &&
      ((t = r(t)),
      (select("#hh").textContent = x($(t))),
      (select("#mm").textContent = x(t % 60)),
      (select("#label").textContent = ut[t]),
      Mt(".presets button").forEach((a, d) => {
        a.classList.toggle("active", d * 15 === t % 60);
        a.setAttribute("aria-pressed", d * 15 === t % 60);
      }));
  }
  const St = ["短而粗，走一大格是 1 小时", "长而细，走一小格是 1 分钟"];
  function J(t, a = false) {
    const d = t ? "分针" : "时针",
      e = t ? 1 : 60,
      o = t ? "分钟" : "小时";
    return `<div class="adjust ${t ? "blue" : "orange"} ${a ? "small" : ""}">
 <div class="needleIcon" aria-hidden="true"><i></i></div>
 <div class="detail"><strong>${d}${a ? "" : g(t ? "minute" : "hour", "听" + d + "介绍", "mini")}</strong>${a ? "" : "<span>" + St[t] + "</span>"}</div>
 <div class="signs">${v("adjust", f("minus"), "sign", -e, "减一" + o)}${v("adjust", f("plus"), "sign", e, "加一" + o)}</div></div>`;
  }
  function Ot() {
    if (c) {
      Et();
      return;
    }
    q.innerHTML = `${ft()}
 <div class="presets">${Lt.map((t, a) => v("preset", t, "", a * 15)).join("")}</div>
 <div class="controls">${J(0)}${J(1)}</div>
 <div class="actions">${v("now", f("clock") + "现在时间", "secondary")}${v("demo", f("play") + "走针演示", "primary")}${v("reset", f("reset"), "secondary reset", "", "恢复三点整")}</div>`;
  }
  const K = [1, 5, 15, 30, 60],
    At = [
      "分针走 1 小格，时间过去 1 分钟。",
      "1 大格有 5 小格。分针走 1 大格，就是 5 分钟。",
      "分针走 3 大格，过去 15 分钟，也就是一刻钟。",
      "分针走半圈，时针走半个大格。半小时就是 30 分钟。",
      "分针走一圈，时针走一大格。1 小时等于 60 分钟。",
    ];
  function T(t = 60, a = true) {
    cancelAnimationFrame(G);
    c = {
      n: t,
      value: 0,
      start: p.time,
      playing: false,
      ended: false,
    };
    l();
    a && nt();
  }
  function Et() {
    q.innerHTML = `<div class="between"><h2>走针演示</h2>${v("back", f("prev") + "返回拨钟", "link")}</div>
 ${ft()}
 <div class="times">${K.map((t) => v("step", t === 60 ? "1 小时" : t + " 分", "pick" + (t === c.n ? " sel" : ""), t)).join("")}</div>
 <div class="lesson">${g("d" + c.n, "听讲解")}<div>${At[K.indexOf(c.n)]}</div></div>
 <div class="meter"><span id="elapsed"></span><div><i id="bar"></i></div></div>
 <div class="actions">${v("rewind", f("reset") + "重来", "secondary")}${v("play", "", "primary")}</div>`;
    at();
    B();
  }
  function at() {
    const t = c;
    F(r(t.start + t.value));
    select("#elapsed").textContent = "已走 " + Math.floor(t.value) + " / " + t.n + " 分钟";
    select("#bar").style.width = (t.value / t.n) * 100 + "%";
  }
  function B() {
    const t = c;
    select('[data-a="play"]').innerHTML =
      f(t.playing ? "pause" : "play") +
      (t.playing ? "暂停" : t.ended ? "再看一次" : t.value > 0 ? "继续演示" : "开始演示");
  }
  function I() {
    c && (cancelAnimationFrame(G), (c.playing = false), B());
  }
  function nt() {
    const t = c;
    t.ended && ((t.ended = false), (t.value = 0));
    t.playing = true;
    B();
    const a = performance.now(),
      d = t.value,
      e = K.map((u, n) => [2e3, 3500, 4950, 6600, 9600][n])[K.indexOf(t.n)];
    function o(u) {
      !t.playing ||
        c !== t ||
        ((t.value = Math.min(t.n, d + (t.n * Math.max(0, u - a)) / e)),
        at(),
        t.value >= t.n
          ? ((t.ended = true), (t.playing = false), B(), k("lamp"))
          : (G = requestAnimationFrame(o)));
    }
    G = requestAnimationFrame(o);
  }
  function l() {
    kt();
    select("#board").className = c ? "demo" : m ? "game g" + m : "learn";
    m ? Yt() : Ot();
    vt();
    F();
  }
  const Ht = ["整时", "半时", "5 分钟", "1 分钟"],
    bt = (t) => {
      for (let a = t.length - 1; a > 0; a--) {
        const d = Math.floor(Math.random() * (a + 1));
        [t[d], t[a]] = [t[a], t[d]];
      }
      return t;
    },
    A = () => i.set[i.index];
  function st() {
    const t = A(),
      a = [60, 30, 5, 1][p.level[m]];
    let d = [t, r(t - a), r(t + (a === 60 ? 120 : a)), r(t + 60)];
    p.level[m] === 0 && (d[2] = r(t + 180));
    i.choices = bt(d);
    i.input = r(t + [60, 30, 25, 13][p.level[m]] + 120);
    i.hinted = i.done = i.error = i.show = i.assisted = false;
    i.last = -1;
  }
  function X(t) {
    const a = [60, 30, 5, 1][p.level[m]],
      d = Array.from(
        {
          length: 720 / a,
        },
        (o, u) => u * a,
      ),
      e = bt(d.filter((o) => a === 60 || (a === 30 && o % 60) || (a === 5 && o % 30) || (a === 1 && o % 5)));
    i = {
      set: t || e.slice(0, 5),
      index: 0,
      results: [],
      end: false,
    };
    p.games[m] = i;
    st();
    s();
  }
  function it(t) {
    const a = $(t),
      d = t % 60,
      e = Math.floor(d / 5),
      o =
        d === 0
          ? "分针指向 12，是整时。"
          : d < 5
            ? "分针走了 " + d + " 个小格，是 " + d + " 分钟。"
            : d % 5
              ? "分针走了 " + e + " 大格和 " + (d % 5) + " 小格，一共 " + d + " 分钟。"
              : "分针指向 " + e + "，表示 " + d + " 分钟。";
    return (
      (d === 0 ? "时针正好指向 " + a : "时针在 " + a + " 和 " + ((a % 12) + 1) + " 之间，读作 " + a + " 时") +
      "。" +
      o
    );
  }
  function Yt() {
    const t = i,
      a = A(),
      d = m === 1,
      e = t.set.length,
      o = t.results.filter(Boolean).length;
    if (t.end) {
      q.innerHTML = `<div class="final"><div class="medal">${f("star")}</div><h2>${o === e ? "全部答对啦！" : "本轮练习完成！"}</h2><p>共 ${e} 题，独立答对 <b>${o}</b> 题</p>
 <div class="review">${t.set.map((u, n) => v("review", f(t.results[n] ? "star" : "reset") + H(u), t.results[n] ? "ok" : "redo", n, "查看 " + H(u))).join("")}</div>
 <div class="explanation" id="finalGuide">${g("t" + a, "听时间")}${it(a)}</div>
 <div class="actions">${o < e ? v("retry", f("reset") + "再练错题", "secondary") : ""}${v("round", "再来一轮" + f("next"), "primary")}</div></div>`;
      return;
    }
    q.innerHTML = `<div class="between scoreline"><strong>第 ${t.index + 1} / ${e} 题</strong><span>${f("star")} ${o}</span>${v("round", f("reset") + "换一组", "link")}</div>
 <div class="levels">${Ht.map((u, n) => v("level", u, "pick" + (p.level[m] === n ? " sel" : ""), n)).join("")}</div>
 <div class="ask">${d ? "钟面上是几点？" : "请把时钟拨到"}${g(d ? "ask" : "set", "听题")}</div>
 ${
   d
     ? `<div class="choices">${t.choices.map((u, n) => v("choose", H(u), "answer " + (t.done && u === a ? "correct" : t.last === n ? "wrong" : ""), n, "", t.done ? "disabled" : "")).join("")}</div>`
     : `<div class="goal">${H(a)}${g("t" + a, "听目标时间")}</div>
 <div class="dual">${J(0, true)}${J(1, true)}</div>`
 }
 <div id="reply" role="status">${t.done ? `<div class="solution"><b>${t.show ? "看一看答案" : t.assisted ? "答对了，继续加油！" : "答对啦！获得一颗星"}</b>${g("t" + a, "听正确时间")}<p>${it(a)}</p></div>` : t.error ? "再试试，注意时针和分针的位置。" : ""}</div>
 ${t.hinted && !t.done ? `<div class="tip">${g("hint", "听提示")}先看短时针走过了几，再从 12 开始，顺时针数长分针走过的小格。</div>` : ""}
 <div class="actions">${t.done ? v("next", (t.index === e - 1 ? "看成绩" : "下一题") + f("next"), "primary") : v("hint", f("bulb") + (t.hinted ? "收起提示" : "提示"), "secondary") + (t.assisted ? v("show", "看答案", "secondary") : "") + (d ? "" : v("submit", "确认" + f("check"), "primary"))}</div>`;
  }
  function V(t, a = false) {
    !i ||
      i.end ||
      i.done ||
      (!t && !a
        ? ((i.error = i.assisted = true), k("no"))
        : ((i.show = a),
          (i.done = true),
          (i.error = false),
          i.results.push(!i.assisted && !a),
          k(a ? "lamp" : "yay")),
      s(),
      l(),
      rt());
  }
  function Zt() {
    i.done &&
      (i.index === i.set.length - 1
        ? ((i.end = true), (p.best[m] = Math.max(p.best[m], i.results.filter(Boolean).length)), k("win"))
        : (i.index++, st()),
      s(),
      l(),
      window.scrollTo(0, 0));
  }
  function rt() {
    const t = select("#board").getBoundingClientRect().bottom;
    t > innerHeight - 6 &&
      window.scrollBy({
        top: t - innerHeight + 20,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth",
      });
  }
  function ot(t) {
    cancelAnimationFrame(G);
    c = null;
    h = null;
    m = t;
    t && ((i = p.games[t]), i || X());
    l();
    window.scrollTo(0, 0);
  }
  async function lt() {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (document.body.classList.contains("big")) {
      document.body.classList.remove("big");
      O();
      return;
    }
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.add("big");
      O();
      z("已切换到大屏显示");
    }
  }
  document.addEventListener("fullscreenchange", O);
  let U,
    P = false;
  function N() {
    clearTimeout(U);
  }
  document.addEventListener("pointerdown", (t) => {
    const a = t.target.closest('[data-a="adjust"]');
    if (((P = false), N(), !a || t.button !== 0)) return;
    const d = Number(a.dataset.v),
      e = () => {
        P = true;
        tt(d);
        U = setTimeout(e, 140);
      };
    U = setTimeout(e, 410);
  });
  for (const t of ["pointerup", "pointercancel", "contextmenu"]) document.addEventListener(t, N);
  window.addEventListener("blur", N);
  document.addEventListener("click", (t) => {
    const a = t.target.closest("[data-a]");
    if (!a || a.disabled) return;
    const d = a.dataset.a,
      e = a.dataset.v,
      o = Number(e);
    if (d === "read") {
      c?.playing && I();
      et(e === "time" ? "t" + (c ? r(Math.floor(c.start + c.value)) : p.time) : e, a);
      return;
    }
    switch ((w(), ["sound", "submit", "choose", "show", "hint", "preset"].includes(d) || k(), d)) {
      case "mode":
        (m !== o || c) && ot(o);
        break;
      case "help":
        I();
        wt();
        break;
      case "close":
        S.close();
        break;
      case "sound":
        p.sound = !p.sound;
        Y.pause();
        O();
        s();
        k();
        z(p.sound ? "音效已开启" : "音效已关闭，仍可点读");
        break;
      case "expand":
        lt();
        break;
      case "ring":
        p.ring = !p.ring;
        s();
        vt();
        c ? at() : F();
        break;
      case "preset":
        y(Math.floor(p.time / 60) * 60 + o);
        s();
        et(xt[o / 15]);
        break;
      case "now": {
        const u = new Date();
        y(u.getHours() * 60 + u.getMinutes());
        s();
        z("已拨到当前时间");
        break;
      }
      case "reset":
        y(180);
        s();
        break;
      case "adjust":
        (!P || t.detail === 0) && tt(o);
        P = false;
        break;
      case "demo":
        T();
        break;
      case "back":
        ot(0);
        break;
      case "step":
        T(o);
        break;
      case "rewind":
        T(c.n, false);
        break;
      case "play":
        c.playing ? I() : nt();
        break;
      case "round":
        X();
        l();
        break;
      case "level":
        o !== p.level[m] && ((p.level[m] = o), X(), l());
        break;
      case "choose":
        i.last = o;
        V(i.choices[o] === A());
        break;
      case "hint":
        i.assisted = true;
        i.hinted = !i.hinted;
        k("lamp");
        s();
        l();
        rt();
        break;
      case "show":
        V(false, true);
        break;
      case "submit":
        V(i.input === A());
        break;
      case "retry":
        X(i.set.filter((u, n) => !i.results[n]));
        l();
        break;
      case "review":
        i.index = o;
        s();
        l();
        break;
      case "next":
        Zt();
        break;
    }
  });
  S.addEventListener("close", w);
  document.addEventListener("keydown", (t) => {
    if (S.open || t.ctrlKey || t.metaKey || t.altKey) return;
    const a = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowDown: -60,
      ArrowUp: 60,
    }[t.key];
    E() && a && (t.preventDefault(), tt(a));
    t.key === "Escape" && document.body.classList.contains("big") && lt();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (N(), w(), I(), s());
  });
  yt();
  l();
})();
