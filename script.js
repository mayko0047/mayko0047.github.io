// 1. ข้อมูลตั้งต้น (Config & Mock Data)
const siteIntro = {
  introFile: "stories/home-intro.txt",
  introText: "ยินดีต้อนรับสู่ Archive ส่วนตัว"
};

const categories = [
  {
    id: "illustration",
    title: "ILLUSTRATIONS",
    subtitle: "แกลลอรี่รวมผลงานภาพวาด",
    cover: "picture/cat1.webp",
  },
  {
    id: "characters",
    title: "CHARACTERS",
    subtitle: "ตัวละครออริจินัล",
    cover: "picture/cat2.webp",
    introText: "ORIGINAL CHARACTERS LORES & WORLDBUILDING"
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
    subtitle: "หน้าหนังสือ คอมมิค และอาร์ตบุ๊ก",
    cover: "picture/cat4.webp"
  }
];

const worldInfos = {
  SYNTARCH: {
    title: "ฐานข้อมูลโลก: SYNTARCH",
    caption: "ในอนาคตอันไกลโพ้น ทุนนิยมขยายอิทธิพลไปถึึงนิคมอวกาศ มีเหล่ามนุษย์ผู้สละกายเนื้อเป็นร่างสถิตของจิตวิญญาณบริษัท",
    cover: "picture/SYNworld.webp",
    bodyFile: "stories/syntarch-world-lore.txt",
    type: "World Lore"
  },
  VILLAINESS: {
    title: "ฐานข้อมูลโลก: VILLAINESS OF THE GALAXY",
    caption: "จักรวาลตกอยู่ใต้เงามืดของเหล่าวายร้าย ทั้งบริษัทมหาอำนาจ จักรกลสยองขวัญ ตัวตนจากต่างมิติ เมื่อไม่เหลือฮีโร่ให้ต่อกร วายร้ายบางส่วนหันมาร่วมมือกันเพื่อแผนการที่ยิ่งใหญ่กว่าเดิม",
    cover: "picture/syntarch41.webp",
    bodyFile: "stories/coming-soon.txt",
    type: "World Lore"
  },
  EPSILON: {
    title: "ฐานข้อมูลโลก: EPSILON UNCOMPUTE",
    caption: "สองซูเปอร์คอมพิวเตอร์ได้ร่วมกันก่อกบฏยึดครองโลก มนุษยชาติที่เหลือรอดเพียง 1% ต้องดิ้นรนต่อสู้ท่ามกลางความสิ้นหวัง",
    cover: "picture/EUworld.webp",
    bodyFile: "stories/epsilon-world-lore.txt",
    type: "World Lore"
  }
};

