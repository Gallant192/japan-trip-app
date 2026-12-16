// Color themes. Loaded in <head> so the saved theme applies before anything draws.
window.THEMES = {
  auto:     { name: "Classic", note: "Follows your phone's light / dark setting", scheme: "auto",
              preview: ["#fffaf2", "#1d2a52", "#ffc23d", "#e2412c", "#1f9e8f"] },
  light:    { name: "Classic light", scheme: "light", v: { bg: "#fffaf2", ink: "#1d2a52", soft: "#5a6386", card: "#ffffff", line: "#e6dfd2" } },
  dark:     { name: "Classic dark", scheme: "dark", v: { bg: "#141a33", ink: "#f3efe6", soft: "#aab1cf", card: "#1e2647", line: "#2f3961" } },
  sakura:   { name: "Sakura", scheme: "light", v: { bg: "#fff5f7", ink: "#4a2333", soft: "#8a5d6e", card: "#ffffff", line: "#f3d6df", red: "#d9486f", ind: "#4a2333", sun: "#ffd1dc", teal: "#5e9c73",
              home: "#4a2333", tokyo: "#f6a5bb", "tokyo-ink": "#4a2333", kyoto: "#d9486f", "kyoto-ink": "#ffffff", other: "#8fbf9f", "other-ink": "#23402e" } },
  matcha:   { name: "Matcha", scheme: "light", v: { bg: "#f6f4ea", ink: "#24341f", soft: "#5f6b55", card: "#fffdf6", line: "#dfe3cf", red: "#4f7d31", ind: "#24341f", sun: "#d9c27a", teal: "#6f8f3f",
              home: "#2f4a2a", tokyo: "#a8c686", "tokyo-ink": "#24341f", kyoto: "#4f7d31", "kyoto-ink": "#ffffff", other: "#c9a66b", "other-ink": "#24341f" } },
  sumi:     { name: "Sumi ink", scheme: "light", v: { bg: "#fafafa", ink: "#111111", soft: "#555555", card: "#ffffff", line: "#e2e2e2", red: "#c8102e", ind: "#111111", sun: "#f1e7d0", teal: "#2f6f62",
              home: "#111111", tokyo: "#111111", "tokyo-ink": "#ffffff", kyoto: "#c8102e", "kyoto-ink": "#ffffff", other: "#444444", "other-ink": "#ffffff" } },
  neon:     { name: "Neon Tokyo", scheme: "dark", v: { bg: "#0d0b1a", ink: "#f4f0ff", soft: "#a99fc9", card: "#1a1530", line: "#2e2650", red: "#e0287a", ind: "#0d0b1a", sun: "#00e5ff", teal: "#3ddc84",
              home: "#0d0b1a", tokyo: "#00e5ff", "tokyo-ink": "#0d0b1a", kyoto: "#e0287a", "kyoto-ink": "#ffffff", other: "#7cff6b", "other-ink": "#0d0b1a" } },
  night:    { name: "Night train", scheme: "dark", v: { bg: "#0f1720", ink: "#e6edf3", soft: "#8fa3b5", card: "#18232f", line: "#2a3846", red: "#d9622b", ind: "#0f1720", sun: "#f2cc60", teal: "#3fb9a5",
              home: "#0f1720", tokyo: "#f2cc60", "tokyo-ink": "#0f1720", kyoto: "#f0883e", "kyoto-ink": "#0f1720", other: "#3fb9a5", "other-ink": "#0f1720" } },
  pokemon:  { name: "Pokémon", scheme: "light", v: { bg: "#fffdf3", ink: "#1d2c5e", soft: "#56608a", card: "#ffffff", line: "#f0e6c4", red: "#d62f0c", ind: "#1d2c5e", sun: "#ffcb05", teal: "#2a75bb",
              home: "#2a75bb", tokyo: "#ffcb05", "tokyo-ink": "#1d2c5e", kyoto: "#d62f0c", "kyoto-ink": "#ffffff", other: "#1d2c5e", "other-ink": "#ffcb05" } },
  digimon:  { name: "Digimon", scheme: "light", v: { bg: "#f2f7ff", ink: "#10233f", soft: "#4d6382", card: "#ffffff", line: "#d6e3f5", red: "#d4621a", ind: "#10233f", sun: "#f5a623", teal: "#1f6fd1",
              home: "#10233f", tokyo: "#f5a623", "tokyo-ink": "#10233f", kyoto: "#1f6fd1", "kyoto-ink": "#ffffff", other: "#2fa84f", "other-ink": "#ffffff" } },
  apothecary:{ name: "Apothecary Diaries", scheme: "light", v: { bg: "#f7f1e3", ink: "#3b2a20", soft: "#7a6450", card: "#fffaf0", line: "#e6d9bd", red: "#a8322d", ind: "#3b2a20", sun: "#d9b26f", teal: "#4f7a5a",
              home: "#4a2c40", tokyo: "#d9b26f", "tokyo-ink": "#3b2a20", kyoto: "#a8322d", "kyoto-ink": "#ffffff", other: "#4f7a5a", "other-ink": "#ffffff" } },
  peanuts:  { name: "Peanuts", scheme: "light", v: { bg: "#fffdf2", ink: "#222222", soft: "#5c5c5c", card: "#ffffff", line: "#ece6cc", red: "#c8202b", ind: "#222222", sun: "#f9d84a", teal: "#3a7bbf",
              home: "#2b2b2b", tokyo: "#f9d84a", "tokyo-ink": "#222222", kyoto: "#c8202b", "kyoto-ink": "#ffffff", other: "#3a7bbf", "other-ink": "#ffffff" } },
  naruto:   { name: "Naruto", scheme: "light", v: { bg: "#fff7ef", ink: "#1b2a49", soft: "#5a6680", card: "#ffffff", line: "#f3dfc8", red: "#d4541a", ind: "#1b2a49", sun: "#f7931e", teal: "#2c6e8f",
              home: "#1b2a49", tokyo: "#f7931e", "tokyo-ink": "#1b2a49", kyoto: "#1b2a49", "kyoto-ink": "#f7931e", other: "#c0392b", "other-ink": "#ffffff" } },
  ghibli:   { name: "Ghibli", scheme: "light", v: { bg: "#f3f6ee", ink: "#2f3b2f", soft: "#5d6b5a", card: "#ffffff", line: "#dbe4d2", red: "#b8492f", ind: "#2f3b2f", sun: "#f2d27a", teal: "#5f8f6b",
              home: "#3f5f4a", tokyo: "#8ec5e8", "tokyo-ink": "#2f3b2f", kyoto: "#b8492f", "kyoto-ink": "#ffffff", other: "#5f8f6b", "other-ink": "#ffffff" } },
  sailormoon:{ name: "Sailor Moon", scheme: "light", v: { bg: "#fff5fb", ink: "#2b2353", soft: "#6a5f8f", card: "#ffffff", line: "#f6d9ea", red: "#d63a72", ind: "#2b2353", sun: "#ffd56b", teal: "#4fb3dd",
              home: "#2b2353", tokyo: "#ffd56b", "tokyo-ink": "#2b2353", kyoto: "#d63a72", "kyoto-ink": "#ffffff", other: "#4fb3dd", "other-ink": "#2b2353" } },
  pixel:    { name: "Pocket pixel", scheme: "light", v: { bg: "#c4cfa1", ink: "#1f2b14", soft: "#4a5a32", card: "#d6dfb6", line: "#9aaa72", red: "#3e5a1e", ind: "#1f2b14", sun: "#8b9c5a", teal: "#556b2f",
              home: "#1f2b14", tokyo: "#8b9c5a", "tokyo-ink": "#1f2b14", kyoto: "#3e5a1e", "kyoto-ink": "#e8efcf", other: "#556b2f", "other-ink": "#e8efcf" } }
};
(function () {
  var KEYS = ["bg", "ink", "soft", "card", "line", "red", "ind", "sun", "teal", "home", "tokyo", "tokyo-ink", "kyoto", "kyoto-ink", "other", "other-ink"];
  function lum(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  window.themeId = function () { var t; try { t = JSON.parse(localStorage.getItem("jgh-theme")); } catch (e) {} return THEMES[t] ? t : "auto"; };
  window.themeDark = function () { var s = THEMES[themeId()].scheme; return s === "auto" ? mq.matches : s === "dark"; };
  window.applyTheme = function (id) {
    if (!THEMES[id]) id = "auto";
    var t = THEMES[id], r = document.documentElement, v = t.v || {};
    KEYS.forEach(function (k) { if (v[k]) r.style.setProperty("--" + k, v[k]); else r.style.removeProperty("--" + k); });
    // Osaka and Nara take the theme's indigo and teal (or their own colours if a theme sets them).
    [["osaka", v.osaka || v.ind], ["nara", v.nara || v.teal]].forEach(function (x) {
      if (x[1]) { r.style.setProperty("--" + x[0], x[1]); r.style.setProperty("--" + x[0] + "-ink", lum(x[1]) > .55 ? (v.ink && lum(v.ink) < .3 ? v.ink : "#1d2a52") : "#ffffff"); }
      else { r.style.removeProperty("--" + x[0]); r.style.removeProperty("--" + x[0] + "-ink"); }
    });
    r.style.colorScheme = t.scheme === "auto" ? "" : t.scheme;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = v.home || v.ind || "#1d2a52";
    try { localStorage.setItem("jgh-theme", JSON.stringify(id)); } catch (e) {}
  };
  applyTheme(themeId());
})();
