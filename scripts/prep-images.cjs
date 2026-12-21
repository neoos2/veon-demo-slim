// One-off: client photos -> WebP with srcset widths. Run from site/: node scripts/prep-images.cjs
const sharp = require("sharp");
const fs = require("fs");
const S = "../design/build/src-img/"; // client originals live outside public/
const O = "public/img/";
const banner = S + "banner-m-2.webp.pagespeed.ce.zeiFJyjYtL.webp";
const jobs = [];
const out = (src, name, widths, opts = {}) => {
  for (const w of widths) {
    jobs.push((async () => {
      let p = sharp(src);
      if (opts.extract) p = p.extract(opts.extract);
      if (opts.ratio) p = p.resize({ width: w, height: Math.round(w * opts.ratio), fit: "cover", position: opts.position || "centre" });
      else p = p.resize({ width: w });
      await p.webp({ quality: opts.q || 78 }).toFile(`${O}${name}-${w}.webp`);
    })());
  }
};
// Procedure frames from the client's seasonal banner (coords in design/concept.md), 16:10, no baked captions
out(banner, "proc-inj", [480, 720, 1024], { extract: { left: 81, top: 389, width: 1072, height: 670 } });
out(banner, "proc-laser", [480, 720, 1024], { extract: { left: 1190, top: 389, width: 1072, height: 670 } });
out(banner, "proc-fotona", [480, 720, 1024], { extract: { left: 81, top: 1130, width: 1024, height: 640 } });
out(banner, "proc-smas", [480, 720, 1024], { extract: { left: 1190, top: 1130, width: 1024, height: 640 } });
out(S + "slim-home-57.jpg.pagespeed.ce.06XFAdhyfO.jpg", "cabinet", [360, 500], { q: 82 });
out(S + "lic97.jpg.pagespeed.ce.rZITBXK9ey.jpg", "licence", [400, 640], { q: 80 });
const people = {
  koval: "vrach-dermatolog-koval-inna-37.jpg", kapustiak: "vrach-dermatolog-kapustjak-ljudmila-72.jpg",
  moiseeva: "dermatolog-moiseeva-olesya-slim-42.jpg", melnyk: "dermatolog-lesya-melnik-slim.jpg",
  smolnykova: "dermatolog-kosmetolog-smolnikova-ekaterina-2023.jpg", havilei: "likar-dermatolog-gavilej-anastasiya-2025.jpg",
  ivanova: "likar-kosmetolog-olga-ivanova-slim.jpg", holovanova: "golovanova-evgenija-new-25-2.jpg",
  artemchuk: "artemchuk-galina-center-slim-kiev-2.jpg", vovk: "esteticheskaya-ginekologiya-2023.jpg",
  andriivska: "podolog-andreevskaya-oksana-2.jpg", vedkal: "podolog-vedkal-lyubov-foto.jpg",
  savchenko: "podolog-slim-savchenko-yuliya-10-25-2.jpg", mykhailov: "massazhist-mihajlov-jurij-2022-4.jpg",
  atomian: "masazhist-atomyan-albert-slim.jpg", mamenko: "masazhist-mamenko-solomiya-2.jpg",
  mashchenko: "foto-massazhist-margarita-mashchenko.jpg", borovyk: "foto-borovik-inesa.jpg",
};
for (const [k, f] of Object.entries(people)) out(S + f, "p-" + k, [240, 400], { ratio: 1.5, position: "top" });
Promise.all(jobs).then(() => {
  fs.copyFileSync(S + "ukr-slim.svg", "public/logo.svg");
  console.log("done", jobs.length, "files");
});
