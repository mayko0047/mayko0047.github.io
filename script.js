// 1. ข้อมูลตั้งต้น (Config & Mock Data)
const siteIntro = {
  introFile: "stories/home-intro.txt",
  introText: "ยินดีต้อนรับสู่ Archive ส่วนตัว"
};

const categories = [
  {
    id: "illustration",
    title: "ILLUSTRATIONS",
    subtitle: "แกลเลอรีภาพวาดและสเก็ตช์",
    cover: "picture/cat1.webp",
    introText: "ภาพวาด"
  },
  {
    id: "characters",
    title: "CHARACTERS",
    subtitle: "ตัวละคร",
    cover: "picture/cat2.webp",
    introText: "ข้อมูลตัวละคร"
  },
  {
    id: "story",
    title: "STORIES",
    subtitle: "เรื่องสั้น บทความ และบันทึกตัวละคร",
    cover: "picture/cat3.webp"
  },
  {
    id: "book",
    title: "COMICS",
    subtitle: "หน้าหนังสือ คอมมิก และอาร์ตบุ๊ก",
    cover: "picture/cat4.webp"
  }
];

const worldInfos = {
  SYNTARCH: {
    title: "ฐานข้อมูลโลก: SYNTARCH",
    caption: "แคปชั่นโดยสังเขปประมาณหนึ่งบรรทัดของโลกนี้",
    cover: "picture/SYNworld.webp",
    bodyFile: "stories/char-a.txt",
    type: "World Lore"
  },
  EPSILON: {
    title: "ฐานข้อมูลโลก: EPSILON UNCOMPUTE",
    caption: "แคปชั่นโดยสังเขปประมาณหนึ่งบรรทัดของโลกนี้",
    cover: "picture/EUworld.jpg",
    bodyFile: "stories/char-a.txt",
    type: "World Lore"
  }
};

const groupOrder = [
  "2026 ARTWORKS",
  "2025 ARTWORKS",
  "SKETCHES",
  "SYNTARCH",
  "EPSILON",
  "OTHER"
];

const works = [
  {
    id: "art-1",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Songkran Festival 2025",
    cover: "picture/IL2025_1.webp",
    description: "บันทึกแนวคิดแสงสีและโครงสร้างตึกสำหรับฉากเปิดเรื่อง"
  },
  {
    id: "art-2",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Astraea",
    cover: "picture/IL2025_2.webp",
    description: "ลองโทนสีเงาแบบแข็ง"
  },
  {
    id: "art-3",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Creator's Record",
    cover: "picture/IL2026_1.webp",
    description: "ลองโทนสีเงาแบบแข็ง"
  },
  {
    id: "art-4",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Corpora",
    cover: "picture/IL2026_2.webp",
    description: "ลองโทนสีเงาแบบแข็ง"
  },
  {
    id: "art-5",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Corpo Goddess",
    cover: "picture/IL2026_3.webp",
    description: "ลองโทนสีเงาแบบแข็ง"
  },
  {
    id: "char-1",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "ASCI",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar1.webp",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-2",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "VAINGLORIA",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar2.webp",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-3",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "InFra",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar3.webp",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-4",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "YUU",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar4.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-5",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "Aether",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar5.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-9",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "Fairchild",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar6.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-10",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "SPEC & Arcas",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/SYNchar7.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-6",
    categoryId: "characters",
    group: "EPSILON",
    title: "INDEPENDENCE",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/EUchar1.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-7",
    categoryId: "characters",
    group: "EPSILON",
    title: "MASTERCOMPUTER",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/EUchar2.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "char-8",
    categoryId: "characters",
    group: "EPSILON",
    title: "RIVER",
    caption: "caption สั้น ๆ ของตัวละคร",
    cover: "picture/EUchar3.jpg",
    bodyFile: "stories/char-a.txt"
  },
  {
    id: "story-1",
    categoryId: "story",
    group: "เรื่องสั้นซีรีส์ NETHER VALLEY",
    title: "Part1: คู่มือการทำงานในโรงไฟฟ้าเนเธอร์แวลลีย์",
    cover: "picture/nether1.webp",
    bodyFile: "stories/nether-valley1.txt"
  },
  {
    id: "book-1",
    categoryId: "book",
    group: "SYNTARCH",
    title: "ได้โปรดช่วยบริษัทด้วยค่ะ",
    cover: "picture/FixingASCI_cover.webp",
    synopsis: "เรื่องย่อประมาณ 4 บรรทัดของเล่มนี้ เล่าถึงจุดเริ่มต้นของพื้นที่เก็บข้อมูลและตัวละครหลักที่ต้องรับมือกับความทรงจำเก่า สามารถใส่ข้อความยาวพอประมาณให้ตัดบรรทัดได้ตามความกว้างกรอบอ่าน",
    pages: [
      "picture/FixingASCI_p00.webp",
      "picture/FixingASCI_p01.webp",
      "picture/FixingASCI_p02.webp",
      "picture/FixingASCI_p03.webp",
      "picture/FixingASCI_p04.webp",
    ]
  }
];

