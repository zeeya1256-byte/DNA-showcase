"use strict";

// Edit this list to change the chapter text or reorder the guide.
const chapters = [
  {
    group: "WELCOME",
    title: ["Hi, I'm", "Zeeya."],
    accent: 1,
    intro: "Take a small, colorful tour through the molecule that carries life's instructions.",
    note: "One sequence. A whole world of questions.",
    art: "welcome",
    artLabel: "A FIRST LOOK",
    caption: "Let's explore DNA, one idea at a time."
  },
  {
    group: "DNA BASICS",
    title: ["A molecule,", "a message."],
    accent: 1,
    intro: "DNA is a long molecule in cells. Its sequence stores biological information used in making and running an organism.",
    note: "A gene is one stretch of DNA; the genome is an organism's complete DNA set.",
    art: "molecule",
    artLabel: "DOUBLE HELIX",
    caption: "Two strands, joined by pairs of bases."
  },
  {
    group: "DNA BASICS",
    title: ["Four letters.", "Countless recipes."],
    accent: 1,
    intro: "DNA uses four bases: adenine (A), thymine (T), cytosine (C), and guanine (G).",
    note: "A nucleotide is the full building block: a base, a sugar, and a phosphate.",
    art: "bases",
    artLabel: "THE FOUR BASES",
    caption: "The order of these bases is a DNA sequence."
  },
  {
    group: "DNA BASICS",
    title: ["Bases find", "their partners."],
    accent: 1,
    intro: "The two DNA strands are held together by complementary base pairs.",
    note: "A pairs with T. C pairs with G. Choose a pair in the diagram.",
    art: "pairing",
    artLabel: "PAIRING RULES",
    caption: "Matching bases help a cell copy DNA."
  },
  {
    group: "DNA BASICS",
    title: ["One copy", "becomes two."],
    accent: 1,
    intro: "Before a cell divides, it copies its DNA so both new cells can receive genetic material.",
    note: "Each copied DNA molecule contains one original strand and one new strand.",
    art: "replication",
    artLabel: "DNA REPLICATION",
    caption: "Each old strand guides a complementary new one."
  },
  {
    group: "FROM DNA TO PROTEIN",
    title: ["Write an", "RNA message."],
    accent: 1,
    intro: "During transcription, a cell uses one DNA strand as a template to make RNA.",
    note: "RNA uses U (uracil) in place of DNA's T (thymine).",
    art: "transcription",
    artLabel: "TRANSCRIPTION",
    caption: "DNA stays put; an RNA copy carries the message."
  },
  {
    group: "FROM DNA TO PROTEIN",
    title: ["Read three", "letters at a time."],
    accent: 1,
    intro: "A ribosome reads messenger RNA in groups of three bases called codons.",
    note: "A codon can specify an amino acid or a stop signal.",
    art: "translation",
    artLabel: "TRANSLATION",
    caption: "Amino acids link together to make proteins."
  },
  {
    group: "FROM DNA TO PROTEIN",
    title: ["A code with", "many meanings."],
    accent: 1,
    intro: "In the standard genetic code, 61 codons specify amino acids and three signal stop.",
    note: "AUG often serves as a start codon; the code has a few biological variations.",
    art: "code",
    artLabel: "THE GENETIC CODE",
    caption: "Three-letter codons connect RNA to amino acids."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["A clue from", "1869."],
    accent: 1,
    intro: "Friedrich Miescher isolated a phosphorus-rich substance from white blood cells and named it “nuclein.”",
    note: "This was an early step toward identifying DNA—not the discovery of its shape.",
    art: "miescher",
    artLabel: "1869 · NUCLEIN",
    caption: "The history began with a material found in cells."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["What carries", "inheritance?"],
    accent: 1,
    intro: "Experiments gradually showed that DNA can carry genetic information.",
    note: "Griffith's 1928 study found bacterial transformation; Avery, MacLeod, and McCarty identified DNA's role in 1944.",
    art: "evidence",
    artLabel: "1928 → 1944",
    caption: "A scientific case built from evidence over time."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["An X in the", "evidence."],
    accent: 1,
    intro: "Rosalind Franklin and Raymond Gosling produced X-ray diffraction images of DNA, including Photo 51 in 1952.",
    note: "The X-shaped diffraction pattern supported a helical structure; Franklin's experimental work was essential.",
    art: "franklin",
    artLabel: "1952 · X-RAY DIFFRACTION",
    caption: "A stylized pattern—not a reproduction of Photo 51."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["A model takes", "shape in 1953."],
    accent: 1,
    intro: "James Watson and Francis Crick proposed a double-helix model, drawing on experimental findings by other researchers.",
    note: "Franklin, Gosling, and Maurice Wilkins made important contributions to the evidence.",
    art: "model",
    artLabel: "1953 · DOUBLE HELIX",
    caption: "The model explained how complementary strands could be copied."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["A map of the", "human genome."],
    accent: 1,
    intro: "The international Human Genome Project ran from 1990 to 2003 and produced a landmark reference sequence.",
    note: "A reference helps researchers compare genomes; it is not any one person's exact DNA.",
    art: "genome",
    artLabel: "1990 — 2003",
    caption: "Many efforts came together to map a shared reference."
  },
  {
    group: "DNA THROUGH TIME",
    title: ["Genomics,", "editing, and AI."],
    accent: 1,
    intro: "CRISPR-Cas9 became a programmable editing tool in 2012. AI models such as AlphaFold help predict protein structures.",
    note: "Predictions and gene-editing tools have limits; research findings still need careful validation.",
    art: "modern",
    artLabel: "BIOLOGY NOW",
    caption: "A tool can suggest a direction; evidence tests it."
  },
  {
    group: "DNA & HEALTH",
    title: ["A tiny change", "can matter."],
    accent: 1,
    intro: "A DNA variant is a difference in sequence. Many have little known effect; some can change how a gene works.",
    note: "Certain HBB variants alter hemoglobin; two copies can cause sickle-cell disease.",
    art: "variant",
    artLabel: "GENE VARIANTS",
    caption: "The effect depends on the variant, gene, and context."
  },
  {
    group: "DNA & HEALTH",
    title: ["Cancer changes", "cell pathways."],
    accent: 1,
    intro: "Cancer can develop as DNA changes accumulate and disrupt controls on cell growth.",
    note: "Some changes affect oncogenes or tumor-suppressor genes. Cancer usually involves many factors.",
    art: "cancer",
    artLabel: "GROWTH SIGNALS",
    caption: "Signals and cell-cycle safeguards both matter."
  },
  {
    group: "DNA & HEALTH",
    title: ["DNA can guide", "research."],
    accent: 1,
    intro: "Comparing DNA from a tumor and nearby healthy tissue can reveal changes researchers want to study.",
    note: "Sequencing can inform some clinical decisions, but results need expert interpretation.",
    art: "research",
    artLabel: "TUMOR GENOMICS",
    caption: "Sequence · compare · interpret."
  },
  {
    group: "DNA ACROSS SPECIES",
    title: ["Related, not", "identical."],
    accent: 1,
    intro: "Humans and other animals share genes inherited from common ancestors, including genes used for basic cell functions.",
    note: "Species also differ in DNA sequence, chromosome organization, and gene regulation.",
    art: "species",
    artLabel: "SHARED HERITAGE",
    caption: "Shared building blocks; different evolutionary paths."
  },
  {
    group: "DNA ACROSS SPECIES",
    title: ["Compare the", "whole picture."],
    accent: 1,
    intro: "Humans and mice are both mammals, but their genomes and traits are not interchangeable.",
    note: "These rounded genome-size estimates are not a measure of similarity or complexity.",
    art: "comparison",
    artLabel: "HUMAN / MOUSE",
    caption: "A model organism can help study a question, not stand in for every human."
  },
  {
    group: "YOUR NEXT STEPS",
    title: ["Keep asking", "good questions."],
    accent: 1,
    intro: "DNA connects tiny molecular patterns to big questions about life, health, and evolution.",
    note: "Try a short sequence in Python, check the biology, and see what you notice.",
    art: "closing",
    artLabel: "END OF THE TOUR",
    caption: "Thanks for exploring. Select Replay to start again."
  }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const chapterView = document.querySelector("#chapter-view");
const chapterName = document.querySelector("#chapter-name");
const chapterCount = document.querySelector("#chapter-count");
const chapterTitle = document.querySelector("#chapter-title");
const chapterIntro = document.querySelector("#chapter-intro");
const chapterNote = document.querySelector("#chapter-note");
const artLabel = document.querySelector("#art-label");
const artwork = document.querySelector("#artwork");
const artCaption = document.querySelector("#art-caption");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const nextLabel = document.querySelector("#next-label");
const homeLink = document.querySelector("#home-link");

let currentChapter = 0;
let isNavigating = false;

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderTitle(chapter) {
  chapterTitle.replaceChildren();
  chapterTitle.classList.toggle("is-intro", chapter.art === "welcome");

  chapter.title.forEach((line, index) => {
    const row = makeElement("span", index === chapter.accent ? "title-highlight" : "", line);
    chapterTitle.append(row);
  });
}

function renderChapter(index) {
  const chapter = chapters[index];
  const displayedNumber = String(index + 1).padStart(2, "0");
  const totalNumber = String(chapters.length).padStart(2, "0");

  chapterName.textContent = chapter.group;
  chapterCount.innerHTML = `${displayedNumber} <span>/</span> ${totalNumber}`;
  progressLabel.textContent = chapter.group;
  progressFill.style.width = `${(index / (chapters.length - 1)) * 100}%`;
  chapterIntro.textContent = chapter.intro;
  chapterNote.textContent = chapter.note;
  artLabel.textContent = chapter.artLabel;
  artCaption.textContent = chapter.caption;
  previousButton.disabled = index === 0;
  nextLabel.textContent = index === chapters.length - 1 ? "Replay" : "Next";
  renderTitle(chapter);
  artwork.innerHTML = sceneMarkup(chapter.art);

  if (chapter.art === "welcome" && !reducedMotion.matches) {
    window.requestAnimationFrame(() => {
      const bounds = chapterTitle.getBoundingClientRect();
      burstAt(bounds.left + bounds.width * 0.68, bounds.top + bounds.height * 0.72, 58);
    });
  }
}

function navigateTo(index, sourceButton) {
  if (isNavigating) return;
  isNavigating = true;

  const buttonBounds = sourceButton.getBoundingClientRect();
  burstAt(buttonBounds.left + buttonBounds.width / 2, buttonBounds.top + buttonBounds.height / 2, 34);
  chapterView.classList.add("is-leaving");

  const delay = reducedMotion.matches ? 0 : 140;
  window.setTimeout(() => {
    currentChapter = (index + chapters.length) % chapters.length;
    renderChapter(currentChapter);
    chapterView.classList.remove("is-leaving");
    chapterView.classList.add("is-arriving");

    window.setTimeout(() => {
      chapterView.classList.remove("is-arriving");
      isNavigating = false;
      chapterTitle.focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : 430);
  }, delay);
}

nextButton.addEventListener("click", () => {
  navigateTo(currentChapter + 1, nextButton);
});

previousButton.addEventListener("click", () => {
  if (currentChapter > 0) navigateTo(currentChapter - 1, previousButton);
});

homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  if (currentChapter !== 0) navigateTo(0, homeLink);
});

