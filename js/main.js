const $ = (s) => document.querySelector(s);
const root = document.documentElement;
function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("portfolio." + key);
    localStorage.setItem("portfolio." + key, value);
  } catch {}
}
let en = preference("language") === "en",
  light = preference("theme") === "light";
const tr = (fr, english) => (en ? english : fr);
const translations = document.querySelectorAll("[data-en]");
translations.forEach((el) => (el.dataset.fr = el.textContent));
const links = [
  ["about", "Profil", "Profile"],
  ["education", "Parcours", "Education"],
  ["internships", "Stages", "Experience"],
  ["projects", "Projets", "Projects"],
  ["skills", "Compétences", "Skills"],
  ["certifications", "Certifications", "Credentials"],
  ["contact", "Contact", "Contact"],
];
const menu = $("#menu"),
  nav = $("nav");
function openMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => openMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    openMenu(false);
    menu.focus();
  }
});
function theme() {
  root.classList.toggle("light", light);
  const btn = $("#theme");
  const symbol = light
    ? '<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z"/>'
    : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
  btn.innerHTML =
    '<svg width="19" height="19" style="display:block" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">' +
    symbol +
    "</svg>";
  btn.title = light
    ? tr("Mode sombre", "Dark mode")
    : tr("Mode clair", "Light mode");
  btn.setAttribute("aria-label", btn.title);
}
$("#theme").onclick = () => {
  light = !light;
  preference("theme", light ? "light" : "dark");
  theme();
};
const choice = $("#cv-choice");
function cv() {
  const stem = choice.value + (en ? "-en" : "");
  $("#format").textContent = en ? "PDF · EN" : "PDF · FR";
  $("#view").href = $("#download").href = stem + ".pdf";
  $("#download").download =
    "Tayeb_Zerarga_" + stem + "-" + (en ? "EN" : "FR") + ".pdf";
  $("#qr").src = "assets/" + stem + ".png";
  $("#qr").alt =
    tr("Code QR du CV", "CV QR code") + " · " + choice.selectedOptions[0].text;
}
choice.onchange = cv;
window.addEventListener("pageshow", cv);
let state = "";
function feedback() {
  const messages = {
    sending: ["Envoi en cours…", "Sending…"],
    ok: [
      "Merci, votre message a été envoyé.",
      "Thanks, your message was sent.",
    ],
    error: [
      "Échec de l’envoi. Contactez-moi directement par e-mail.",
      "Message not sent. Please email me directly.",
    ],
  };
  $("output").textContent = state ? tr(...messages[state]) : "";
}
function language() {
  root.lang = en ? "en" : "fr";
  translations.forEach((el) => (el.textContent = el.dataset[root.lang]));
  nav.innerHTML = links
    .map(
      ([id, fr, english]) =>
        '<a href="#' + id + '">' + tr(fr, english) + "</a>",
    )
    .join("");
  $("#lang").innerHTML = tr(
    "<strong>FR</strong> / EN",
    "FR / <strong>EN</strong>",
  );
  $("#lang").setAttribute(
    "aria-label",
    tr("Switch to English", "Passer en français"),
  );
  $("meta[name=description]").content = tr(
    "Élève ingénieur à l’INSA Lyon. Projets, expériences et CV en réseaux, cloud et télécommunications.",
    "Engineering student at INSA Lyon. Projects, experience and CVs in networking, cloud and telecommunications.",
  );
  theme();
  cv();
  feedback();
}
$("#lang").onclick = () => {
  en = !en;
  preference("language", en ? "en" : "fr");
  language();
};
language();
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((items) =>
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add("enter");
        observer.unobserve(item.target);
      }
    }),
  );
  document
    .querySelectorAll("section:not(#about)")
    .forEach((section) => observer.observe(section));
}
const form = $("form");
form.onsubmit = async (e) => {
  e.preventDefault();
  const submit = form.querySelector("button");
  if (submit.disabled) return;
  submit.disabled = true;
  state = "sending";
  feedback();
  try {
    const data = Object.fromEntries(new FormData(form));
    data._subject =
      tr("Portfolio · Message de ", "Portfolio · Message from ") + data.name;
    const response = await fetch(form.action, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw Error();
    form.reset();
    state = "ok";
  } catch {
    state = "error";
  } finally {
    submit.disabled = false;
    feedback();
  }
};
