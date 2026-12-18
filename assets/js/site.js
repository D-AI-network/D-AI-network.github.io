
/* =========================================================
   NEWS
========================================================= */

const news = [
  {
    date: "Dec 2026",
    text: "Our paper ERST has been accepted to ICLR 2027."
  },
  {
    date: "Dec 2026",
    text: "Our paper PopField has been accepted to AAAI 2027."
  },
  {
   date: "Nov 2026",
   text: "Our paper SPEC-Net has been accepted to IEEE Transactions on Mobile Computing (TMC)."
  },
  {
    date: "Sep 2026",
    text: "Received the Creative Research Award at the K-DS Academic Conference for research in spatiotemporal forecasting."
  },
  {
    date: "Sep 2026",
    text: "Received the Creativity Award at the K-DS Hackathon 2026."
  },
  {
    date: "Aug 2026",
    text: "Our paper, BPR-Net, was accepted as a full paper at ACM CIKM 2026 and selected for an oral presentation."
  },
  {
    date: "Apr 2026",
    text: "Delivered an oral presentation at JCCI 2026."
  },
  {
    date: "Sep 2025",
    text: "Received the Creativity Award at the K-DS Hackathon 2025."
  },
  {
    date: "Aug 2025",
    text: "Awarded a one-year Master's Student Research Grant from the National Research Foundation of Korea (NRF), covering September 2025 to August 2026."
  },
  {
    date: "Mar 2025",
    text: "Joined the Data Analytics & Information Lab at Chonnam National University as an M.S. student."
  }
];


/* =========================================================
   PUBLICATIONS
========================================================= */

const publications = [
     /* -------------------------------------------------------
     ERST — ICLR 2027
  ------------------------------------------------------- */
  {
    title: "ERST: Learning Interaction from Entity Replacement in Spatiotemporal Forecasting",

    venue: "ICLR 2027 — Accepted",

    year: 2027,
    selected: true,

    authors: "Giseong Hong, Botambu Collins, Jin-Taek Seong",

    tldr: "Learns interactions by measuring collective responses to individual entity replacement.",

    abstract: "ERST introduces a response-based perspective on interaction learning in spatiotemporal forecasting. By replacing an individual entity representation with a learned reference while preserving the remaining entities and aggregation function, ERST captures state-relative interaction responses and incorporates them into forecasting.",

    links: [
      {
        label: "Paper",
        url: "https://openreview.net/forum?id=zYOvvFVRHV"
      },
      {
        label: "PDF",
        url: "https://openreview.net/pdf?id=zYOvvFVRHV"
      },
      {
        label: "Code",
        url: "https://github.com/D-AI-network/ERST"
      }
    ]

  },

  /* -------------------------------------------------------
     PopField — AAAI 2027
  ------------------------------------------------------- */
  {
    title: "PopField: Population-Mediated Interaction for Spatiotemporal Traffic Forecasting",

    venue: "AAAI 2027 — Accepted",

    year: 2027,
    selected: true,

    authors: "Giseong Hong, Botambu Collins, Park Ji Eun, Jin-Taek Seong",

    tldr: "Models spatiotemporal interactions through a shared population state without explicit pairwise relations.",

    abstract: "PopField introduces a population-mediated interaction framework for spatiotemporal traffic forecasting. Instead of explicitly modeling pairwise relations, PopField constructs a shared population state and incorporates it into individual entity updates through input-level and feature-level modulation, enabling effective and efficient interaction learning.",

    links: [
      {
        label: "Paper",
        url: "https://openreview.net/forum?id=EIbBuNnz37"
      },
      {
        label: "PDF",
        url: "https://openreview.net/pdf?id=EIbBuNnz37"
      },
      {
        label: "Code",
        url: "https://github.com/D-AI-network/acpop"
      }
    ]

  },

   
  /* -------------------------------------------------------
     BPR-Net — CIKM 2026
  ------------------------------------------------------- */
  {
    title: "BPR-Net: Bin-Resolved Temporal Responses for Frequency-Aware Prototype Routing in Spatiotemporal Forecasting",

    venue: "CIKM 2026 — Accepted (Oral Presentation)",

    year: 2026,
    selected: true,

    authors: "Giseong Hong, Botambu Collins, Jin-Taek Seong",

    tldr: "Uses frequency-bin temporal responses to route spatial information through learned prototypes.",

    abstract: "BPR-Net models temporal responses at frequency-bin resolution and connects them to spatial units using prototype-based routing. The design links temporal behavior with spatial relation learning for spatiotemporal forecasting.",


   
   links: [
     {
       label: "Paper",
       url: "https://doi.org/10.1145/3799682.3841075"
     },
     {
       label: "PDF",
       url: "26CIKM_BPR-Net.pdf"
     },
     {
       label: "Code",
       url: "https://github.com/D-AI-network/bprnet"
     }
   ]

  },


  /* -------------------------------------------------------
     SPEC-Net — IEEE TMC
  ------------------------------------------------------- */
  {
    title: "SPEC-Net: Mobile Traffic Forecasting via Spectral Frequency Encoding and Prototype Alignment",

    venue: "IEEE Transactions on Mobile Computing — Accepted",

    year: 2026,
    selected: true,

    authors: "Giseong Hong, Jin-Taek Seong",

    tldr: "Combines spectral frequency encoding with prototype alignment for mobile traffic forecasting.",

    abstract: "SPEC-Net investigates spectral representations and prototype alignment to model mobile traffic demand patterns across time and spatial units.",

    links: [
      {
        label: "Paper",
        url: "https://doi.org/10.1109/TMC.2026.3757874"
      },
      {
        label: "Code",
        url: "https://github.com/D-AI-network/spectranet"
      }
    ]
  },


  /* -------------------------------------------------------
     TARA — IEEE T-ITS
  ------------------------------------------------------- */
  {
    title: "TARA: Traffic Anchor-Based Representation Alignment for Operation-Aware Spatiotemporal Traffic Forecasting",

    venue: "IEEE Transactions on Intelligent Transportation Systems — Under Review (Revision 1)",

    year: 2026,
    selected: false,

    authors: "Giseong Hong, Botambu Collins, Jin-Taek Seong",

    tldr: "Learns traffic representations using latent traffic anchors to capture location-specific traffic dynamics.",

    abstract: "TARA investigates traffic anchor-based representation alignment for spatiotemporal traffic forecasting. It uses latent traffic anchors to represent traffic dynamics and supports forecasting across different traffic operating conditions.",

    image: "assets/img/tara.svg",

    links: []
  },


  /* -------------------------------------------------------
     Frequency-to-Topology Routing — IEEE Access
  ------------------------------------------------------- */
  {
    title: "Frequency-to-Topology Routing for Cellular Traffic Demand Forecasting",

    venue: "IEEE Access — Under Review",

    year: 2026,
    selected: false,

    authors: "Giseong Hong, Botambu Collins, Jin-Taek Seong",

    tldr: "Explores frequency-to-topology routing for cellular traffic demand forecasting.",

    abstract: "This work investigates frequency-aware representations and topology routing for cellular traffic demand forecasting.",

    image: "assets/img/ftr.svg",

    links: []
  }

];


