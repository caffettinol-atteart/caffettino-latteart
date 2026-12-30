const translations = {
  de: {
    navCourses:"Kurse",navAbout:"Über mich",navContact:"Kontakt",navCta:"Kurs anfragen",
    heroEyebrow:"PRIVATE LATTE-ART-KURSE · HEIDELBERG",heroTitle:"Die Kunst der Latte Art.<br><em>Bei dir zu Hause.</em>",
    heroCopy:"Entdecke, wie aus Espresso und perfekt texturierter Milch kleine Kunstwerke werden – direkt an deiner eigenen Maschine.",
    heroButton:"Kurse entdecken",heroLink:"Caffettino kennenlernen",heroNote:"1-on-1 Coaching · Individuell · Persönlich",
    introEyebrow:"MEHR ALS NUR EIN HERZ IN DEINEM KAFFEE",introTitle:"Guter Kaffee. Gute Technik.<br><em>Dein eigener Stil.</em>",
    introCopy:"Im persönlichen Training lernst du Schritt für Schritt, Milch richtig zu texturieren, sicher zu gießen und deine Lieblingsmotive selbst zu gestalten. Wir arbeiten mit deiner Maschine und deinem Setup.",
    coursesEyebrow:"FIND YOUR FLOW",coursesTitle:"Dein Kurs. <em>Dein Tempo.</em>",coursesSub:"Zwei private Trainings – individuell auf deine Erfahrung und deine Ziele abgestimmt.",
    beginnerLevel:"FÜR EINSTEIGER",beginnerTitle:"Beginner Course",beginnerCopy:"Die Grundlagen für deinen Start: Milch texturieren, den richtigen Gießwinkel finden und deine ersten Latte-Art-Motive sicher umsetzen.",
    beginnerItem1:"Espresso- und Setup-Check",beginnerItem2:"Milchtextur und Gießtechnik",beginnerItem3:"Erste Motive: Herz und einfache Formen",
    advancedLevel:"FÜR FORTGESCHRITTENE",advancedTitle:"Advanced Course",advancedCopy:"Verfeinere deine Kontrolle und entwickle komplexere Muster mit präziser Milchtextur, Timing und Gießbewegung.",
    advancedItem1:"Feinschliff bei Milch und Crema",advancedItem2:"Tulpe, Rosetta und Kombinationen",advancedItem3:"Persönliches Feedback und Übungsplan",
    priceOnRequest:"Preis auf Anfrage",askCourse:"Kurs anfragen ↗",featureEyebrow:"DEIN SETUP. DEIN LERNERFOLG.",
    featureTitle:"Lerne dort, wo<br><em>dein Kaffee entsteht.</em>",featureCopy:"Das Coaching findet bei dir zu Hause an deiner eigenen Espressomaschine statt. So lernst du mit genau dem Equipment, das du auch im Alltag verwendest – inklusive Setup-Check.",
    featureLink:"Dein Training anfragen",motifsEyebrow:"FROM FIRST POUR TO FLOW",motifsTitle:"Herz. Tulpe. Rosetta.<br><em>Und vieles mehr.</em>",
    motifHeart:"Herz / Heart",motifTulip:"Tulpe / Tulip",motifRosetta:"Rosetta",aboutEyebrow:"THE PERSON BEHIND THE POUR",
    aboutTitle:"Persönlich lernen.<br><em>Mit Leidenschaft für Kaffee.</em>",aboutCopy:"Caffettino steht für individuelles 1-on-1 Latte-Art-Coaching in Heidelberg. Im Mittelpunkt stehst du, deine Maschine und das, was du lernen möchtest. Gemeinsam schauen wir uns dein Setup an und arbeiten an Technik, Gefühl und sauberen Motiven.",
    contactEyebrow:"LET'S POUR SOMETHING BEAUTIFUL",contactTitle:"Bereit für deine<br><em>Latte-Art-Reise?</em>",contactCopy:"Schreib mir, ob du mit Latte Art startest oder deine Technik weiterentwickeln möchtest. Wir finden gemeinsam den passenden Kurs.",
    contactButton:"Kurs per E-Mail anfragen",footerRights:"Mit Liebe zum Kaffee.",footerContact:"Kontakt",backTop:"Nach oben ↑"
  },
  en: {
    navCourses:"Courses",navAbout:"About",navContact:"Contact",navCta:"Enquire now",
    heroEyebrow:"PRIVATE LATTE ART CLASSES · HEIDELBERG",heroTitle:"The art of latte art.<br><em>At your home.</em>",
    heroCopy:"Discover how espresso and beautifully textured milk become little works of art — using your very own espresso machine.",
    heroButton:"Explore courses",heroLink:"Get to know Caffettino",heroNote:"1-on-1 coaching · Tailored · Personal",
    introEyebrow:"MORE THAN JUST A HEART IN YOUR COFFEE",introTitle:"Great coffee. Great technique.<br><em>Your own style.</em>",
    introCopy:"In a personal training session, you will learn step by step how to texture milk, pour with confidence and create your favourite patterns. We work with your machine and your setup.",
    coursesEyebrow:"FIND YOUR FLOW",coursesTitle:"Your course. <em>Your pace.</em>",coursesSub:"Two private training options, tailored to your experience and goals.",
    beginnerLevel:"FOR BEGINNERS",beginnerTitle:"Beginner Course",beginnerCopy:"Build your foundations: learn milk texturing, find the right pouring angle and create your first latte art patterns with confidence.",
    beginnerItem1:"Espresso and setup check",beginnerItem2:"Milk texture and pouring technique",beginnerItem3:"First patterns: hearts and simple shapes",
    advancedLevel:"FOR MORE EXPERIENCED POURERS",advancedTitle:"Advanced Course",advancedCopy:"Refine your control and create more intricate patterns through precise milk texture, timing and pouring movement.",
    advancedItem1:"Fine-tuning milk and crema",advancedItem2:"Tulips, rosettas and combinations",advancedItem3:"Personal feedback and practice plan",
    priceOnRequest:"Price on request",askCourse:"Enquire about this course ↗",featureEyebrow:"YOUR SETUP. YOUR PROGRESS.",
    featureTitle:"Learn where<br><em>your coffee happens.</em>",featureCopy:"Your coaching takes place at home, using your own espresso machine. You learn with the exact equipment you use every day — including a setup check.",
    featureLink:"Enquire about your session",motifsEyebrow:"FROM FIRST POUR TO FLOW",motifsTitle:"Heart. Tulip. Rosetta.<br><em>And so much more.</em>",
    motifHeart:"Heart",motifTulip:"Tulip",motifRosetta:"Rosetta",aboutEyebrow:"THE PERSON BEHIND THE POUR",
    aboutTitle:"Learn personally.<br><em>Driven by a love of coffee.</em>",aboutCopy:"Caffettino offers personal 1-on-1 latte art coaching in Heidelberg. The focus is on you, your machine and what you want to achieve. Together, we check your setup and work on technique, feel and clean patterns.",
    contactEyebrow:"LET'S POUR SOMETHING BEAUTIFUL",contactTitle:"Ready to begin your<br><em>latte art journey?</em>",contactCopy:"Tell me whether you are just starting out or want to take your technique further. We will find the right course for you.",
    contactButton:"Enquire by email",footerRights:"Made with a love of coffee.",footerContact:"Contact",backTop:"Back to top ↑"
  }
};
let currentLang = "de";
const langToggle = document.getElementById("langToggle");
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langToggle.textContent = lang === "de" ? "EN" : "DE";
  langToggle.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Zu Deutsch wechseln");
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "de" ? "en" : "de"));
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