// 2. อ้างอิง DOM + State
const galleryEl = document.getElementById("gallery");
const toolbarEl = document.getElementById("toolbar");
const backBtnEl = document.getElementById("back-btn");
const categoryLabelEl = document.getElementById("current-category-label");
const pageIntroEl = document.getElementById("page-intro");
const homeBannerEl = document.getElementById("home-banner");
const readerEl = document.getElementById("reader");
const readerContentEl = document.getElementById("reader-content");
const closeBtnEl = document.getElementById("close-btn");
const homeFooterNoteEl = document.getElementById("home-footer-note");
const profilePicEl = document.getElementById("profile-pic");
const snsLinkTopic = document.getElementById("sns-link-topic");
const snsLink = document.getElementById("sns-link");

let activeCategoryId = null;
let introRequestToken = 0;

// 3. ตัวช่วย (Helpers)
function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function textToParagraphs(rawText) {
  return rawText
    .trim()
    .split(/\n\s*\n/)
    .map((para) => `<p class="story-p">${escapeHtml(para).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function sortGroups(groupsMap) {
  return [...groupsMap.entries()].sort(([nameA], [nameB]) => {
    const idxA = groupOrder.indexOf(nameA);
    const idxB = groupOrder.indexOf(nameB);
    const rankA = idxA === -1 ? Number.MAX_SAFE_INTEGER : idxA;
    const rankB = idxB === -1 ? Number.MAX_SAFE_INTEGER : idxB;
    if (rankA !== rankB) return rankA - rankB;
    return nameA.localeCompare(nameB);
  });
}

async function renderIntro(config) {
  const token = ++introRequestToken;

  if (!config || (!config.introFile && !config.introText)) {
    pageIntroEl.innerHTML = "";
    pageIntroEl.hidden = true;
    return;
  }

  pageIntroEl.hidden = false;

  if (config.introFile) {
    pageIntroEl.innerHTML = `<p class="story-p">กำลังโหลดคำนำ...</p>`;
    try {
      const res = await fetch(config.introFile);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawText = await res.text();
      if (token !== introRequestToken) return;
      pageIntroEl.innerHTML = textToParagraphs(rawText);
      return;
    } catch (err) {
      if (token !== introRequestToken) return;
      if (config.introText) {
        pageIntroEl.innerHTML = textToParagraphs(config.introText);
        return;
      }
      pageIntroEl.innerHTML = `<p class="story-p">โหลดคำนำไม่สำเร็จ: ${escapeHtml(err.message)}</p>`;
      return;
    }
  }

  pageIntroEl.innerHTML = textToParagraphs(config.introText);
}

// 4. วาดหน้า (Renderers)
function renderCategories() {
  activeCategoryId = null;
  categoryLabelEl.textContent = "";
  toolbarEl.hidden = true;
  homeBannerEl.hidden = false;
  profilePicEl.hidden = false;
  snsLinkTopic.hidden = false;
  snsLink.hidden = false;
  renderIntro(siteIntro);
  renderHomeFooterNote(homeFooterNote);
  galleryEl.innerHTML = "";
  galleryEl.className = "gallery-grid";

  categories.forEach((cat) => {
    const count = works.filter((w) => w.categoryId === cat.id).length;
    const card = document.createElement("article");
    card.className = "card";
    card.className = "card card--category";
    card.innerHTML = `
      <img src="${cat.cover}" alt="${escapeHtml(cat.title)}">
      <div class="card-body">
        <span class="card-type">${count} ชิ้นงาน</span>
        <h2 class="card-title">${escapeHtml(cat.title)}</h2>
        <p style="color: var(--muted); font-size: 0.9rem; margin-top: 0.35rem;">
          ${escapeHtml(cat.subtitle)}
        </p>
      </div>
    `;
    card.addEventListener("click", () => renderCategoryWorks(cat.id));
    galleryEl.appendChild(card);
  });
}

function renderCategoryWorks(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  if (!cat) return;

  activeCategoryId = categoryId;
  categoryLabelEl.textContent = `หมวด: ${cat.title}`;
  toolbarEl.hidden = false;
  homeBannerEl.hidden = true;
  profilePicEl.hidden = true;
  snsLinkTopic.hidden = true;
  snsLink.hidden = true;
  renderIntro(cat);
  homeFooterNoteEl.hidden = true;
  galleryEl.innerHTML = "";
  galleryEl.className = "";

  const items = works.filter((w) => w.categoryId === categoryId);
  const groups = new Map();
  items.forEach((item) => {
    const groupName = item.group || "OTHER";
    if (!groups.has(groupName)) groups.set(groupName, []);
    groups.get(groupName).push(item);
  });

  const isCharacter = categoryId === "characters";
  const isIllustration = categoryId === "illustration";

  sortGroups(groups).forEach(([groupName, groupItems]) => {
    const section = document.createElement("section");
    section.className = "work-group";

    const heading = document.createElement("h2");
    heading.className = "group-heading";
    heading.textContent = groupName;
    section.appendChild(heading);

    if (isCharacter) {
      const world = worldInfos[groupName];
      if (world) {
        const banner = document.createElement("article");
        banner.className = "world-banner";
        banner.innerHTML = `
          <img class="world-banner__img" src="${world.cover}" alt="${escapeHtml(world.title)}">
          <div class="world-banner__bar">
            <h3 class="world-banner__title">${escapeHtml(world.title)}</h3>
            <p class="world-banner__caption">${escapeHtml(world.caption ?? "")}</p>
          </div>
        `;
        banner.addEventListener("click", () =>
          openReader({ type: "World Lore", ...world })
        );
        section.appendChild(banner);
      }

      const charHeading = document.createElement("h3");
      charHeading.className = "sub-heading";
      charHeading.textContent = "CHARACTERS";
      section.appendChild(charHeading);
    }

    const grid = document.createElement("div");
    grid.className = isCharacter ? "gallery-grid characters-grid" : "gallery-grid";
    
    groupItems.forEach((item) => {
      const card = document.createElement("article");

      if (isCharacter) {
        card.className = "card card--character";
        card.innerHTML = `
          <img class="char-avatar" src="${item.cover}" alt="${escapeHtml(item.title)}">
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="char-caption">${escapeHtml(item.caption ?? "")}</p>
          </div>
        `;
      } else if (isIllustration) {
        grid.className = isIllustration ? "gallery-grid illustration-grid" : "gallery-grid";
        card.className = "card card--illustration";
        card.innerHTML = `
          <img src="${item.cover}" alt="${escapeHtml(item.title)}">
        `;
      } else {
        card.className = "card";
        card.innerHTML = `
          <img src="${item.cover}" alt="${escapeHtml(item.title)}">
          <div class="card-body">
            <span class="card-type">${escapeHtml(cat.title)}</span>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
          </div>
        `;
      }

      card.addEventListener("click", () => openReader(item));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    galleryEl.appendChild(section);
  });
}

// 5. หน้าต่างอ่านรายละเอียด
async function openReader(item) {
  const hasPages = Array.isArray(item.pages) && item.pages.length > 0;

  let bodyHtml = "";
  if (item.bodyFile) {
    try {
      const res = await fetch(item.bodyFile);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawText = await res.text();
      bodyHtml = `<div class="story-body">${textToParagraphs(rawText)}</div>`;
    } catch (err) {
      bodyHtml = `<p class="reader-synopsis">โหลดไฟล์ไม่สำเร็จ: ${escapeHtml(err.message)}</p>`;
    }
  } else {
    let synopsisText = item.synopsis ?? item.description ?? "";
    if (item.synopsisFile) {
      try {
        const res = await fetch(item.synopsisFile);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        synopsisText = await res.text();
      } catch (err) {
        synopsisText = `โหลดเรื่องย่อไม่สำเร็จ: ${err.message}`;
      }
    }
    bodyHtml = synopsisText
      ? `<p class="reader-synopsis">${escapeHtml(synopsisText).replace(/\n/g, "<br>")}</p>`
      : "";
  }

  if (!hasPages) {
    readerContentEl.innerHTML = `
      <div class="reader-stage is-media">
        <img src="${item.cover}" alt="${escapeHtml(item.title)}">
      </div>
      <h2 style="margin: 0.4rem 0 0.75rem;">${escapeHtml(item.title)}</h2>
      ${bodyHtml}
    `;
    readerEl.showModal();
    return;
  }

  let pageIndex = 0;
  let spreadMode = false;

  readerContentEl.innerHTML = `
    <div class="reader-controls">
      <div class="reader-nav">
        <button id="prev-page" type="button">← ก่อนหน้า</button>
        <span id="page-indicator"></span>
        <button id="next-page" type="button">ถัดไป →</button>
      </div>
      <div class="reader-modes">
        <button id="mode-single" type="button" aria-pressed="true">หน้าเดี่ยว</button>
        <button id="mode-spread" type="button" aria-pressed="false">หน้าคู่</button>
      </div>
    </div>
    <div id="reader-stage" class="reader-stage"></div>
    <h2 style="margin: 0.4rem 0 0.65rem;">${escapeHtml(item.title)}</h2>
    ${bodyHtml}
  `;

  const stageEl = document.getElementById("reader-stage");
  const indicatorEl = document.getElementById("page-indicator");
  const prevBtn = document.getElementById("prev-page");
  const nextBtn = document.getElementById("next-page");
  const singleBtn = document.getElementById("mode-single");
  const spreadBtn = document.getElementById("mode-spread");

  const renderPages = () => {
    const total = item.pages.length;
    pageIndex = Math.max(0, Math.min(pageIndex, total - 1));

    stageEl.classList.toggle("is-spread", spreadMode);
    singleBtn.setAttribute("aria-pressed", String(!spreadMode));
    spreadBtn.setAttribute("aria-pressed", String(spreadMode));

    if (spreadMode) {
      const rightIndex = pageIndex + 1 < total ? pageIndex + 1 : null;
      stageEl.innerHTML = `
        <img src="${item.pages[pageIndex]}" alt="${escapeHtml(item.title)} หน้า ${pageIndex + 1}">
        ${
          rightIndex !== null
            ? `<img src="${item.pages[rightIndex]}" alt="${escapeHtml(item.title)} หน้า ${rightIndex + 1}">`
            : ""
        }
      `;
      indicatorEl.textContent =
        rightIndex !== null
          ? `หน้า ${pageIndex + 1}–${rightIndex + 1} / ${total}`
          : `หน้า ${pageIndex + 1} / ${total}`;

      prevBtn.disabled = pageIndex === 0;
      nextBtn.disabled = rightIndex === null || rightIndex >= total - 1;
    } else {
      stageEl.innerHTML = `
        <img src="${item.pages[pageIndex]}" alt="${escapeHtml(item.title)} หน้า ${pageIndex + 1}">
      `;
      indicatorEl.textContent = `หน้า ${pageIndex + 1} / ${total}`;
      prevBtn.disabled = pageIndex === 0;
      nextBtn.disabled = pageIndex >= total - 1;
    }
  };

  prevBtn.addEventListener("click", () => {
    pageIndex -= spreadMode ? 2 : 1;
    renderPages();
  });

  nextBtn.addEventListener("click", () => {
    pageIndex += spreadMode ? 2 : 1;
    renderPages();
  });

  singleBtn.addEventListener("click", () => {
    spreadMode = false;
    renderPages();
  });

  spreadBtn.addEventListener("click", () => {
    spreadMode = true;
    renderPages();
  });

  renderPages();
  readerEl.showModal();
}

// 6. Events & Init
backBtnEl.addEventListener("click", renderCategories);
closeBtnEl.addEventListener("click", () => readerEl.close());

// 7. ส่วนท้าย
const homeFooterNote = {
  file: "stories/home-intro.txt",
  text: ""
};

let footerNoteToken = 0;

async function renderHomeFooterNote(config) {
  const token = ++footerNoteToken;

  if (!config || (!config.file && !config.text)) {
    homeFooterNoteEl.innerHTML = "";
    homeFooterNoteEl.hidden = true;
    return;
  }

  homeFooterNoteEl.hidden = false;

  if (config.file) {
    homeFooterNoteEl.innerHTML = `<p class="story-p">กำลังโหลดข้อความ...</p>`;
    try {
      const res = await fetch(config.file);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawText = await res.text();
      if (token !== footerNoteToken) return;
      homeFooterNoteEl.innerHTML = textToParagraphs(rawText);
      return;
    } catch (err) {
      if (token !== footerNoteToken) return;
      if (config.text) {
        homeFooterNoteEl.innerHTML = textToParagraphs(config.text);
        return;
      }
      homeFooterNoteEl.innerHTML = `<p class="story-p">โหลดไฟล์ไม่สำเร็จ: ${escapeHtml(err.message)}</p>`;
      return;
    }
  }

  homeFooterNoteEl.innerHTML = textToParagraphs(config.text);
}

renderCategories();

// 6. ค้นหาผลงาน
const searchInputEl = document.getElementById("search-input");
const clearSearchBtnEl = document.getElementById("clear-search-btn");
let searchQuery = "";

function getSearchableText(item) {
  return [
    item.title,
    item.caption,
    item.group,
    item.categoryId,
    item.description,
    item.synopsis
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  toolbarEl.hidden = false;
  categoryLabelEl.textContent = `ผลการค้นหา: "${query.trim()}"`;
  homeBannerEl.hidden = true;
  pageIntroEl.hidden = true;
  homeFooterNoteEl.hidden = true;
  profilePicEl.hidden = true;
  snsLinkTopic.hidden = true;
  snsLink.hidden = true;
  galleryEl.className = "gallery-grid";
  galleryEl.innerHTML = "";

  const matches = works.filter((w) => getSearchableText(w).includes(q));

  if (matches.length === 0) {
    galleryEl.innerHTML = `<p class="caption">ไม่พบผลงานที่ตรงกับคีย์เวิร์ดนี้</p>`;
    return;
  }

  matches.forEach((item) => {
    const cat = categories.find((c) => c.id === item.categoryId);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.cover}" alt="${escapeHtml(item.title)}">
      <div class="card-body">
        <span class="card-type">${escapeHtml(cat ? cat.title : item.categoryId)}</span>
        <h3 class="card-title">${escapeHtml(item.title)}</h3>
      </div>
    `;
    card.addEventListener("click", () => openReader(item));
    galleryEl.appendChild(card);
  });
}

searchInputEl.addEventListener("input", () => {
  searchQuery = searchInputEl.value;
  clearSearchBtnEl.hidden = searchQuery.trim() === "";

  if (searchQuery.trim() === "") {
    // กลับไปหน้าเดิมตาม state ปัจจุบัน
    if (activeCategoryId) renderCategoryWorks(activeCategoryId);
    else renderCategories();
    return;
  }

  renderSearchResults(searchQuery);
});

clearSearchBtnEl.addEventListener("click", () => {
  searchInputEl.value = "";
  searchQuery = "";
  clearSearchBtnEl.hidden = true;
  if (activeCategoryId) renderCategoryWorks(activeCategoryId);
  else renderCategories();
});