window.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && event.target.matches("button, a")) return;

  if (event.key === "ArrowRight") nextButton.click();
  if (event.key === "ArrowLeft" && currentChapter > 0) previousButton.click();
});

// Each chapter gets its own small illustration; no helix is drawn behind the guide.
function sceneMarkup(scene) {
  const scenes = {
    welcome: `
      <div class="intro-art" aria-label="A celebratory abstract orbit around the letter Z" role="img">
        <span class="intro-orbit intro-orbit-one"></span>
        <span class="intro-orbit intro-orbit-two"></span>
        <span class="intro-disc">Z</span>
        <span class="intro-tag intro-tag-top">CURIOUS BY NATURE</span>
        <span class="intro-tag intro-tag-side">BIO / 01</span>
        <span class="intro-star" aria-hidden="true">✳</span>
      </div>`,
    molecule: `
      <div class="molecule-visual" id="molecule-art">
        <svg viewBox="0 0 420 340" role="img" aria-label="A DNA double helix with two strands and base-pair rungs">
          <g class="helix-rungs">
            <line x1="143" y1="35" x2="277" y2="35"></line>
            <line x1="104" y1="78" x2="316" y2="78"></line>
            <line x1="94" y1="121" x2="326" y2="121"></line>
            <line x1="115" y1="164" x2="305" y2="164"></line>
            <line x1="157" y1="207" x2="263" y2="207"></line>
            <line x1="115" y1="250" x2="305" y2="250"></line>
            <line x1="94" y1="293" x2="326" y2="293"></line>
          </g>
          <path class="helix-strand helix-strand-a" d="M143 35 C326 78 326 121 210 164 S94 250 277 293"></path>
          <path class="helix-strand helix-strand-b" d="M277 35 C94 78 94 121 210 164 S326 250 143 293"></path>
        </svg>
        <button class="art-action" type="button" data-action="toggle-helix" aria-pressed="false">Pause twist</button>
      </div>`,
    bases: `
      <div class="base-set" aria-label="The four DNA bases">
        <button class="base-chip base-a" type="button" data-base-choice="A" aria-pressed="false"><b>A</b><small>Adenine</small></button>
        <button class="base-chip base-t" type="button" data-base-choice="T" aria-pressed="false"><b>T</b><small>Thymine</small></button>
        <button class="base-chip base-c" type="button" data-base-choice="C" aria-pressed="false"><b>C</b><small>Cytosine</small></button>
        <button class="base-chip base-g" type="button" data-base-choice="G" aria-pressed="false"><b>G</b><small>Guanine</small></button>
      </div>`,
    pairing: `
      <div class="pairing-visual">
        <div class="pair-row"><span class="pair-base pair-base-a">A</span><span class="pair-connector"></span><span class="pair-base pair-base-t">T</span></div>
        <div class="pair-row"><span class="pair-base pair-base-c">C</span><span class="pair-connector"></span><span class="pair-base pair-base-g">G</span></div>
        <p class="pairing-caption" id="pairing-caption" aria-live="polite">A–T and C–G are complementary pairs.</p>
        <div class="pair-controls">
          <button type="button" data-pair-choice="at">Show A–T</button>
          <button type="button" data-pair-choice="cg">Show C–G</button>
        </div>
      </div>`,
    replication: `
      <div class="replication-visual" role="img" aria-label="One DNA molecule is copied into two molecules, each with an original and a new strand">
        <div class="copy-molecule"><strong>DNA</strong><span>old + old</span></div>
        <span class="replication-arrow" aria-hidden="true">→</span>
        <div class="copy-molecule"><strong>DNA × 2</strong><span><i class="strand-key">old</i> + new</span></div>
      </div>`,
    transcription: `
      <div class="flow-visual" role="img" aria-label="DNA sequence ATGC is transcribed into RNA sequence UACG">
        <div class="flow-row flow-dna"><span class="flow-label">DNA TEMPLATE</span><div class="flow-sequence"><span>A</span><span>T</span><span>G</span><span>C</span></div></div>
        <div class="flow-arrow" aria-hidden="true">↓</div>
        <div class="flow-row flow-rna"><span class="flow-label">RNA COPY</span><div class="flow-sequence"><span>U</span><span>A</span><span>C</span><span>G</span></div></div>
      </div>`,
    translation: `
      <div class="codon-visual" role="img" aria-label="Three messenger RNA codons correspond to amino acids in a growing chain">
        <div class="codon-row">
          <div class="codon"><b>AUG</b><span>start / Met</span></div>
          <div class="codon"><b>GCU</b><span>Ala</span></div>
          <div class="codon"><b>UAA</b><span>stop</span></div>
        </div>
        <div class="amino-chain" aria-hidden="true"><i>Met</i><i>Ala</i><span>…</span></div>
      </div>`,
    code: `
      <div class="code-card" role="img" aria-label="The standard genetic code has 64 possible codons; 61 specify amino acids and three signal stop">
        <div class="code-card-head"><span>STANDARD CODE</span><span>3 BASES / CODON</span></div>
        <div class="codon-dots" aria-hidden="true">${"<i></i>".repeat(32)}</div>
        <p class="code-card-foot"><strong>64</strong> possible codons · <strong>61</strong> amino-acid codons · <strong>3</strong> stop</p>
      </div>`,
    miescher: `
      <div class="timeline-visual">
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">1869</span><span class="timeline-copy"><strong>Friedrich Miescher</strong>isolates “nuclein” from cells.</span></div>
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">LATER</span><span class="timeline-copy"><strong>DNA identified</strong>The substance becomes known as DNA.</span></div>
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">A QUESTION</span><span class="timeline-copy"><strong>What does it do?</strong>Researchers investigate heredity.</span></div>
      </div>`,
    evidence: `
      <div class="timeline-visual">
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">1928</span><span class="timeline-copy"><strong>Griffith</strong>Observes transformation in bacteria.</span></div>
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">1944</span><span class="timeline-copy"><strong>Avery, MacLeod, McCarty</strong>Identify DNA's role in transformation.</span></div>
        <div class="timeline-event"><span class="timeline-dot"></span><span class="timeline-year">1952</span><span class="timeline-copy"><strong>Hershey & Chase</strong>Add evidence that DNA carries genetic information.</span></div>
      </div>`,
    franklin: `
      <div class="xray-visual" role="img" aria-label="Stylized X-shaped diffraction pattern associated with DNA X-ray studies">
        <span class="xray-x" aria-hidden="true">×</span>
        <span class="xray-label">1952 / PHOTO 51 CONTEXT</span>
      </div>`,
    model: `
      <div class="model-visual" role="img" aria-label="Two complementary strands forming a double helix">
        <div class="model-strand"><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i></div>
        <div class="model-strand"><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i><i class="model-bead"></i></div>
        <p class="model-name">A DOUBLE-HELIX MODEL / 1953</p>
      </div>`,
    genome: `
      <div class="code-card" role="img" aria-label="Color-coded sequence fragments assembling into a reference map">
        <div class="code-card-head"><span>HUMAN GENOME PROJECT</span><span>1990—2003</span></div>
        <div class="genome-visual" aria-hidden="true">
          <div class="genome-row">${"<i></i>".repeat(11)}</div>
          <div class="genome-row">${"<i></i>".repeat(10)}</div>
          <div class="genome-row">${"<i></i>".repeat(11)}</div>
          <div class="genome-row">${"<i></i>".repeat(9)}</div>
        </div>
      </div>`,
    modern: `
      <div class="modern-visual">
        <div class="modern-tool"><strong>CRISPR · 2012</strong><div class="crispr-target" aria-hidden="true"></div><p>A tool for targeting selected DNA sites.</p></div>
        <div class="modern-tool"><strong>ALPHAFOLD · 2021—24</strong><div class="ai-nodes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p>AI models predict protein structures for researchers to test.</p></div>
      </div>`,
    variant: `
      <div class="variant-visual" role="img" aria-label="A short DNA sequence with one highlighted base change">
        <div class="variant-line"><span class="variant-label">REFERENCE</span><div class="variant-sequence"><i>A</i><i>T</i><i>G</i><i>C</i><i>C</i><i>A</i></div></div>
        <span class="variant-arrow" aria-hidden="true">↓ one variant</span>
        <div class="variant-line"><span class="variant-label">VARIANT</span><div class="variant-sequence"><i>A</i><i>T</i><i class="changed-base">A</i><i>C</i><i>C</i><i>A</i></div></div>
      </div>`,
    cancer: `
      <div class="pathway-visual">
        <div class="pathway-state"><h3>GROWTH CONTROL</h3><div class="pathway-line"><i class="pathway-node">GO</i><i class="pathway-link"></i><i class="pathway-node brake">STOP</i></div><p>Signals and safeguards stay in balance.</p></div>
        <div class="pathway-state"><h3>PATHWAY SHIFT</h3><div class="pathway-line"><i class="pathway-node mutated">GO</i><i class="pathway-link"></i><i class="pathway-node mutated">!</i></div><p>Some DNA changes disrupt normal controls.</p></div>
      </div>`,
    research: `
      <div class="sequence-compare">
        <div class="sequence-track"><span class="sequence-track-label">HEALTHY</span><div class="sequence-track-bar">${"<i></i>".repeat(12)}</div></div>
        <div class="sequence-track sequence-track-tumor"><span class="sequence-track-label">TUMOR</span><div class="sequence-track-bar">${"<i></i>".repeat(12)}</div></div>
        <div class="research-steps"><span class="research-step"><b>1</b>Sequence</span><span class="research-step"><b>2</b>Compare</span><span class="research-step"><b>3</b>Interpret</span></div>
      </div>`,
    species: `
      <div class="species-visual">
        <div class="species-card"><h3>Human</h3><p>Homo sapiens</p><div class="species-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="species-trait">Shared mammal ancestry<br>Distinct adaptations</div></div>
        <div class="species-card"><h3>Mouse</h3><p>Mus musculus</p><div class="species-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="species-trait">Shared cell machinery<br>Distinct adaptations</div></div>
      </div>`,
    comparison: `
      <div class="comparison-visual">
        <div class="comparison-title"><span>APPROX. HAPLOID GENOME SIZE</span><span>NOT TO SCALE</span></div>
        <div class="comparison-row"><span>Human</span><div class="comparison-bar"><i style="width: 100%"></i></div><strong>~3.2 Gb</strong></div>
        <div class="comparison-row"><span>Mouse</span><div class="comparison-bar"><i style="width: 84%"></i></div><strong>~2.7 Gb</strong></div>
        <p class="comparison-caveat">Rounded reference estimates. Genome size does not tell us how similar or “advanced” a species is.</p>
      </div>`,
    closing: `
      <div class="closing-visual">
        <div class="closing-sequence" aria-label="The four DNA bases A, T, C, and G"><span>A</span><span>T</span><span>C</span><span>G</span></div>
        <div class="closing-path"><span>SEQUENCE</span><b>→</b><span>QUESTION</span><b>→</b><span>DISCOVERY</span></div>
        <p class="closing-code">sequence_length("ATGC") → 4 bases</p>
      </div>`
  };

  return scenes[scene] || scenes.welcome;
}

