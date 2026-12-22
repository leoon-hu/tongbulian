(() => {
  let n = 0;
  try {
    n = JSON.parse(localStorage.getItem("detective.mikan.202612.v1")).c;
  } catch {}
  let l = document.createElement("link"),
    a = [
      ["images/d0dc181f5be6.webp", "images/16bee3e7b729.webp", "images/76213ddbbc2f.webp"],
      ["images/bcaa74b34406.webp", "images/5168e4c063f1.webp", "images/89ddbc56e7bb.webp"],
    ][+matchMedia("(max-width:720px)").matches];
  l.rel = "preload";
  l.as = "image";
  l.href = "./" + (a[n] || a[0]);
  document.head.append(l);
})();