/* =========================================================
   RENDER NEWS
========================================================= */

function renderNews() {
  const target = document.getElementById("news-list");

  if (!target) return;

  target.innerHTML = news.map(item => `
    <div class="news-item">
      <div class="news-date">${item.date}</div>
      <p class="news-copy">${item.text}</p>
    </div>
  `).join("");
}


/* =========================================================
   RENDER PUBLICATIONS
========================================================= */

function renderPublications(filter = "selected") {
  const target = document.getElementById("publication-list");

  if (!target) return;

  const items = publications
    .filter(item => filter === "all" || item.selected)
    .sort((a, b) => b.year - a.year);

  target.innerHTML = items.map((item, index) => `

    <article
      class="publication-card"
      ${item.image ? "" : 'style="grid-template-columns: minmax(0, 1fr);"'}
    >

      ${item.image ? `
        <div class="publication-image">
          <img src="${item.image}" alt="${item.title}">
        </div>
      ` : ""}

      <div class="publication-body">

        <div class="publication-meta">
          ${item.venue}
        </div>

        <h3 class="publication-title">
          ${item.title}
        </h3>

        <p class="publication-authors">
          ${item.authors}
        </p>

        <p class="publication-tldr">
          <span class="tldr-label">TL;DR:</span>
          ${item.tldr}
        </p>

        <div class="publication-links">

          ${item.links.map(link => `
            <a
              href="${link.url}"
              target="_blank"
              rel="noopener"
            >
              ${link.label}
            </a>
          `).join("")}

          <button
            class="abstract-toggle"
            data-abstract="abstract-${index}"
          >
            Show Abstract
          </button>

        </div>

        <div
          id="abstract-${index}"
          class="abstract-box"
        >
          ${item.abstract}
        </div>

      </div>

    </article>

  `).join("");

  /* Abstract toggle */
  document.querySelectorAll(".abstract-toggle").forEach(button => {

    button.addEventListener("click", () => {

      const box = document.getElementById(
        button.dataset.abstract
      );

      const isOpen = box.classList.toggle("open");

      button.textContent = isOpen
        ? "Hide Abstract"
        : "Show Abstract";

    });

  });
}


/* =========================================================
   PUBLICATION FILTER
========================================================= */

document.querySelectorAll(".filter-button").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-button")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    renderPublications(button.dataset.filter);

  });

});


/* =========================================================
   FOOTER YEAR
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   INITIAL RENDER
========================================================= */

renderNews();
renderPublications();