artwork.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action?.dataset.action === "toggle-helix") {
    const molecule = document.querySelector("#molecule-art");
    const paused = molecule.classList.toggle("is-paused");
    action.setAttribute("aria-pressed", String(paused));
    action.textContent = paused ? "Resume twist" : "Pause twist";
    return;
  }

  const pairChoice = event.target.closest("[data-pair-choice]");
  if (pairChoice) {
    const caption = document.querySelector("#pairing-caption");
    caption.textContent = pairChoice.dataset.pairChoice === "at"
      ? "Adenine pairs with thymine: A–T."
      : "Cytosine pairs with guanine: C–G.";
  }

  const baseChoice = event.target.closest("[data-base-choice]");
  if (baseChoice) {
    artwork.querySelectorAll("[data-base-choice]").forEach((base) => {
      const selected = base === baseChoice;
      base.classList.toggle("is-selected", selected);
      base.setAttribute("aria-pressed", String(selected));
    });
  }
});

// Lightweight canvas particles create the intro celebration and navigation sparks.
const sparkCanvas = document.querySelector("#spark-layer");
const sparkContext = sparkCanvas.getContext("2d");
const particles = [];
const sparkColors = ["#d8ff68", "#ff755d", "#7ce4ea", "#c7c0ff", "#ffffff"];
let sparkFrame = 0;

function resizeSparkCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  sparkCanvas.width = Math.round(window.innerWidth * pixelRatio);
  sparkCanvas.height = Math.round(window.innerHeight * pixelRatio);
  sparkContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function burstAt(x, y, count = 38) {
  if (reducedMotion.matches) return;

  for (let index = 0; index < count; index += 1) {
    const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.24;
    const speed = 1.7 + Math.random() * 4.1;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 2 + Math.random() * 3,
      life: 1,
      decay: 0.014 + Math.random() * 0.014,
      color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
      diamond: index % 4 === 0
    });
  }

  if (!sparkFrame) sparkFrame = window.requestAnimationFrame(drawParticles);
}

function drawParticles() {
  sparkContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let index = particles.length - 1; index >= 0; index -= 1) {
    const particle = particles[index];
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.045;
    particle.vx *= 0.985;
    particle.life -= particle.decay;

    if (particle.life <= 0) {
      particles.splice(index, 1);
      continue;
    }

    sparkContext.globalAlpha = particle.life;
    sparkContext.fillStyle = particle.color;
    sparkContext.beginPath();
    if (particle.diamond) {
      sparkContext.moveTo(particle.x, particle.y - particle.size);
      sparkContext.lineTo(particle.x + particle.size, particle.y);
      sparkContext.lineTo(particle.x, particle.y + particle.size);
      sparkContext.lineTo(particle.x - particle.size, particle.y);
      sparkContext.closePath();
    } else {
      sparkContext.arc(particle.x, particle.y, particle.size / 2, 0, Math.PI * 2);
    }
    sparkContext.fill();
  }

  sparkContext.globalAlpha = 1;
  sparkFrame = particles.length ? window.requestAnimationFrame(drawParticles) : 0;
}

resizeSparkCanvas();
window.addEventListener("resize", resizeSparkCanvas);
renderChapter(currentChapter);
