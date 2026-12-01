/* Msingi Web Studio: Christmas theme. Self-contained, no dependencies. */
(function () {
  "use strict";

  // Lights: enough bulbs to span the screen, rebuilt on resize
  var lights = document.createElement("ul");
  lights.className = "xmas-lights";
  lights.setAttribute("aria-hidden", "true");
  document.body.appendChild(lights);

  function buildLights() {
    var count = Math.max(10, Math.round(window.innerWidth / 34));
    lights.innerHTML = "";
    for (var i = 0; i < count; i++) {
      lights.appendChild(document.createElement("li"));
    }
  }
  buildLights();
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildLights, 150);
  });

  // Santa (hidden for the rest of the visit once closed)
  var KEY = "msingi-xmas-santa-closed";
  var closed = false;
  try { closed = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (closed) return;

  var santa = document.createElement("div");
  santa.className = "xmas-santa";
  santa.setAttribute("role", "img");
  santa.setAttribute("aria-label", "A happy Santa wishing you a Merry Christmas");
  santa.innerHTML =
    '<div class="xmas-bubble">Merry Christmas! 🎄and a Happy New 2027</div>' +
    '<button class="xmas-close" type="button" aria-label="Hide Santa">×</button>' +
    '<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">' +
      // body
      '<path d="M20 130 C20 100 38 92 60 92 C82 92 100 100 100 130 Z" fill="#d62839"/>' +
      '<rect x="20" y="118" width="80" height="12" fill="#fff"/>' +
      '<rect x="52" y="92" width="16" height="38" fill="#ffc233" opacity="0"/>' +
      // beard
      '<path d="M26 58 C20 92 40 112 60 112 C80 112 100 92 94 58 C84 70 36 70 26 58 Z" fill="#fff"/>' +
      // face
      '<ellipse cx="60" cy="58" rx="27" ry="25" fill="#f6c9a6"/>' +
      // hat
      '<path d="M30 46 C30 14 54 8 70 14 C84 20 90 34 90 46 Z" fill="#d62839"/>' +
      '<rect x="24" y="40" width="72" height="14" rx="7" fill="#fff"/>' +
      '<g class="xmas-pompom"><path d="M70 14 C84 10 96 20 92 34" fill="none" stroke="#d62839" stroke-width="7" stroke-linecap="round"/><circle cx="92" cy="36" r="8" fill="#fff"/></g>' +
      // cheeks
      '<circle cx="42" cy="68" r="6" fill="#ff8f8f" opacity="0.65"/>' +
      '<circle cx="78" cy="68" r="6" fill="#ff8f8f" opacity="0.65"/>' +
      // happy closed eyes (^ ^)
      '<g class="xmas-eyes" fill="none" stroke="#2b1b12" stroke-width="3.2" stroke-linecap="round">' +
        '<path d="M43 62 Q49 54 55 62"/><path d="M65 62 Q71 54 77 62"/>' +
      '</g>' +
      // moustache
      '<path d="M60 70 C54 64 40 66 38 74 C44 80 54 78 60 74 C66 78 76 80 82 74 C80 66 66 64 60 70 Z" fill="#fff"/>' +
      // big smile
      '<path d="M50 80 Q60 94 70 80 Z" fill="#8a2430"/>' +
      '<path d="M54 86 Q60 91 66 86 Q60 84 54 86 Z" fill="#ff7f90"/>' +
      // nose
      '<circle cx="60" cy="66" r="4.5" fill="#e9a07f"/>' +
    '</svg>';

  santa.querySelector(".xmas-close").addEventListener("click", function () {
    santa.remove();
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  });

  document.body.appendChild(santa);
})();
