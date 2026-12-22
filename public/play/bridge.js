/**
 * 学习活动和本站之间的一小段桥接（需求 P7）：全站声音关着时活动也不出声，父页面随时能切。
 * 放在每个活动页 <head> 最前面，早于活动自己的脚本。活动自己的声音按钮照常管它自己的那一层。
 */
(function () {
  "use strict";
  let quiet = false;
  try {
    quiet = JSON.parse(localStorage.getItem("tongbulian:v1") || "{}").settings?.soundEnabled === false;
  } catch {
    /* 存档读不了就当声音开着 */
  }

  // <audio> / new Audio()：muted 改成「活动自己要不要静音」和「全站静音」两层
  const media = HTMLMediaElement.prototype;
  const muted = Object.getOwnPropertyDescriptor(media, "muted");
  const wish = new WeakMap();
  const playing = new Set();
  const apply = (el) => muted.set.call(el, quiet || !!wish.get(el));
  Object.defineProperty(media, "muted", {
    configurable: true,
    enumerable: true,
    get() {
      return wish.has(this) ? wish.get(this) : quiet ? false : muted.get.call(this);
    },
    set(on) {
      wish.set(this, !!on);
      apply(this);
    },
  });
  const play = media.play;
  media.play = function () {
    if (!wish.has(this)) wish.set(this, this.defaultMuted);
    playing.add(this);
    this.addEventListener("ended", () => playing.delete(this), { once: true });
    apply(this);
    return play.call(this);
  };

  // Web Audio：接到扬声器的都先过一个总音量
  const masters = new Map();
  if (window.AudioNode) {
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to, ...rest) {
      if (!(to instanceof AudioDestinationNode) || to.context instanceof OfflineAudioContext) return connect.call(this, to, ...rest);
      const ctx = to.context;
      let master = masters.get(ctx);
      if (!master) {
        master = ctx.createGain();
        master.gain.value = quiet ? 0 : 1;
        connect.call(master, to);
        masters.set(ctx, master);
      }
      connect.call(this, master, ...rest);
      return to;
    };
  }

  // 浏览器自带的朗读
  const synth = window.speechSynthesis;
  if (synth) {
    const speak = synth.speak;
    synth.speak = function (u) {
      if (quiet) u.volume = 0;
      return speak.call(synth, u);
    };
  }

  window.playBridge = {
    setQuiet(on) {
      quiet = !!on;
      playing.forEach(apply);
      masters.forEach((m) => (m.gain.value = quiet ? 0 : 1));
      if (quiet) synth?.cancel();
    },
  };
})();
