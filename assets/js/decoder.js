// XLFN — decoder.js
// Picks a random backronym for #xlfn-decoder on load; click to re-roll.

(function () {
  "use strict";

  const BACKRONYMS = [
    "Xtremely Lightweight Factory of Nonsense",
    "eXperimental Lab for Nerds",
    "Xenomorphic Linear Framework of Noise",
    "eXecutable Late-Friday Nightmares",
    "Xylophone-Loving Farmers' Network",
    "eXtensible Ledger of Functional Nulls",
    "eXiled Linux Fans' Network",
    "Xerox-Like, Frankly Nothing",
    "eXtremely Late Friday Nights",
    "Xanthippe's Last Fight, Narrated",
    "eXception Lands Friday Night",
    "eXtraterrestrial Lambda Factory for Noodles",
    "eXit Loop? Finishes Never",
    "eXclusive League of Freelance Nappers",
    "eXpired License, Funding Needed",
    "Xylocaine for Legacy Frontend Nerves",
    "eXhausted Laptop, Flatwhite Needed",
    "eXpert-Level Feedback: Null",
    "Xi'an Lorry of Failures, Numbered",
    "eXploratory Lightbulb-Forging Nonprofit",
    "eXcessively Loud Facility for Napping",
    "eXact Location: Frankly, Nowhere",
    "eXtra-Large Factory of Numbers",
    "eXpedition Leader Found Napping",
    "eXistential Loops, Forever Nested",
    "eXciting Logs, Few Notice",
    "eXplosive Launch, Fallback: None",
    "Xtra-terrestrial Laboratory: Fauna Nearby",
    "eXhaust Leak, Fix Needed",
    "eXhibit L: Functionally Nothing",
    "Xylem-Level Fluid Networking",
    "eXtensive Logging, Facts Negligible",
    "eXhumed Legacy Framework Necromancy",
    "eXotic Linguistic Factory Noise",
    "eXpensive Lunches, Features Negligible",
    "eXperimental License to Fail Nicely",
    "eXemplary Level of Finishing Nothing",
    "Xenon-Lit Futuristic Neon",
    "eXit: Leave, Finish Nothing",
    "eXtract, Load, Finish Never",
  ];

  function pickIndex(excluding) {
    if (BACKRONYMS.length <= 1) return 0;
    let i = Math.floor(Math.random() * BACKRONYMS.length);
    if (i === excluding) i = (i + 1) % BACKRONYMS.length;
    return i;
  }

  function render(el, index) {
    el.textContent = BACKRONYMS[index];
    el.dataset.index = String(index);
    el.setAttribute("title", "click to re-roll");
  }

  function init() {
    const el = document.getElementById("xlfn-decoder");
    if (!el) return;
    render(el, pickIndex(-1));
    const reroll = () => {
      const prev = Number(el.dataset.index);
      render(el, pickIndex(Number.isNaN(prev) ? -1 : prev));
      if (window.xlfnTrack) window.xlfnTrack("decoder_reroll");
    };
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.addEventListener("click", reroll);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        reroll();
      }
    });
  }

  // Expose the full list for decoder.html to render.
  window.XLFN_BACKRONYMS = BACKRONYMS;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
