(function () {
  const h = typeof location !== "undefined" ? location.hostname : "";
  if (h === "lake-effect-bodywork.github.io") {
    location.replace(
      "https://lakeeffectbody.work" + location.pathname + location.search + location.hash
    );
    return;
  }
  if (h === "www.lakeeffectbody.work") {
    location.replace(
      "https://lakeeffectbody.work" + location.pathname + location.search + location.hash
    );
  }
})();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const yearEl = document.querySelector("#year");
const successBanner = document.querySelector("#booking-success");
const signupBanner = document.querySelector("#signup-success");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const sessionTiles = document.querySelector(".session-tiles");
const sessionBooking = document.querySelector(".session-booking");

if (sessionTiles && sessionBooking) {
  const intro = document.querySelector(".session-picker-intro");
  const calendlyBox = sessionBooking.querySelector(".session-calendly");
  const backBtn = sessionBooking.querySelector(".session-back");

  const showTiles = () => {
    calendlyBox.innerHTML = "";
    calendlyBox.style.height = "";
    sessionBooking.hidden = true;
    sessionTiles.hidden = false;
    if (intro) intro.hidden = false;
    sessionTiles.querySelector("button")?.focus({ preventScroll: true });
  };

  const openCalendly = (url) => {
    // Without the Calendly script (blocked or still loading), go to the booking page directly.
    if (!window.Calendly || typeof window.Calendly.initInlineWidget !== "function") {
      window.location.href = url;
      return;
    }
    sessionTiles.hidden = true;
    if (intro) intro.hidden = true;
    sessionBooking.hidden = false;
    calendlyBox.innerHTML = "";
    window.Calendly.initInlineWidget({ url, parentElement: calendlyBox, resize: true });
    document.querySelector("#book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  sessionTiles.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-calendly-url]");
    if (tile) openCalendly(tile.dataset.calendlyUrl);
  });

  backBtn.addEventListener("click", showTiles);
}

if (successBanner) {
  const params = new URLSearchParams(window.location.search);
  if (params.get("sent") === "1") {
    successBanner.hidden = false;
    params.delete("sent");
    const next = params.toString();
    const cleanUrl = `${window.location.pathname}${next ? `?${next}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", cleanUrl);
  }
}

if (signupBanner) {
  const params = new URLSearchParams(window.location.search);
  if (params.get("signup") === "1") {
    signupBanner.hidden = false;
    params.delete("signup");
    const next = params.toString();
    const cleanUrl = `${window.location.pathname}${next ? `?${next}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", cleanUrl);
  }
}
