(() => {
  const G = {},
    I =
      "1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632788659361533818279682303019520353018529689957736225994138912497217752834791315155748572424541506959508295331168617278558890750983817546374649393192550604009277016711390098488240128583616035637076601047101819429555961989467678374494482553797747268471040475346462080466842590694912933136770289891521047521620569660240580381501935112533824300355876402474964732639141992726042699227967823547816360093417216412199245863150302861829745557067498385054945885869269956909272107975093029553211653449872027559602364806654991198818347977535663698074265425278625518184175746728909777727938000816470600161452491921732172147723501414419735685481613611573525521334757418494684385233239073941433345477624168625189835694855620992192221842725502542568876717904946016534668049886272327917860857843838279679766814541009538837863609506800642251252051173929848960841284886269456042419652850222106611863067442786220391949450471237137869609563643719172874677646575739624138908658326459958133904780275900994657640789512694683983525957098258226205224894077267194782684826014769909026401363944374553050682034962524517493996514314298091906592509372216964615157098583874105978859597729754989301617539284681382686838689427741559918559252459539594310499725246808459872736446958486538367362226260991246080512438843904512441365497627807977156914359977001296160894416948685558484063534220722258284886481584560285060168427394522674676788952521385225499546667278239864565961163548862305774564980355936345681743241125150760694794510965960940252288797108931456691368672287489405601015033086179286809208747609178249385890097149096759852613655497818931297848216829989487226588048575640142704775551323796414515237462343645428584447952658678210511413547357395231134271661021359695362314429524849371871101457654035902799344037420073105785390621983874478084784896833214457138687519435064302184531910484810053706146806749192781911979399520614196634287544406437451237181921799983910159195618146751426912397489409071864942319615679452080951465502252316038819301420937621378559566389377870830390697920773467221825625996615014215030680384477345492026054146659252014974428507325186660021324340881907104863317346496514539057962685610055081066587969981635747363840525714591028970641401109712062804390397595156771577004203378699360072305587631763594218731251471205329281918261861258673215791984148488291644706095752706957220917567116722910981690915280173506712748583222871835209353965725121083579151369882091444210067510334671103141267111369908658516398315019701651511685171437657618351556508849099898599823873455283316355076479185358932261854896321329330898570642046752590709154814165498594616371802709819943099244889575712828905923233260972997120844335732654893823911932597463667305836041428138830320382490375898524374417029132765618093773444030707469211201913020330380197621101100449293215160842444859637669838952286847831235526582131449576857262433441893039686426243410773226978028073189154411010446823252716201052652272111660396665573092547110557853763466820653109896526918620564769312570586356620185581007293606598764861179104533488503461136576867532494416680396265797877185560845529654126654085306143444318586769751456614068007002378776591344017127494704205622305389945613140711270004078547332699390814546646458807972708266830634328587856983052358089330657574067954571637752542021149557615814002501262285941302164715509792592309907965473761255176567513575178296664547791745011299614890304639947132962107340437518957359614589019389713111790429782856475032031986915140287080859904801094121472213179476477726224142548545403321571853061422881375850430633217518297986622371721591607716692547487389866549494501146540628433663937900397692656721463853067360965712091807638327166416274888800786925602902284721040317211860820419000422966171196377921337575114959501566049631862947265473642523081770367515906735023507283540567040386743513622224771589150495309844489333096340878076932599397805419341447377441842631298608099888687413260472156951623965864573021631598193195167353812974167729478672422924654366800980676928238280689964004824354037014163149658979409243237896907069779422362508221688957383798623001593776471651228935786015881617557829735233446042815126272037343146531977774160319906655418763979293344195215413418994854447345673831624993419131814809277771038638773431772075456545322077709212019051660962804909263601975988281613323166636528619326686336062735676303544776280350450777235547105859548702790814356240145171806246436267945612753181340783303362542327839449753824372058353114771199260638133467768796959703098339130771098704085913374641442822772634659470474587847787201927715280731767907707157213444730605700733492436931138350493163128404251219256517980694113528013147013047816437885185290928545201165839341965621349143415956258658655705526904965209858033850722426482939728584783163057777560688876446248246857926039535277348030480290058760758251047470916439613626760449256274204208320856611906254543372131535958450687724602901618766795240616342522577195429162991930645537799140373404328752628889639958794757291746426357455254079091451357111369410911939325191076020825202618798531887705842972591677813149699009019211697173727847684726860849003377024242916513005005168323364350389517029893922334517220138128069650117844087451960121228599371623130171144484640903890644954440061986907548516026327505298349187407866808818338510228334508504860825039302133219715518430635455007668282949304137765527939751754613953984683393638304746119966538581538420568533862186725233402830871123282789212507712629463229563989898935821167456270102183564622013496715188190973038119800497340723961036854066431939509790190699639552453005450580685501956730229219139339185680344903982059551002263535361920419947455385938102343955449597783779023742161727111723643435439478221818528624085140066604433258885698670543154706965747458550332323342107301545940516553790686627333799585115625784322988273723198987571415957811196358330059408730681216028764962867446047746491599505497374256269010490377819868359381465741268049256487985561453723478673303904688383436346553794986419270563872931748723320837601123029911367938627089438799362016295154133714248928307220126901475466847653576164773794675200490757155527819653621323926406160136358155907422020203187277605277219005561484255518792530343513984425322341576233610642506390497500865627109535919465897514131034822769306247435363256916078154781811528436679570611086153315044521274739245449454236828860613408414863776700961207151249140430272538607648236341433462351897576645216413767969031495019108575984423919862916421939949072362346468441173940326591840443780513338945257423995082965912285085558215725031071257012668302402929525220118726767562204154205161841634847565169998116141010029960783869092916030288400269104140792886215078424516709087000699282120660418371806535567252532567532861291042487761825829765157959847035622262934860034158722980534989650226291748788202734209222245339856264766914905562842503912757710284027998066365825488926488025456610172967026640765590429099456815065265305371829412703369313785178609040708667114965583434347693385781711386455873678123014587687126603489139095620099393610310291616152881384379099042317473363948045759314931405297634757481193567091101377517210080315590248530906692037671922033229094334676851422144773793937517034436619910403375111735471918550464490263655128162288244625759163330391072253837421821408835086573917715096828874782656995995744906617583441375223970968340800535598491754173818839994469748676265516582765848358845314277568790029095170283529716344562129640435231176006651012412006597558512761785838292041974844236080071930457618932349229279650198751872127267507981255470958904556357921221033346697499235630254947802490114195212382815309114079073860251522742995818072471625916685451333123948049470791191532673430282441860414263639548000448002670496248201792896476697583183271314251702969234889627668440323260927524960357996469256504936818360900323809293459588970695365349406034021665443755890045632882250545255640564482465151875471196218443965825337543885690941130315095261793780029741207665147939425902989695946995565761218656196733786236256125216320862869222103274889218654364802296780705765615144632046927906821207388377814233562823608963208068222468012248261177185896381409183903673672220888321513755600372798394004152970028783076670944474560134556417254370906979396122571429894671543578468788614445812314593571984922528471605049221242470141214780573455105008019086996033027634787081081754501193071412233908663938339529425786905076431006383519834389341596131854347546495569781038293097164651438407007073604112373599843452251610507027056235266012764848308407611830130527932054274628654036036745328651057065874882256981579367897669742205750596834408697350201410206723585020072452256326513410559240190274216248439140359989535394590944070469120914093870012645600162374288021092764579310657922955249887275846101264836999892256959688159205600101655256375678",
    t = (M, N = document) => N.querySelector(M),
    d = (M, N = document) => Array.from(N.querySelectorAll(M)),
    j = (M) => `<svg class="ic" aria-hidden="true"><use href="#${M}"/></svg>`,
    O = (M, N, z = "", e = "", n = "", c = false) =>
      `<button data-a="${M}" data-n="${z}" class="${e}" ${n ? 'aria-label="' + n + '" title="' + n + '"' : ""} ${c ? "disabled" : ""}>${N}</button>`,
    oM = (M, N, z) => Math.min(z, Math.max(N, M)),
    C = t("#content"),
    h = t("#overlay"),
    J = t("#panel"),
    gM = "piOrbit.v1",
    T = {
      target: 100,
      group: 5,
      speed: 1,
      best: 0,
      sound: true,
      history: [],
      errors: [],
      pos: 0,
      session: null,
    };
  let TM = true;
  try {
    Object.assign(T, JSON.parse(localStorage.getItem(gM) || "{}"));
  } catch {
    TM = false;
  }
  (!Number.isInteger(T.target) || T.target < 1 || T.target > I.length) && (T.target = 100);
  [3, 4, 5, 10].includes(T.group) || (T.group = 5);
  const V = () => (T.group === 10 ? 50 : T.group * 10),
    Z = (M) => Math.floor(M / V()) * V();
  let i = 0,
    a = Z(oM(T.pos, 0, T.target - 1)),
    f = 0,
    l = new Set(),
    H,
    aM;
  function Y() {
    try {
      localStorage.setItem(gM, JSON.stringify(T));
    } catch {
      TM = false;
    }
  }
  function L(M) {
    const N = t("#toast");
    clearTimeout(aM);
    N.textContent = M;
    N.className = "visible";
    aM = setTimeout(() => (N.className = ""), 2100);
  }
  const zM = (M) => G[M] || "./audio/" + M + ".mp3",
    b = new Audio();
  b.preload = "none";
  b.volume = 0.38;
  function m(M = "tap") {
    T.sound && !g && ((b.src = zM(M)), b.play().catch(() => {}));
  }
  function yM() {
    const M = t("#soundBtn");
    M.innerHTML = j(T.sound ? "volume" : "mute");
    M.title = (T.sound ? "关闭" : "开启") + "操作音效";
    M.setAttribute("aria-label", M.title);
  }
  const MM = [50, 100, 200, 500, 1e3],
    lM = (M) =>
      [...MM, ...(M ? [2e3, 5e3, 1e4] : [])]
        .map((N) => O("target", N + " 位", N, T.target === N ? "active" : ""))
        .join("");
  function wM() {
    t("#goals").innerHTML =
      lM(false) +
      O(
        "custom",
        MM.includes(T.target) ? "自定义" : T.target + " 位" + j("down"),
        "",
        MM.includes(T.target) ? "" : "active",
      );
    t("#goalMobile").innerHTML = T.target + " 位" + j("down");
    t("#best").innerHTML = T.best + " <small>位</small>";
    t("#fill").style.width = oM((T.best * 100) / T.target, 0, 100) + "%";
    t(".track").title = "相对当前目标已达到 " + Math.min(100, Math.floor((T.best / T.target) * 100)) + "%";
  }
  function kM(M) {
    if (!Number.isInteger(M) || M < 1 || M > 1e4) return L("目标可设为 1 至 10000 之间的整数");
    E();
    r();
    T.target = M;
    l.clear();
    a = 0;
    T.pos = 0;
    Y();
    i === 2 && ((D = null), (U = false));
    p();
  }
  function u(M, N) {
    r();
    h.hidden && (H = document.activeElement);
    document.body.classList.add("locked");
    t("#app").inert = true;
    h.hidden = false;
    J.innerHTML = `<div class="row bar"><h2 id="caption">${M}</h2>${O("close", j("close"), "", "circle", "关闭")}</div><div class="body">${N}</div>`;
    t(".circle", J).focus({
      preventScroll: true,
    });
  }
  function E() {
    h.hidden ||
      ((h.hidden = true),
      (J.innerHTML = ""),
      document.body.classList.remove("locked"),
      (t("#app").inert = false),
      H != null &&
        H.isConnected &&
        H.focus({
          preventScroll: true,
        }));
  }
  function fM() {
    u(
      "背诵目标",
      `<p>选择要记住的小数位数，从小数点后第 1 位算起。</p><div class="presets">${lM(true)}</div><form id="targetForm"><label for="targetInput">自定义位数</label><div class="entry"><input type="number" inputmode="numeric" id="targetInput" value="${T.target}" min="1" max="10000" required><button class="mainbtn">确定</button></div><small>支持 1 至 10,000 位</small></form>`,
    );
    t("#targetForm").onsubmit = (M) => {
      M.preventDefault();
      kM(Number(t("#targetInput").value));
    };
  }
  function mM() {
    u(
      "定位到小数位",
      `<form id="jump"><label for="place">想从第几位开始练习？</label><div class="entry"><input type="number" inputmode="numeric" id="place" min="1" max="10000" value="${a + 1}" required><button class="mainbtn">定位</button></div><small>超出当前目标时，自动扩大练习范围。</small></form>`,
    );
    t("#jump").onsubmit = (M) => {
      M.preventDefault();
      xM(+t("#place").value - 1);
    };
  }
  function xM(M) {
    if (M < 0 || M >= I.length || !Number.isInteger(M)) return;
    E();
    r();
    M >= T.target && (T.target = Math.min(1e4, Math.ceil((M + 1) / 100) * 100));
    i === 2 && (i = 0);
    a = Z(M);
    T.pos = a;
    Y();
    p();
    const N = t('[data-idx="' + M + '"]');
    N == null || N.classList.add("pin");
    N == null ||
      N.scrollIntoView({
        block: "nearest",
      });
  }
  function hM() {
    u(
      "怎么玩",
      `<article><h3>π 是什么？</h3><p>圆的周长除以它的直径，得到的数就是圆周率 π。它的小数部分无限延伸，并且不循环。这里收录小数点后前 10,000 位。比如目标是 5 位，要记的就是 14159。</p>
 <h3>看数跟读</h3><p>点“开始跟读”从本页顺序往后读。第一页会先读“三点”。点数字组可单独听这一组。可以改语速，也可以选择单组或整页循环。点中间的位数范围，能直接跳到指定位置。</p>
 <h3>遮挡背诵</h3><p>先自己背，再点数字组揭晓。可以全部遮住、每组留首位，或隔位遮住。这里只做自查，不录音。</p>
 <h3>默写挑战</h3><p>从小数点后的 1 开始输入，无需再写 3 和小数点。按错后可以重试，点提示可查看当前位。可使用电脑数字键。最高纪录只计算从第 1 位起、第一次出错或使用提示前连续正确的位数。</p>
 <p>默写进度、纪录和易错位置保存在当前浏览器中。右上角的声音按钮只控制操作音效。</p></article>`,
    );
  }
  function bM() {
    const M = T.history
      .map(
        (N) =>
          `<div class="line"><span>${N.date}<small>${N.type} · 第 ${N.from}–${N.to} 位</small></span><b>${N.clean}/${N.to - N.from + 1} 正确</b></div>`,
      )
      .join("");
    u(
      "学习记录",
      `<div class="summary"><span>${j("trophy")} 最佳连对 <b>${T.best} 位</b></span><span>易错位置 <b>${T.errors.length} 处</b></span></div>
 ${T.session ? O("resume", "继续上次挑战 · 第 " + (T.session.pos + 1) + " 位" + j("right"), "", "mainbtn wide") : ""}
 <h3>易错位置</h3>${
   T.errors.length
     ? '<p>点位数回看原文。重练时独立答对即可移出。</p><div class="mistakes">' +
       T.errors
         .slice(0, 24)
         .map((N) => O("locate", "第 " + (N + 1) + " 位", N))
         .join("") +
       (T.errors.length > 24 ? "<small>显示最近 24 处</small>" : "") +
       "</div>" +
       O("drill", "重练易错组" + j("right"), "", "lightbtn wide")
     : "<p>暂无错题。写错或看过提示的数字会记在这里。</p>"
 }
 <h3>最近完成的挑战</h3>${M || "<p>完成一轮默写后，这里会显示成绩。</p>"}${TM ? "" : "<p>当前浏览器不能保存记录。</p>"}`,
    );
  }
  const v = () => Math.min(T.target, a + V());
  function nM(M, N) {
    const z = I.slice(M, M + N),
      e = i === 1 && !l.has(M),
      n = [...z]
        .map((c, o) => {
          const y = e && (f === 0 || (f === 1 && o > 0) || (f === 2 && o % 2 === 0));
          return `<span data-idx="${M + o}" class="${y ? "hidden" : ""}">${y ? "•" : c}</span>`;
        })
        .join("");
    return O(
      "group",
      n,
      M,
      "chunk" + (e ? " covered" : ""),
      (i === 0 ? "听读" : e ? "揭晓" : "遮挡") +
        "第" +
        (M + 1) +
        "到" +
        (M + N) +
        "位" +
        (e ? "" : "，" + [...z].join(" ")),
    );
  }
  function R() {
    const M = T.group,
      N = M === 10 ? 10 : M * 2,
      z = v();
    let e = "";
    for (let c = a; c < z; c += N) {
      const o = Math.min(N, z - c);
      e += `<div class="digitrow"><small>${c + 1}–${c + o}</small>${nM(c, Math.min(o, M))}${o > M ? nM(c + M, o - M) : ""}</div>`;
    }
    const n = t("#digits");
    if (((n.className = "size" + M + (a >= 990 ? " long" : "")), (n.innerHTML = e), M !== 10))
      for (const c of d(".digitrow")) c.children.length === 2 && c.classList.add("partial");
    if (i === 1) {
      const c = d(".covered").length === 0;
      t("[data-a=all]").innerHTML = j(c ? "hide" : "show") + (c ? "重新遮挡" : "全部揭晓");
      t("[data-a=reveal]").disabled = c;
    }
  }
  function S() {
    const M = v();
    C.innerHTML = `<div class="reader"><div class="toprow">
 <div class="pi"><i>π</i> = <span id="three">3</span><span id="decimal">.${a ? "…" : ""}</span></div>
 <div class="pager">${O("turn", j("left"), -1, "arrow", "上一页", a === 0)}${O("jump", "第 " + (a + 1) + "–" + M + " 位", "", "position", "跳转到指定位数")}${O("turn", j("right"), 1, "arrow", "下一页", M === T.target)}</div>
 <label class="select"><select id="size" aria-label="分组方式">${[3, 4, 5, 10].map((N) => '<option value="' + N + '" ' + (N === T.group ? "selected" : "") + ">" + N + " 位一组</option>").join("")}</select>${j("down")}</label>
 </div><div id="digits"></div>
 <div class="note" id="readTip">${i === 0 ? "点数字组单独听读，点位数范围可跳转" : "点数字组揭晓答案，再点一次遮住"}</div>
 <div class="actions">${i === 0 ? O("speed", j("speed") + (T.speed === 1 ? "1.0" : T.speed) + "×", "", "lightbtn", "调整语速") + O("play", j("play") + "开始跟读", "", "mainbtn") + O("repeat", j("loop") + IM[w], "", w ? "lightbtn accent" : "lightbtn", "切换循环方式") : O("mask", ["全遮挡", "留首位", "隔位遮"][f] + j("down"), "", "lightbtn", "切换遮挡方式") + O("reveal", j("show") + "逐组揭晓", "", "mainbtn") + O("all", "", "", "lightbtn")}</div></div>`;
    R();
    t("#size").onchange = (N) => {
      r();
      T.group = +N.target.value;
      a = Z(a);
      T.pos = a;
      l.clear();
      Y();
      S();
    };
  }
  function p() {
    wM();
    d("nav button").forEach((M, N) => M.setAttribute("aria-pressed", N === i));
    i === 2 ? HM() : S();
  }
  let g = false,
    A = false,
    w = 0,
    x,
    F,
    B = {},
    Q = 0,
    DM,
    s = 0,
    $ = -1,
    W = 0;
  const IM = ["顺序", "单组", "整页"],
    k = new Audio();
  k.preload = "none";
  function _() {
    const M = t("[data-a=play]");
    M &&
      ((M.innerHTML = g ? j("pause") + "暂停" : j("play") + (A ? "继续跟读" : "开始跟读")),
      (t("#readTip").textContent =
        g || A
          ? s < 0
            ? "从三点开始"
            : (A ? "暂停在" : "正在跟读") + "小数点后第 " + (s + 1) + " 位"
          : "点数字组单独听读，点位数范围可跳转"));
  }
  function NM(M) {
    var z;
    if (
      (d(".lit,.activeGroup,.pin", C).forEach((e) => e.classList.remove("lit", "activeGroup", "pin")),
      M == null)
    )
      return;
    const N = t(M === -2 ? "#three" : M === -1 ? "#decimal" : '[data-idx="' + M + '"]');
    N && (N.classList.add("lit"), (z = N.closest(".chunk")) == null || z.classList.add("activeGroup"));
  }
  function r(M = false) {
    if ((++Q, clearTimeout(DM), (g = false), (A = M), F)) {
      try {
        F.stop();
      } catch {}
      F = null;
    }
    k.pause();
    k.onended = null;
    k.onerror = null;
    M || (NM(), ($ = -1));
    _();
  }
  function sM(M) {
    if (M !== Q || !g) return;
    let N = s + 1,
      z = false;
    if (w === 1 && N >= Math.min(W + T.group, T.target)) ((N = W), (z = true));
    else if ($ >= 0 && N >= Math.min($ + T.group, T.target)) {
      r();
      return;
    } else if (N >= v() && w === 2) ((N = a), (z = true));
    else if (N >= T.target) {
      r();
      L("已读完目标范围");
      return;
    }
    N >= 0 && N % T.group === 0 && s >= 0 && (z = true);
    DM = setTimeout(
      () => {
        M !== Q ||
          !g ||
          ((s = N), (s >= v() || (s >= 0 && s < a)) && ((a = Z(s)), (T.pos = a), Y(), S()), eM(M));
      },
      (z ? 390 : 55) / T.speed,
    );
  }
  async function eM(M) {
    if (M !== Q || !g) return;
    const N = s === -2 ? "d3" : s === -1 ? "point" : "d" + I[s],
      z = T.speed,
      e = () => {
        Q === M && (r(), L("读音没有加载成功，请再点一次"));
      };
    if (!x) {
      k.src = zM(N);
      k.currentTime = 0;
      k.playbackRate = z;
      k.onplaying = () => {
        Q === M && (NM(s), _());
      };
      k.onended = () => sM(M);
      k.onerror = e;
      k.play().catch(e);
      return;
    }
    try {
      const n = await UM(N);
      if (Q !== M || !g) return;
      const c = x.createBufferSource();
      c.buffer = n;
      c.playbackRate.value = z < 1 ? 0.92 : z === 1 ? 1 : z === 1.25 ? 1.14 : 1.25;
      c.connect(x.destination);
      F = c;
      const o = Math.max(0, 0.59 / z - n.duration / c.playbackRate.value);
      c.onended = () => {
        c.disconnect();
        M === Q && (DM = setTimeout(() => sM(M), o * 1e3));
      };
      c.start();
      NM(s);
      _();
    } catch {
      Q === M && ((x = null), eM(M));
    }
  }
  function UM(M) {
    B[M] ||
      (B[M] = (async () => {
        let N;
        if (G[M]) N = Uint8Array.from(atob(G[M].split(",")[1]), (z) => z.charCodeAt(0)).buffer;
        else {
          const z = await fetch(zM(M));
          if (!z.ok) throw Error("MP3");
          N = await z.arrayBuffer();
        }
        return x.decodeAudioData(N);
      })().catch((N) => {
        throw (delete B[M], N);
      }));
    return B[M];
  }
  function iM(M = -1) {
    if (M === -1 && g) {
      r(true);
      return;
    }
    if (g && M >= 0 && $ === M) {
      r();
      return;
    }
    (M >= 0 || !A) && (r(), ($ = M), (s = M >= 0 ? M : a === 0 ? -2 : a), (W = Math.max(0, s)));
    A = false;
    g = true;
    b.pause();
    _();
    const N = window.AudioContext || window.webkitAudioContext;
    if (N && (!location.href.startsWith("file:") || G.d0))
      try {
        x || (x = new N());
        x.state !== "running" && x.resume().catch(() => {});
      } catch {
        x = null;
      }
    const z = ++Q;
    if ((eM(z), x))
      for (let e of ["d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "point"])
        UM(e).catch(() => {});
  }
  function vM() {
    w = (w + 1) % 3;
    w === 1 && (g || A) ? (W = Math.floor(Math.max(0, s) / T.group) * T.group) : w !== 1 && ($ = -1);
    const M = t("[data-a=repeat]");
    M.innerHTML = j("loop") + IM[w];
    M.classList.toggle("accent", !!w);
    L(["顺序读到目标位数", "循环朗读当前组", "循环朗读当前页"][w]);
  }
  function $M() {
    const M = [0.75, 1, 1.25, 1.5];
    T.speed = M[(M.indexOf(T.speed) + 1) % 4];
    Y();
    t("[data-a=speed]").innerHTML = j("speed") + (T.speed === 1 ? "1.0" : T.speed) + "×";
    L("语速 " + T.speed + " 倍");
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && g && r(true);
  });
  let D = null,
    U = false;
  function QM(M, N) {
    return {
      from: M,
      to: N,
      pos: M,
      wrong: [],
      mistake: false,
      shown: false,
    };
  }
  function P(M = 0, N = T.target, z = false) {
    E();
    r();
    i = 2;
    U = z;
    D = QM(M, N);
    p();
  }
  function LM() {
    T.session && (r(), E(), (i = 2), (U = false), (D = T.session), (T.target = D.to), p());
  }
  function X() {
    !U && D.pos < D.to && (T.session = D);
    Y();
    wM();
  }
  function HM() {
    if (!D)
      if (T.session && T.session.to === T.target) ((D = T.session), (U = false));
      else if (T.session) {
        C.innerHTML = `<div class="resume"><div class="badge">${j("history")}</div><h2>上次练到了第 ${T.session.pos + 1} 位</h2><p>上次的目标是 ${T.session.to} 位。开启新挑战会替换上次进度。</p>${O("resume", "继续上次挑战", "", "mainbtn wide")}${O("new", "从头挑战 " + T.target + " 位", "", "lightbtn wide")}</div>`;
        return;
      } else ((D = QM(0, T.target)), (U = false));
    if (D.pos === D.to) {
      AM();
      return;
    }
    C.innerHTML = `<div class="write"><div class="row writeTop"><h3>${U ? "分段练习" : "从头默写"}</h3>${O("range", "选择起点" + j("down"), "", "flat")}</div>
 <div class="row status"><span id="counts"></span><small id="correct"></small></div><div class="progress"><div></div></div>
 <div id="window"></div><div id="msg" role="status"></div>
 <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((M) => O("number", M, M)).join("")}</div>
 <div class="row writeControls">${O("restart", j("history") + "重新开始", "", "flat")}${O("tip", j("light") + "提示一位", "", "flat")}${O("backRead", j("hear") + "回看本组", "", "flat")}</div></div>`;
    K();
  }
  function K() {
    if (!t("#window")) return;
    const { from: M, pos: N, to: z, wrong: e, shown: n, mistake: c } = D,
      o = 10;
    t("#counts").textContent = "第 " + (N + 1) + " / " + z + " 位";
    t("#correct").textContent = "首次答对 " + (N - M - e.filter((OM) => OM < N).length) + " 位";
    t(".progress div").style.width = ((N - M) / (z - M)) * 100 + "%";
    const y = M + o * Math.floor((N - M) / o),
      EM = Math.min(y + o, z),
      uM =
        y === 0
          ? "π = 3."
          : y === M
            ? "从第 " + (y + 1) + " 位开始"
            : "… " + I.slice(Math.max(M, y - 10), y).replace(/(.{5})(.{5})/, "$1 $2");
    t("#window").innerHTML = `<small>${uM}</small><div class="answerDigits">${Array.from(
      {
        length: EM - y,
      },
      (OM, pM) => {
        const q = y + pM,
          cM = q < N,
          jM = q === N;
        return (
          '<span class="' +
          (jM ? "here" : cM ? (e.includes(q) ? "helped" : "ok") : "blank") +
          '">' +
          (cM || (jM && n) ? I[q] : "") +
          "</span>"
        );
      },
    ).join("")}</div>`;
    t("#msg").textContent = n
      ? "这一位是 " + I[N] + "，输入后继续"
      : c
        ? "再想想第 " + (N + 1) + " 位，试试另一个数字"
        : N === 0
          ? "从小数点后第一位开始，不用输入 3 和小数点"
          : "输入小数点后第 " + (N + 1) + " 位";
    t("#msg").className = c ? "error" : "";
  }
  function tM() {
    const M = D.pos;
    D.wrong.includes(M) || D.wrong.push(M);
    D.mistake = true;
    T.errors = [M, ...T.errors.filter((N) => N !== M)];
    X();
  }
  function YM(M) {
    if (!D || D.pos >= D.to || !t("#window")) return;
    const N = D.pos;
    if (I[N] !== String(M)) {
      tM();
      m("retry");
      K();
      const e = t(".here");
      e.classList.add("no");
      setTimeout(() => e.classList.remove("no"), 450);
      return;
    }
    if (
      (!D.mistake && (T.errors = T.errors.filter((e) => e !== N)),
      D.pos++,
      (D.shown = D.mistake = false),
      !U && !D.wrong.length && (T.best = Math.max(T.best, D.pos)),
      D.pos === D.to)
    ) {
      U || (T.session = null);
      const e = D.to - D.from - D.wrong.length;
      T.history.unshift({
        from: D.from + 1,
        to: D.to,
        type: U ? "分段练习" : "从头默写",
        date: new Date().toLocaleDateString("zh-CN"),
        clean: e,
      });
      T.history.length = Math.min(T.history.length, 20);
      X();
      m("crown");
      AM();
    } else (m(D.pos % 10 === 0 ? "star" : "tap"), X(), K());
  }
  function AM() {
    let M = D.to - D.from,
      N = D.wrong.length;
    C.innerHTML = `<div class="result"><div class="badge">${j("trophy")}</div>
 <h2>${N ? "完成本次默写！" : "全部正确，挑战成功！"}</h2>
 <p>小数点后第 ${D.from + 1}–${D.to} 位</p>
 <div class="total"><div>首次答对<b>${M - N} / ${M}</b></div><div>正确率<b>${N ? Math.floor(((M - N) * 1e3) / M) / 10 : 100}%</b></div></div>
 ${
   N
     ? '<p>需要再练的数字</p><div class="mistakes">' +
       D.wrong
         .slice(0, 10)
         .map((z) => O("retry", "第 " + (z + 1) + " 位 · " + I[z], z))
         .join("") +
       "</div>"
     : ""
 }
 <div class="again">${O("again", "再来一次", "", "lightbtn")}${N ? O("retry", "练习易错组", D.wrong[0], "mainbtn") : O("done", "返回跟读", "", "mainbtn")}</div></div>`;
  }
  function CM() {
    u(
      "选择默写起点",
      `<form id="startForm"><label for="startNo">从小数点后第几位开始？</label><div class="entry"><input id="startNo" min="1" max="${T.target}" required type="number" inputmode="numeric" value="${a + 1}"><button class="mainbtn">开始</button></div><small>练到目标第 ${T.target} 位。从中途开始的分段练习不计入最佳连对。</small></form>
 ${O("practice", "只练当前页 · 第 " + (a + 1) + "–" + v() + " 位", "", "lightbtn wide")}
 ${T.session ? O("resume", "继续从头默写 · 第 " + (T.session.pos + 1) + " 位", "", "lightbtn wide") : ""}`,
    );
    t("#startForm").onsubmit = (M) => {
      M.preventDefault();
      let N = +t("#startNo").value - 1;
      N === 0 ? dM(0, T.target, false) : P(N, T.target, true);
    };
  }
  function dM(M, N, z) {
    if (!z && T.session) {
      u(
        "重新挑战",
        `<p>本次会从第 1 位开始，替换未完成的进度。已获得的纪录会保留。</p>${O("new", "确定重来", N, "mainbtn wide")}`,
      );
      return;
    }
    P(M, N, z);
  }
  function rM(M) {
    const N = T.group,
      z = Math.floor(M / N) * N;
    P(z, Math.min(I.length, z + N), true);
  }
  function SM() {
    if (!D || !t("#window")) return;
    tM();
    D.shown = true;
    const M = D.pos,
      N = Math.floor(M / T.group) * T.group;
    u(
      "回看这一组",
      `<p>小数点后第 ${N + 1}–${Math.min(N + T.group, D.to)} 位</p><div class="preview">${[...I.slice(N, Math.min(D.to, N + T.group))].map((z, e) => (e + N === M ? "<b>" + z + "</b>" : z)).join("")}</div><p>第 ${M + 1} 位已加入易错位置。</p>${O("close", "继续默写", "", "mainbtn wide")}`,
    );
    K();
  }
  function PM(M) {
    i !== M && (r(), (i = M), l.clear(), p());
  }
  document.addEventListener("click", (M) => {
    if (M.target === h) {
      E();
      return;
    }
    const N = M.target.closest("[data-a]");
    if (!N || N.disabled) return;
    const z = N.dataset.a,
      e = +N.dataset.n;
    switch ((["group", "number", "play", "sound", "speed", "repeat"].includes(z) || m(), z)) {
      case "help":
        hM();
        break;
      case "history":
        bM();
        break;
      case "sound":
        T.sound = !T.sound;
        T.sound ? m() : b.pause();
        yM();
        Y();
        L(T.sound ? "操作音效已开启" : "操作音效已关闭，仍可主动跟读");
        break;
      case "mode":
        PM(e);
        break;
      case "target":
        kM(e);
        break;
      case "custom":
        fM();
        break;
      case "turn":
        r();
        a += e * V();
        T.pos = a;
        Y();
        S();
        break;
      case "jump":
        mM();
        break;
      case "play":
        iM();
        break;
      case "speed":
        $M();
        break;
      case "repeat":
        vM();
        break;
      case "group":
        if (!i) {
          iM(e);
          break;
        }
        m();
        l.has(e) ? l.delete(e) : l.add(e);
        R();
        break;
      case "reveal": {
        let n = t(".covered");
        n && l.add(+n.dataset.n);
        R();
        break;
      }
      case "all":
        d(".covered").length ? d(".chunk").forEach((n) => l.add(+n.dataset.n)) : l.clear();
        R();
        break;
      case "mask":
        f = (f + 1) % 3;
        l.clear();
        S();
        break;
      case "number":
        YM(e);
        break;
      case "tip":
        tM();
        D.shown = true;
        X();
        K();
        break;
      case "range":
        CM();
        break;
      case "practice":
        P(a, v(), true);
        break;
      case "again":
      case "restart":
        dM(D.from, D.to, U);
        break;
      case "new":
        T.session = null;
        Y();
        P(0, e || T.target, false);
        break;
      case "backRead":
        SM();
        break;
      case "resume":
        LM();
        break;
      case "drill":
        rM(T.errors[0]);
        break;
      case "retry":
        rM(e);
        break;
      case "done":
        D = null;
        i = 0;
        a = 0;
        T.pos = 0;
        Y();
        p();
        break;
      case "close":
        E();
        break;
      case "locate":
        xM(e);
        break;
    }
  });
  document.addEventListener("keydown", (M) => {
    if (h.hidden)
      !M.metaKey &&
        !M.ctrlKey &&
        !M.altKey &&
        i === 2 &&
        /^\d$/.test(M.key) &&
        !M.repeat &&
        (M.preventDefault(), YM(+M.key));
    else if ((M.key === "Escape" && E(), M.key === "Tab")) {
      const N = d("input,button:not(:disabled)", J),
        z = N[N.length - 1];
      M.shiftKey && document.activeElement === N[0]
        ? (M.preventDefault(), z.focus())
        : !M.shiftKey && document.activeElement === z && (M.preventDefault(), N[0].focus());
    }
  });
  yM();
  p();
})();
