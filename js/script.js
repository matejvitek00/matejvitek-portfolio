/* ===========================================================
   Matěj Vítek — Portfolio — translations & interactivity
   =========================================================== */

const translations = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.featured": "Featured",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.eyebrow": "Brno, Czechia · Open to relocation",
    "hero.title": "Hi, I&rsquo;m<br><span class=\"highlight\">Matěj Vítek.</span>",
    "hero.subhead": "Social &amp; content marketing specialist with a B2B/B2G edge — backed by a business finance degree.",
    "hero.body": "I plan, shoot, edit and write my way through social campaigns, video content and client communication — while wrapping up an engineering degree in Company Finance.",
    "hero.ctaContact": "Get in touch",
    "hero.ctaWork": "See my work",
    "hero.tag1": "5+ yrs in marketing",
    "hero.tag2": "Ing. Company Finance &rsquo;26",

    "about.kicker": "01 — About",
    "about.title": "A marketer who reads balance sheets for fun.",
    "about.body1": "I&rsquo;m a 24-year-old marketer from Brno with five years of hands-on experience across copywriting, social media management and video production — plus a growing specialization in B2B and B2G sales communication.",
    "about.body2": "Over the past year I&rsquo;ve worked with a regional agency that helps municipalities and companies secure state and EU grants — the same subject as my thesis, &ldquo;Subsidy Policy: A Necessity or an Unnecessary Expense?&rdquo;. Outside of client work I shoot UGC content as a freelancer and I&rsquo;m finishing my engineering degree (Ing.) in Company Finance at Newton University.",
    "about.body3": "Off the clock: running, climbing, the gym, sneakers, and planning the next trip around Europe.",
    "about.fact1": "years in marketing &amp; content",
    "about.fact2": "degrees from Newton University",
    "about.fact3": "languages — CZ / EN / ES",

    "exp.kicker": "02 — Experience",
    "exp.title": "Where I&rsquo;ve been putting in the work.",

    "exp.rpa.dates": "Apr 2025 – Jul 2026",
    "exp.rpa.role": "Marketing &amp; Sales Specialist",
    "exp.rpa.b1": "Supported the sales team with email outreach and client communication",
    "exp.rpa.b2": "Managed and grew presence across multiple social platforms",
    "exp.rpa.b3": "Elevated the company&rsquo;s visual communication and brand consistency",
    "exp.rpa.b4": "Shot and edited video content for campaigns and internal use",
    "exp.rpa.b5": "Worked alongside grant &amp; subsidy experts advising municipalities and companies — the spark for my thesis",

    "exp.ugc.dates": "2025 – present · ongoing",
    "exp.ugc.role": "Freelance UGC Content Creator",
    "exp.ugc.org": "Olympia Brno &amp; TCL",
    "exp.ugc.b1": "Produce around two UGC videos a month for the Olympia Brno shopping centre",
    "exp.ugc.b2": "Created UGC content for TCL",
    "exp.ugc.b3": "Continuing this as an ongoing side project alongside full-time work",

    "exp.fistar.dates": "Mar 2024 – Jan 2025",
    "exp.fistar.role": "Content Creator",
    "exp.fistar.b1": "Planned, created and published video content for Instagram and TikTok",
    "exp.fistar.b2": "Translated content for multiple international markets",
    "exp.fistar.b3": "Wrote copy for company websites",

    "exp.explicit.dates": "Sep 2019 – early 2025",
    "exp.explicit.role": "Social Media &amp; Creative",
    "exp.explicit.b1": "Managed the media plan across Instagram, Facebook and TikTok",
    "exp.explicit.b2": "Created social and campaign content",
    "exp.explicit.b3": "Helped plan and run in-person events",

    "exp.sneaker.dates": "Oct 2021 – Nov 2023",
    "exp.sneaker.role": "Content &amp; Copywriting (part-time)",
    "exp.sneaker.b1": "Wrote social posts, blog articles and campaign copy for Google Ads &amp; Sklik",
    "exp.sneaker.b2": "Worked the sales floor alongside content duties",

    "exp.otherTitle": "Also worth a mention",
    "exp.other1": "3rd place, SOČ national student competition — economics &amp; management category, with a project for marketing agency Moleda (Prestige)",
    "exp.other2": "Internship at Mercedes-Benz Financial — August 2019",
    "exp.other3": "Completed a copywriting course at H1",

    "feat.kicker": "03 — Featured",
    "feat.title": "A few things I&rsquo;m proud of.",
    "feat.thesis.tag": "Thesis",
    "feat.thesis.title": "&ldquo;Subsidy Policy: A Necessity or an Unnecessary Expense?&rdquo;",
    "feat.thesis.body": "My engineering thesis, grounded in real client work at RPA — examining whether state and EU subsidy programs create genuine value for municipalities and businesses, or amount to unnecessary public expense.",
    "feat.ugc.tag": "Freelance / UGC",
    "feat.ugc.title": "UGC for Olympia Brno &amp; TCL",
    "feat.ugc.body": "Shooting, editing and publishing short-form UGC video content for a regional shopping centre and a consumer electronics brand — a side project I plan to keep growing.",
    "feat.soc.tag": "Recognition",
    "feat.soc.title": "3rd place, SOČ national competition",
    "feat.soc.body": "Placed third nationally in economics &amp; management for a project developed with marketing agency Moleda (Prestige) — an early sign of where this was all headed.",

    "skills.kicker": "04 — Skills",
    "skills.title": "What I bring to the table.",
    "skills.group1": "Content &amp; Social",
    "skills.s1": "Content planning &amp; calendars (IG, FB, TikTok)",
    "skills.s2": "Social media management",
    "skills.s3": "Copywriting — posts, campaigns, web",
    "skills.s4": "Video shooting &amp; editing",
    "skills.s5": "Email marketing &amp; outreach",
    "skills.group2": "Business",
    "skills.s6": "B2B &amp; B2G sales communication",
    "skills.s7": "Grant &amp; subsidy landscape knowledge",
    "skills.s8": "MS Excel &amp; Word (advanced)",
    "skills.group3": "Languages",
    "skills.s9": "Czech — native",
    "skills.s10": "English — C1",
    "skills.s11": "Spanish — A2",

    "edu.kicker": "05 — Education",
    "edu.title": "Newton University, Brno",
    "edu.d1": "2022 – 2024",
    "edu.t1": "Bachelor&rsquo;s Degree",
    "edu.s1": "Digital Marketing",
    "edu.d2": "2024 – 2026",
    "edu.t2": "Engineering Degree (Ing.)",
    "edu.s2": "Company Finance",

    "contact.kicker": "06 — Contact",
    "contact.title": "Let&rsquo;s talk.",
    "contact.body": "Looking to hire, collaborate, or just say hi? Based in Brno and job-hunting for September — primarily around the Czech Republic, open to the right opportunity further afield too.",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Phone",
    "contact.locationLabel": "Location",
    "contact.locationValue": "Brno, Czechia",
    "contact.references": "References available on request.",

    "footer.built": "Built with a little help from Claude."
  },

  cs: {
    "nav.about": "O mně",
    "nav.experience": "Zkušenosti",
    "nav.featured": "Vybrané práce",
    "nav.skills": "Dovednosti",
    "nav.contact": "Kontakt",

    "hero.eyebrow": "Brno, Česko · Otevřený i zahraničí",
    "hero.title": "Ahoj, jsem<br><span class=\"highlight\">Matěj Vítek.</span>",
    "hero.subhead": "Specialista na sociální a content marketing se zaměřením na B2B/B2G — podpořený titulem z podnikových financí.",
    "hero.body": "Plánuji, natáčím, střihám a píšu napříč sociálními kampaněmi, video obsahem i komunikací s klienty — aktuálně dokončuji inženýrský titul v oboru Finanční řízení podniku.",
    "hero.ctaContact": "Napsat mi",
    "hero.ctaWork": "Moje zkušenosti",
    "hero.tag1": "5+ let v marketingu",
    "hero.tag2": "Ing. Finance podniku &rsquo;26",

    "about.kicker": "01 — O mně",
    "about.title": "Marketér, kterého baví číst rozvahy.",
    "about.body1": "Je mi 24 let, pocházím z Brna a mám pět let praxe v copywritingu, správě sociálních sítí a tvorbě video obsahu — a stále rostoucí specializaci na B2B a B2G komunikaci.",
    "about.body2": "Poslední rok jsem spolupracoval s regionální agenturou, která pomáhá obcím a firmám získávat státní a evropské dotace — což je i téma mé diplomové práce &bdquo;Dotační politika: nutnost, nebo zbytečný výdaj?&ldquo;. Mimo klientskou práci natáčím UGC obsah na volné noze a dokončuji inženýrský titul (Ing.) v oboru Finanční řízení podniku na Newton University.",
    "about.body3": "Mimo práci: běhání, lezení, posilovna, boty a plánování dalšího výletu po Evropě.",
    "about.fact1": "let v marketingu a contentu",
    "about.fact2": "tituly z Newton University",
    "about.fact3": "jazyky — CZ / EN / ES",

    "exp.kicker": "02 — Zkušenosti",
    "exp.title": "Kde jsem dosud makal.",

    "exp.rpa.dates": "Duben 2025 – červenec 2026",
    "exp.rpa.role": "Marketingový a obchodní specialista",
    "exp.rpa.b1": "Podpora obchodního týmu při e-mailové komunikaci s klienty",
    "exp.rpa.b2": "Správa a rozvoj přítomnosti na více sociálních platformách",
    "exp.rpa.b3": "Zlepšení vizuální komunikace a jednotnosti značky",
    "exp.rpa.b4": "Natáčení a střih video obsahu pro kampaně a interní účely",
    "exp.rpa.b5": "Spolupráce s dotačními experty radícími obcím a firmám — inspirace pro mou diplomovou práci",

    "exp.ugc.dates": "2025 – nyní · průběžně",
    "exp.ugc.role": "UGC content tvůrce na volné noze",
    "exp.ugc.org": "Olympia Brno a TCL",
    "exp.ugc.b1": "Natáčím zhruba dvě UGC videa měsíčně pro obchodní centrum Olympia Brno",
    "exp.ugc.b2": "Tvorba UGC obsahu pro značku TCL",
    "exp.ugc.b3": "Plánuji v tomto pokračovat jako v dlouhodobém vedlejším projektu",

    "exp.fistar.dates": "Březen 2024 – leden 2025",
    "exp.fistar.role": "Tvůrce obsahu",
    "exp.fistar.b1": "Plánování, tvorba a publikování video obsahu na Instagramu a TikToku",
    "exp.fistar.b2": "Překlad obsahu pro různé zahraniční trhy",
    "exp.fistar.b3": "Copywriting pro webové stránky",

    "exp.explicit.dates": "Září 2019 – začátek 2025",
    "exp.explicit.role": "Sociální sítě a kreativa",
    "exp.explicit.b1": "Správa média plánu na Instagramu, Facebooku a TikToku",
    "exp.explicit.b2": "Tvorba obsahu pro sociální sítě a kampaně",
    "exp.explicit.b3": "Pomoc s plánováním a organizací eventů",

    "exp.sneaker.dates": "Říjen 2021 – listopad 2023",
    "exp.sneaker.role": "Tvorba obsahu a copywriting (brigáda)",
    "exp.sneaker.b1": "Psaní příspěvků na sociální sítě, blogových článků a kampaní pro Google Ads a Sklik",
    "exp.sneaker.b2": "Práce na prodejně souběžně s tvorbou obsahu",

    "exp.otherTitle": "Za zmínku také stojí",
    "exp.other1": "3. místo v celostátní soutěži SOČ — obor ekonomika a řízení, projekt pro marketingovou agenturu Moleda (Prestige)",
    "exp.other2": "Stáž v Mercedes-Benz Financial — srpen 2019",
    "exp.other3": "Absolvovaný kurz copywritingu v H1",

    "feat.kicker": "03 — Vybrané práce",
    "feat.title": "Na co jsem hrdý.",
    "feat.thesis.tag": "Diplomová práce",
    "feat.thesis.title": "&bdquo;Dotační politika: nutnost, nebo zbytečný výdaj?&ldquo;",
    "feat.thesis.body": "Moje inženýrská diplomová práce, postavená na reálné klientské práci v RPA — zkoumá, zda státní a evropské dotační programy přinášejí obcím a firmám skutečnou hodnotu, nebo jde o zbytečný veřejný výdaj.",
    "feat.ugc.tag": "Volná noha / UGC",
    "feat.ugc.title": "UGC pro Olympia Brno a TCL",
    "feat.ugc.body": "Natáčení, střih a publikování krátkého UGC video obsahu pro regionální obchodní centrum a značku spotřební elektroniky — vedlejší projekt, který chci dál rozvíjet.",
    "feat.soc.tag": "Ocenění",
    "feat.soc.title": "3. místo v celostátní soutěži SOČ",
    "feat.soc.body": "Celostátní 3. místo v oboru ekonomika a řízení za projekt vytvořený s marketingovou agenturou Moleda (Prestige) — první náznak, kam to celé směřuje.",

    "skills.kicker": "04 — Dovednosti",
    "skills.title": "Co umím nabídnout.",
    "skills.group1": "Obsah a sociální sítě",
    "skills.s1": "Plánování obsahu a kalendáře (IG, FB, TikTok)",
    "skills.s2": "Správa sociálních sítí",
    "skills.s3": "Copywriting — příspěvky, kampaně, web",
    "skills.s4": "Natáčení a střih videa",
    "skills.s5": "E-mailový marketing a oslovování klientů",
    "skills.group2": "Business",
    "skills.s6": "B2B a B2G obchodní komunikace",
    "skills.s7": "Znalost dotačního prostředí",
    "skills.s8": "MS Excel a Word (pokročilá úroveň)",
    "skills.group3": "Jazyky",
    "skills.s9": "Čeština — rodilý mluvčí",
    "skills.s10": "Angličtina — C1",
    "skills.s11": "Španělština — A2",

    "edu.kicker": "05 — Vzdělání",
    "edu.title": "Newton University, Brno",
    "edu.d1": "2022 – 2024",
    "edu.t1": "Bakalářský titul",
    "edu.s1": "Digitální marketing",
    "edu.d2": "2024 – 2026",
    "edu.t2": "Inženýrský titul (Ing.)",
    "edu.s2": "Finanční řízení podniku",

    "contact.kicker": "06 — Kontakt",
    "contact.title": "Ozvěte se.",
    "contact.body": "Hledáte nového kolegu, chcete spolupracovat, nebo jen pozdravit? Jsem z Brna a hledám práci od září — primárně v Česku, ale nevylučuji ani zajímavou příležitost v zahraničí.",
    "contact.emailLabel": "E-mail",
    "contact.phoneLabel": "Telefon",
    "contact.locationLabel": "Lokalita",
    "contact.locationValue": "Brno, Česko",
    "contact.references": "Reference na vyžádání.",

    "footer.built": "Vytvořeno s malou pomocí Claude."
  }
};

const STORAGE_KEY = "mv-portfolio-lang";

function detectDefaultLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "cs") return saved;
  const browserLang = (navigator.language || "en").toLowerCase();
  return browserLang.startsWith("cs") || browserLang.startsWith("sk") ? "cs" : "en";
}

function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.documentElement.setAttribute("lang", lang);
  document.body.classList.toggle("lang-en", lang === "en");
  document.body.classList.toggle("lang-cs", lang === "cs");
  localStorage.setItem(STORAGE_KEY, lang);
}

function initLangToggle() {
  const btn = document.getElementById("lang-toggle");
  let current = detectDefaultLang();
  applyLang(current);

  btn.addEventListener("click", () => {
    current = current === "en" ? "cs" : "en";
    applyLang(current);
  });
}

function initMobileMenu() {
  const menu = document.getElementById("nav-menu");
  const toggle = document.getElementById("menu-toggle");

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.classList.toggle("is-active", isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section .section-inner, .feature-card, .timeline-item, .edu-item"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

function initFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initLangToggle();
  initMobileMenu();
  initScrollReveal();
  initFooterYear();
});