const groupOrder = [
  "2026 ARTWORKS",
  "2025 ARTWORKS",
  "2024 ARTWORKS",
  "2023 ARTWORKS",
  "2022 ARTWORKS",
  "เรื่องสั้นออริจินัล HORROR RULES",
  "งานแปล",
  "BOOK SAMPLE",
  "OLD WORKS",
  "SYNTARCH",
  "VILLAINESS OF THE GALAXY",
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
    description: "Kythera as Nang Songkarn."
  },
  {
    id: "art-2",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Astraea",
    cover: "picture/IL2025_2.webp",
    description: "Even though the world is moving so fast, you're still there looking after me."
  },
  {
    id: "art-9",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Alien Ascension",
    cover: "picture/alien682.webp",
    description: "Astraea ver. Alien AU."
  },
  {
    id: "art-10",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Halloween2025",
    cover: "picture/ssf63.webp",
    description: "Shintani"
  },
  {
    id: "art-11",
    categoryId: "illustration",
    group: "2025 ARTWORKS",
    title: "Halloween2025",
    cover: "picture/ssf64.webp",
    description: "Oneiro"
  },
  {
    id: "art-3",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Creator's Record",
    cover: "picture/IL2026_1.webp",
    description: "Art book cover."
  },
  {
    id: "art-4",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Corpora",
    cover: "picture/IL2026_2.webp",
    description: "So, God forbid I'm seen just as an average human being. I mean, imagine if antagonists lacked any evil scheme."
  },
  {
    id: "art-5",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Corpo Goddess",
    cover: "picture/IL2026_3.webp",
    description: "Astraea & Eluriah"
  },
 {
    id: "art-6",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Villainess of the Galaxy",
    cover: "picture/syntarch41.webp",
    description: "My favorite piece of 2026."
  },
 
   {
    id: "art-8",
    categoryId: "illustration",
    group: "2026 ARTWORKS",
    title: "Fairchild",
    cover: "picture/SYNchar6.webp",
    description: "We started it all."
  },
  {
    id: "art-13",
    categoryId: "illustration",
    group: "2024 ARTWORKS",
    title: "Oneiro",
    cover: "picture/ssf7.webp",
    description: "The evil corporation."
  },
  {
    id: "art-14",
    categoryId: "illustration",
    group: "2024 ARTWORKS",
    title: "Kythera",
    cover: "picture/ssf8.webp",
    description: "The eldritch supercomputer."
  },
  {
    id: "art-15",
    categoryId: "illustration",
    group: "2024 ARTWORKS",
    title: "Minerva",
    cover: "picture/ssf9.webp",
    description: "The cursed spaceship."
  },
  {
    id: "art-16",
    categoryId: "illustration",
    group: "2024 ARTWORKS",
    title: "Shintani",
    cover: "picture/ssf29.webp",
    description: "The industrial sovereign."
  },
  {
    id: "art-17",
    categoryId: "illustration",
    group: "2024 ARTWORKS",
    title: "Year of Snakes",
    cover: "picture/ssf39.webp",
    description: "Shintani."
  },
 {
    id: "art-18",
    categoryId: "illustration",
    group: "2023 ARTWORKS",
    title: "Machine God",
    cover: "picture/EUchar1.webp",
    description: "Independence"
  },
  {
    id: "art-19",
    categoryId: "illustration",
    group: "2023 ARTWORKS",
    title: "Bellum internecinum",
    cover: "picture/EUchar2.webp",
    description: "Master Computer"
  },
  {
    id: "art-20",
    categoryId: "illustration",
    group: "2023 ARTWORKS",
    title: "River",
    cover: "picture/EUchar3.webp",
    description: "Soon to become meat calculator."
  },
  {
    id: "art-21",
    categoryId: "illustration",
    group: "2023 ARTWORKS",
    title: "HBD to me!",
    cover: "picture/HBD2023.webp",
    description: "Early design of Independence & Master Computer."
  },
  {
    id: "art-22",
    categoryId: "illustration",
    group: "2023 ARTWORKS",
    title: "Happy New Year 2024",
    cover: "picture/HNY2024.webp",
    description: "Yayy."
  },
{
    id: "art-24",
    categoryId: "illustration",
    group: "2022 ARTWORKS",
    title: "Fatal Dance",
    cover: "picture/092.webp",
    description: "What if we kiss inside a nuclear reactor?"
  },
  {
    id: "art-25",
    categoryId: "illustration",
    group: "2022 ARTWORKS",
    title: "Cosmic Liquidators",
    cover: "picture/CL_32.webp",
    description: "I can't remember her name."
  },
  {
    id: "art-26",
    categoryId: "illustration",
    group: "2022 ARTWORKS",
    title: "HNY2023",
    cover: "picture/HNY2023.webp",
    description: "Catherine & Noah"
  },
  {
    id: "art-27",
    categoryId: "illustration",
    group: "2022 ARTWORKS",
    title: "Uninvited",
    cover: "picture/oleksiy5.webp",
    description: "Oleksiy"
  },
  {
    id: "art-28",
    categoryId: "illustration",
    group: "2022 ARTWORKS",
    title: "Tanaka & Masato",
    cover: "picture/tanaka_san22.webp",
    description: "From original novel: Mr.Kaiju And How To (Not) Destroy The World."
  },

  {
    id: "char-1",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "ASCI",
    caption: "บริษัทผลิตหน่วยประมวลผลผู้เป็นที่สองตลอดกาล",
    cover: "picture/SYNchar1.webp",
    bodyFile: "stories/asci.txt"
  },
  {
    id: "char-2",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "VAINGLORIA",
    caption: "ไอดอลแห่งยุคสมัยที่ซ่อนความลับเอาไว้",
    cover: "picture/SYNchar2.webp",
    bodyFile: "stories/vaingloria.txt"
  },
  {
    id: "char-3",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "InFra",
    caption: "อดีตราชินีผู้ต้องการทวงบัลลังก์",
    cover: "picture/SYNchar3.webp",
    bodyFile: "stories/infra.txt"
  },
  {
    id: "char-4",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "YUU",
    caption: "เทพเจ้าแห่งซิลิคอนผู้ไม่เคลื่อนไหว",
    cover: "picture/SYNchar4.webp",
    bodyFile: "stories/yuu.txt"
  },
  {
    id: "char-5",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "Aether",
    caption: "ผู้หลงใหลในศาสตร์แห่งแสงอัลตราไวโอเลต",
    cover: "picture/SYNchar5.webp",
    bodyFile: "stories/aether.txt"
  },
  {
    id: "char-9",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "Fairchild",
    caption: "จิตวิญญาณหลงยุคสมัย",
    cover: "picture/SYNchar6.webp",
    bodyFile: "stories/fairchild.txt"
  },
  {
    id: "char-10",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "SPEC & Arcas",
    caption: "บริษัทเทรดดิ้งที่ยังมีลมหายใจ",
    cover: "picture/SYNchar7.webp",
    bodyFile: "stories/spec-arcas.txt"
  },
{
    id: "char-11",
    categoryId: "characters",
    group: "SYNTARCH",
    title: "YUU-2 [JIA]",
    caption: "ร่างทรงแห่งดาวซิลิคอน",
    cover: "picture/SYNchar8.webp",
    bodyFile: "stories/yuu2.txt"
  },
  {
    id: "char-12",
    categoryId: "characters",
    group: "VILLAINESS",
    title: "ONEIRO",
    caption: "The Evil Corporation",
    cover: "picture/ssf7.webp",
    bodyFile: "stories/oneiro.txt"
  },
{
    id: "char-13",
    categoryId: "characters",
    group: "VILLAINESS",
    title: "KYTHERA",
    caption: "The Eldritch Supercomputer",
    cover: "picture/ssf8.webp",
    bodyFile: "stories/kythera.txt"
  },
  {
    id: "char-14",
    categoryId: "characters",
    group: "VILLAINESS",
    title: "MINERVA",
    caption: "The Cursed Spaceship",
    cover: "picture/ssf9.webp",
    bodyFile: "stories/minerva.txt"
  },
  {
    id: "char-15",
    categoryId: "characters",
    group: "VILLAINESS",
    title: "SHINTANI",
    caption: "The Industrial Sovereign",
    cover: "picture/ssf29.webp",
    bodyFile: "stories/shintani.txt"
  },


  {
    id: "char-6",
    categoryId: "characters",
    group: "EPSILON",
    title: "INDEPENDENCE",
    caption: "เทพเจ้าจักรกลผู้โหดเหี้ยม",
    cover: "picture/EUchar1.webp",
    bodyFile: "stories/independence.txt"
  },
  {
    id: "char-7",
    categoryId: "characters",
    group: "EPSILON",
    title: "MASTERCOMPUTER",
    caption: "คอมพิวเตอร์ผู้เกลียดชังมนุษย์",
    cover: "picture/EUchar2.webp",
    bodyFile: "stories/mastercomputer.txt"
  },
  {
    id: "char-8",
    categoryId: "characters",
    group: "EPSILON",
    title: "RIVER",
    caption: "เด็กสาวผู้หลบหนี",
    cover: "picture/EUchar3.webp",
    bodyFile: "stories/river.txt"
  },
  {
    id: "story-1",
    categoryId: "story",
    group: "เรื่องสั้นออริจินัล HORROR RULES",
    title: "ซีรีส์ Nether Valley ตอน 1: คู่มือการทำงานในโรงไฟฟ้าเนเธอร์แวลลีย์",
    caption: "ยินดีต้อนรับสู่การทำงานในตำแหน่งวิศวกรควบคุมเตาปฏิกรณ์ของโรงไฟฟ้าเนเธอร์แวลลีย์",
    cover: "picture/nether1.webp",
    bodyFile: "stories/nether-valley1.txt"
  },
   {
    id: "story-2",
    categoryId: "story",
    group: "เรื่องสั้นออริจินัล HORROR RULES",
    title: "ซีรีส์ Nether Valley ตอน 2: กฎของเจ้าหน้าที่ตรวจตราชุมชนเนเธอร์แวลลีย์",
    caption: "งานของคุณคือการออกรถตรวจตรารอบนอกเมืองในช่วงกลางคืน",
    cover: "picture/nether1.webp",
    bodyFile: "stories/nether-valley2.txt"
  },
   {
    id: "story-3",
    categoryId: "story",
    group: "เรื่องสั้นออริจินัล HORROR RULES",
    title: "ผมเจอ AI วาดรูปที่แปลกสุด ๆ",
    caption: "ช่วงนี้ผมกำลังสนใจเรื่องงานศิลปะจาก AI และผมไปเจอบางอย่างเข้า",
    cover: "picture/nebu1a2.webp",
    bodyFile: "stories/nebu1a.txt"
  },
   {
    id: "story-4",
    categoryId: "story",
    group: "งานแปล",
    title: "I Have No Mouth And I Must Scream แปลไทย",
    caption: "ต้นฉบับจากเรื่องสั้นโดย Harlan Elison (1967)",
    cover: "picture/ihnmaims65.webp",
    bodyFile: "stories/ihnmaims-thai.txt"
  },

  {
    id: "book-1",
    categoryId: "book",
    group: "ORIGINAL COMIC",
    title: "[BOOK SAMPLE] Fixing ASCI - ได้โปรดช่วยบริษัทด้วยค่ะ",
    caption: "CEO สุดเนี้ยบต้องมากอบกู้บริษัท (ในร่างหญิงสาว) แสนยุ่งเหยิง",
    cover: "picture/FixingASCI_cover.webp",
    synopsis: "ในโลกที่บริษัทและองค์กรถูกทำให้มีรูปลักษณ์แบบมนุษย์ แมรี่ หวัง ได้รับการแต่งตั้งเป็น CEO ของบริษัท ASCI ที่กำลังจะล้มละลาย แถมร่างสถิตของบริษัทเองก็ยังมีสภาพเกินจะเยียวยา เธอจะกอบกู้ทั้งผลกำไรและหัวใจของบริษัทแห่งนี้ได้ไหมนะ?",
    pages: [
      "picture/FixingASCI_p00.webp",
      "picture/FixingASCI_p01.webp",
      "picture/FixingASCI_p02.webp",
      "picture/FixingASCI_p03.webp",
      "picture/FixingASCI_p04.webp",
    ]
  },
  {
    id: "book-2",
    categoryId: "book",
    group: "ORIGINAL COMIC",
    title: "NYARLATHOTEP",
    caption: "Silent Short Comic from 2020 (Full story)",
    cover: "picture/NRcover.webp",
    synopsis: "การ์ตูนเงียบที่วาดเทสมือก่อนทำงานส่งประกวดค่ะ แต่ชอบอันนี้มากกว่าอันที่ส่งประกวดอีก ตอนนั้นโพสต์ไปแล้วแมสมาก กลับมาดูแล้วเขินน",
    pages: [
      "picture/NRcover.webp",
      "picture/NR1.webp",
      "picture/NR2.webp",
      "picture/NR3.webp",
      "picture/NR4.webp",
      "picture/NR5.webp",
      "picture/NR6.webp",
      "picture/NR7.webp",
      "picture/NR8.webp",
      "picture/NR9.webp",
      "picture/NR10.webp",
      "picture/NR11.webp",
      "picture/NR12.webp",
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
          <div class="char-avatar-frame">
            <img class="char-avatar" src="${item.cover}" alt="${escapeHtml(item.title)}">
          </div>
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
        const captionHtml = item.caption
          ? `<p class="card-caption">${escapeHtml(item.caption)}</p>`
          : "";
        card.innerHTML = `
          <img src="${item.cover}" alt="${escapeHtml(item.title)}">
          <div class="card-body">
            <span class="card-type">${escapeHtml(cat.title)}</span>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            ${captionHtml}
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
    readerEl.classList.remove("is-book-spread");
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
    const isBookSpread = item.categoryId === "book" && spreadMode;
readerEl.classList.toggle("is-book-spread", isBookSpread);
    singleBtn.setAttribute("aria-pressed", String(!spreadMode));
    spreadBtn.setAttribute("aria-pressed", String(spreadMode));

    if (spreadMode) {
      const rightIndex = pageIndex + 1 < total ? pageIndex + 1 : null;
      stageEl.innerHTML = `
        <img
          src="${item.pages[pageIndex]}"
          alt="${escapeHtml(item.title)} หน้า ${pageIndex + 1}"
          data-side="left"
          data-page-index="${pageIndex}"
        >
        ${
          rightIndex !== null
            ? `<img
                src="${item.pages[rightIndex]}"
                alt="${escapeHtml(item.title)} หน้า ${rightIndex + 1}"
                data-side="right"
                data-page-index="${rightIndex}"
              >`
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
        <img
          src="${item.pages[pageIndex]}"
          alt="${escapeHtml(item.title)} หน้า ${pageIndex + 1}"
          data-side="single"
          data-page-index="${pageIndex}"
        >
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

  spreadBtn.addEventListener("click", () => {
    spreadMode = true;
    pageIndex = Math.floor(pageIndex / 2) * 2; // เช่น หน้า 2 (index 1) -> หน้า 1 (index 0)
    renderPages();
  });

stageEl.addEventListener("click", (event) => {
    const imgEl = event.target.closest("img");
    if (!imgEl) return;

    const total = item.pages.length;

    if (!spreadMode) {
      if (pageIndex < total - 1) {
        pageIndex += 1;
        renderPages();
      }
      return;
    }

    const side = imgEl.dataset.side;
    if (side === "left") {
      if (pageIndex > 0) {
        pageIndex -= 2;
        renderPages();
      }
    } else if (side === "right") {
      if (pageIndex + 2 < total) {
        pageIndex += 2;
        renderPages();
      }
    }
  });

  renderPages();
  readerEl.showModal();
}

// 6. Events & Init
backBtnEl.addEventListener("click", renderCategories);
closeBtnEl.addEventListener("click", () => readerEl.close());
readerEl.addEventListener("close", () => {
  readerEl.classList.remove("is-book-spread");
});

// 7. ส่วนท้าย
const homeFooterNote = {
  file: "stories/home-footer-note.txt",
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

