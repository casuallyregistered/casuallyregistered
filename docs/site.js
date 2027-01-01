/* Casual User · shared interactions: search palette, blog notes, scroll progress & reveal */

const WORKSHOP_NOTES = [
  {
    slug: "casuallystored-envelope-encryption",
    title: "Building a local-first password vault with envelope encryption",
    category: "Security",
    date: "Jan 2027",
    readTime: "4 min read",
    thumb: "assets/note-security-thumb.png",
    cover: "assets/note-security-thumb.png",
    excerpt: "How CasuallyStored encrypts every entry with scrypt + AES-256-GCM, offline RFC 6238 2FA, and private HIBP k-Anonymity checks.",
    links: {
      heading: "CasuallyStored · Local Encrypted Vault",
      sub: "Self-hosted on 127.0.0.1:8775 with zero cloud sync.",
      site: "https://casuallyregistered.github.io/casuallystored/",
      repo: "https://github.com/casuallyregistered/casuallystored",
    },
    body: `
      <p>Cloud password managers are convenient, but for everyday local work I wanted a calm vault that runs strictly on <code>127.0.0.1:8775</code> with zero external accounts, zero telemetry, and nothing written to disk in plaintext.</p>
      <h4>Why envelope encryption?</h4>
      <p>CasuallyStored separates your master passphrase from the key that encrypts your entries. At vault initialization, it generates a random 256-bit Data Encryption Key (DEK) and wraps it with a salted <code>scrypt</code> Key Encryption Key (<code>N=32768, r=8, p=1</code>).</p>
      <pre><code>Master Passphrase → scrypt KEK → wraps 256-bit DEK
DEK → AES-256-GCM (unique 96-bit nonce + item AAD) → SQLite WAL</code></pre>
      <p>Each login, API token, card, note, and TOTP secret is encrypted individually with its own nonce and item-bound Associated Authenticated Data (AAD), so swapping ciphertext rows between entries fails authentication immediately. Rotating your master passphrase only re-wraps the DEK.</p>
      <h4>Core modules inside the vault studio</h4>
      <ul>
        <li><code>crypto.py</code> — scrypt KDF, AES-256-GCM envelope encryption, key zeroing on lock.</li>
        <li><code>totp.py</code> — offline RFC 6238 2FA code generator and <code>otpauth://</code> URI parser.</li>
        <li><code>generator.py</code> — CSPRNG passwords, passphrases, PINs, tokens, and entropy scoring.</li>
        <li><code>audit.py</code> &amp; <code>breach.py</code> — in-memory hygiene audit plus on-demand Have I Been Pwned k-Anonymity scans.</li>
        <li><code>guard_wall.py</code> — inactivity auto-lock timer, exponential unlock backoff, and CSRF token guard.</li>
        <li><code>vault.py</code> — SQLite WAL repository, Chrome/Bitwarden CSV importer, and standalone encrypted <code>.cstore</code> backups.</li>
      </ul>
      <h4>Private breach checks without exposing passwords</h4>
      <p>When you click <strong>Check Leaked Passwords</strong>, only the first 5 characters of each password's SHA-1 hash leave your machine. The full hash suffix comparison happens locally in memory, and the latest breach report stays strictly in unlocked server memory — cleared automatically the moment your vault locks.</p>
      <h4>Running it locally</h4>
      <pre><code>pip install -r requirements.txt
python main.py</code></pre>
      <p>On Windows, double-click <code>run-casuallystored.bat</code> and open <code>http://127.0.0.1:8775</code>.</p>
    `,
  },
  {
    slug: "shared-sqlite-wal",
    title: "Sharing one SQLite database between a Discord bot and a local dashboard",
    category: "Discord",
    date: "Jan 2027",
    readTime: "4 min read",
    thumb: "assets/note-discord-thumb.png",
    cover: "assets/note-discord-thumb.png",
    excerpt: "How Benchmate keeps slash commands and browser settings in sync using SQLite WAL mode and one service layer.",
    links: {
      heading: "Benchmate · Casual Workshop Bot",
      sub: "Discord bot + localhost studio dashboard at 127.0.0.1:8765.",
      site: "https://casuallyregistered.github.io/benchmate/",
      repo: "https://github.com/casuallyregistered/benchmate",
    },
    body: `
      <p>When a Discord bot has both slash commands and a browser dashboard, the fastest way to create subtle bugs is letting each interface write its own JSON config file. Changes made in the browser drift out of sync with commands run in Discord.</p>
      <h4>One service layer, one SQLite file</h4>
      <p>Benchmate puts every setting, moderation case, embed template, voice level record, and staged media draft in a single SQLite file running in <code>WAL</code> (Write-Ahead Logging) mode behind a shared Python repository.</p>
      <pre><code>PRAGMA journal_mode=WAL;
PRAGMA foreign_keys=ON;</code></pre>
      <p>Both the <code>discord.py</code> slash commands and the local <code>aiohttp</code> server call the exact same service methods, so toggling AutoMod or editing a welcome embed in the browser updates the bot immediately.</p>
      <h4>What runs inside the dashboard</h4>
      <ul>
        <li><strong>Guided Setup Wizard</strong> — one-click Recommended or Light presets for Casual Workshop servers.</li>
        <li><strong>Security &amp; AutoMod</strong> — Anti-Nuke, whitelists, button verification, warnings, and case history.</li>
        <li><strong>Embed &amp; Welcome Studio</strong> — live preview with template variables and dual clean/text banners.</li>
        <li><strong>Media Desk</strong> — stage up to 10 files per drop with clean previews and consistent formatting.</li>
        <li><strong>SQLite Backups</strong> — safe snapshots of channels, roles, and server settings using SQLite's online backup API.</li>
      </ul>
      <h4>Why localhost works well for small servers</h4>
      <p>Binding the dashboard strictly to <code>127.0.0.1:8765</code> with per-session CSRF headers means zero exposed ports, zero OAuth plumbing, zero monthly hosting fees, and instant local backups inside your own folder.</p>
    `,
  },
  {
    slug: "localhost-tools-over-cloud",
    title: "Why localhost dashboards beat cloud panels for small communities",
    category: "Web",
    date: "Jan 2027",
    readTime: "3 min read",
    thumb: "assets/security-banner.png",
    cover: "assets/security-banner.png",
    excerpt: "Skip OAuth headaches and third-party tracking when you are the only person administering a workshop server.",
    links: {
      heading: "Casual Workshop Projects",
      sub: "Both Benchmate and CasuallyStored run locally on 127.0.0.1.",
      site: "projects.html",
      repo: "https://github.com/casuallyregistered",
    },
    body: `
      <p>Most Discord bot dashboards and password tools assume you are operating SaaS at massive scale — OAuth redirects, cookie banners, paid tiers, remote databases, and opaque cloud logs you cannot inspect.</p>
      <h4>Keep the loop tight</h4>
      <p>For a personal vault or a focused workshop server, a localhost studio starts in under two seconds, stores every backup directly in your own folder, and never ships your passwords, member IDs, or audit logs to someone else's server.</p>
      <h4>Follow every request end to end</h4>
      <p>You can open browser DevTools, watch a <code>POST</code> call leave the page with its per-session CSRF header (<code>X-Benchmate-CSRF</code> or <code>X-CasuallyStored-CSRF</code>), and trace the exact line of Python that writes to SQLite.</p>
      <ul>
        <li>Strict <code>127.0.0.1</code> loopback binding prevents accidental LAN exposure.</li>
        <li><code>Cache-Control: no-store</code> ensures sensitive responses are never cached to disk by the browser.</li>
        <li>Zero external analytics scripts or runtime database dependencies.</li>
      </ul>
    `,
  },
  {
    slug: "mascot-banner-pipeline",
    title: "Building a cohesive 3:1 Discord embed banner kit with Pillow",
    category: "Media",
    date: "Jan 2027",
    readTime: "3 min read",
    thumb: "assets/embeds-banner.png",
    cover: "assets/embeds-banner.png",
    excerpt: "Keeping custom Discord embed banners crisp at 883×298 and 512×512 with flood-fill cutouts and 2× supersampling.",
    body: `
      <p>Discord crops and compresses embed images aggressively if aspect ratios vary wildly from card to card. Standardizing every banner to a clean <code>3:1</code> ratio keeps mobile and desktop previews balanced and predictable.</p>
      <h4>2× supersampling for clean curves</h4>
      <p>When drawing rounded arches, pill badges, and strokes programmatically with Pillow, rendering at <code>2×</code> resolution and downsampling with <code>Image.Resampling.LANCZOS</code> removes jagged edges completely.</p>
      <pre><code>canvas = Image.new("RGBA", (1280 * 2, 640 * 2), bg)
# draw vector shapes, real variable fonts, and composite transparent mascot
final = canvas.convert("RGB").resize((1280, 640), Image.Resampling.LANCZOS)</code></pre>
      <h4>No-text thumbnails vs. hero banners</h4>
      <p>Small cards look far calmer without shrunk-down titles inside the image. Keeping a clean <strong>no-text</strong> variant for small thumbnails and reserving full typography for large article headers and GitHub social previews makes the whole site read cleaner at every screen size.</p>
    `,
  },
  {
    slug: "safe-windows-launchers",
    title: "Prompting for secrets safely in a Windows PowerShell launcher",
    category: "Terminal",
    date: "Dec 2026",
    readTime: "2 min read",
    thumb: "assets/welcome-wave-banner.png",
    cover: "assets/welcome-wave-banner.png",
    excerpt: "Pass a Discord bot token into a child process in memory so it never lands in .env or Git history.",
    body: `
      <p>The easiest mistake when publishing a small bot or utility on GitHub is leaving a real token inside <code>.env</code>, a scratch folder, or a shell script.</p>
      <h4>Masked input, memory only</h4>
      <p>Instead of writing the token to disk, prompt once with <code>Read-Host -AsSecureString</code>, assign it to the process environment for the current run only, and double-check <code>.gitignore</code> before every first push.</p>
      <pre><code>$sec = Read-Host "Discord bot token" -AsSecureString
# Convert in memory for this session only — never written to disk</code></pre>
    <ul>
        <li>Always ignore <code>.env</code>, <code>data/</code>, <code>backups/</code>, <code>*.db*</code>, and <code>*.cstore</code> in <code>.gitignore</code>.</li>
        <li>Inspect <code>git status --short</code> before every initial commit.</li>
        <li>Keep local experiments and test artifacts out of public repos unless meant for contributors.</li>
      </ul>
    `,
  },
  {
    slug: "install-and-setup-guide",
    title: "Installing and running CasuallyStored & Benchmate locally",
    category: "Terminal",
    date: "Jan 2027",
    readTime: "4 min read",
    thumb: "assets/note-install-thumb.png",
    cover: "assets/note-install-thumb.png",
    excerpt: "Step-by-step setup guide for cloning, installing Python dependencies, launching each localhost studio, and taking safe backups.",
    links: {
      heading: "Workshop Setup Hub",
      sub: "Interactive copy-paste install commands, FAQs, and brand guide.",
      site: "workshop.html#install",
      repo: "https://github.com/casuallyregistered",
    },
    body: `
      <p>Both <strong>CasuallyStored</strong> and <strong>Benchmate</strong> share the same lightweight Python setup — no Docker, no external database server, and no cloud account required.</p>
      <h4>Prerequisites</h4>
      <ul>
        <li>Python <strong>3.11+</strong> installed and available on your <code>PATH</code>.</li>
        <li>Git (or download the ZIP directly from GitHub).</li>
      </ul>
      <h4>1. Setting up CasuallyStored (127.0.0.1:8775)</h4>
      <pre><code>git clone https://github.com/casuallyregistered/casuallystored.git
cd casuallystored
pip install -r requirements.txt
python main.py</code></pre>
      <p>On Windows you can also double-click <code>run-casuallystored.bat</code>. When the page opens, choose a master passphrase (at least 8 characters) to initialize your encrypted SQLite vault.</p>
      <h4>2. Setting up Benchmate (127.0.0.1:8765)</h4>
      <pre><code>git clone https://github.com/casuallyregistered/benchmate.git
cd benchmate
pip install -r requirements.txt
python main.py</code></pre>
      <p>Make sure <strong>Server Members Intent</strong> is enabled in the Discord Developer Portal so welcome greetings and button verification work properly. Enter your bot token at the masked prompt — it stays in memory only.</p>
      <h4>3. Keeping your data safe</h4>
      <p>Your local database lives inside <code>data/</code> and encrypted snapshots live inside <code>backups/</code>. Always keep those folders (plus <code>.env</code> and <code>*.cstore</code>) in <code>.gitignore</code> so they never leave your computer.</p>
    `,
  },
  {
    slug: "upcoming-roadmap",
    title: "What is coming next in Casual Workshop",
    category: "Web",
    date: "Jan 2027",
    readTime: "2 min read",
    thumb: "assets/note-roadmap-thumb.png",
    cover: "assets/note-roadmap-thumb.png",
    excerpt: "A quick look at the browser extension, standalone Windows desktop build, and upcoming local-first tools.",
    links: {
      heading: "Workshop Roadmap",
      sub: "See everything in progress inside the Workshop tab.",
      site: "workshop.html#upcoming",
      repo: "https://github.com/casuallyregistered/casuallystored",
    },
    body: `
      <p>Both current projects are usable locally today, and a few calm companion builds are already in progress behind the scenes.</p>
      <h4>CasuallyStored Browser Extension</h4>
      <p>A Manifest V3 companion for Chrome, Edge, and Brave that talks directly to your unlocked local vault at <code>127.0.0.1:8775</code> — autofill, inline TOTP quick-copy, and WebAuthn passkeys with zero cloud relay. Kept out of public GitHub Pages until launch.</p>
      <h4>CasuallyStored Windows Desktop App</h4>
      <p>A standalone packaged desktop build so everyday Windows users can launch the vault, lock from the system tray, and restore <code>.cstore</code> backups without opening a terminal or installing Python manually.</p>
      <h4>Benchmate &amp; future experiments</h4>
      <p>More embed layout presets, cleaner backup inspection, and small Pillow / CLI media helpers built under the same local-first philosophy.</p>
    `,
  },
];

const SEARCH_INDEX = [
  { title: "Home · Casual User", desc: "Overview, topics, Casual Workshop, and toolkit.", kind: "Page", url: "index.html" },
  { title: "Projects", desc: "Benchmate Discord bot and workshop experiments.", kind: "Page", url: "projects.html" },
  { title: "Notes & Blog", desc: "Short notes on Discord, web internals, media, and terminal tools.", kind: "Page", url: "blog.html" },
  { title: "Privacy Policy", desc: "Local-first privacy policy for Microsoft Store, browser extensions & Casual Workshop apps.", kind: "Legal", url: "privacy.html" },
  { title: "FAQ & Support", desc: "Answers on encryption, backups, setup, HIBP checks, and troubleshooting.", kind: "Support", url: "faq.html" },
  { title: "Workshop Hub", desc: "Setup & install guides, upcoming roadmap, mascots, brand colors, and FAQ.", kind: "Page", url: "workshop.html" },
  { title: "Setup & Install Guide", desc: "Copy-paste commands to run CasuallyStored and Benchmate locally.", kind: "Guide", url: "workshop.html#install" },
  { title: "Upcoming Roadmap", desc: "Browser extension, Windows desktop build, and planned tools.", kind: "Roadmap", url: "workshop.html#upcoming" },
  { title: "CasuallyStored (Live Showcase)", desc: "Local-first encrypted password vault and Guard Wall studio for Casual Workshop.", kind: "Project", url: "https://casuallyregistered.github.io/casuallystored/" },
  { title: "CasuallyStored (GitHub Source)", desc: "Python + AES-256-GCM + scrypt + SQLite WAL repository.", kind: "Repo", url: "https://github.com/casuallyregistered/casuallystored" },
  { title: "Benchmate (Live Showcase)", desc: "Discord bot and localhost studio dashboard for Casual Workshop.", kind: "Project", url: "https://casuallyregistered.github.io/benchmate/" },
  { title: "Benchmate (GitHub Source)", desc: "Python + discord.py + aiohttp + SQLite repository.", kind: "Repo", url: "https://github.com/casuallyregistered/benchmate" },
  ...WORKSHOP_NOTES.map((n) => ({
    title: n.title,
    desc: n.excerpt,
    kind: `Note · ${n.category}`,
    url: `blog.html#${n.slug}`,
  })),
];

(function initSite() {
  document.documentElement.classList.add("js-ready");

  // 1. Scroll progress bar + subtle header shadow + floating Back-to-Top pill
  const progressBar = document.querySelector(".scroll-progress");
  const siteBar = document.querySelector(".site-bar");
  const backTop = document.getElementById("back-top");
  const onScroll = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (siteBar) siteBar.classList.toggle("is-scrolled", window.scrollY > 18);
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 360);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // 2. Smooth scroll-reveal via IntersectionObserver
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 3. Global Quick-Search Modal (Ctrl+K or /)
  const searchDialog = document.getElementById("search-dialog");
  const searchInput = document.getElementById("global-search-input");
  const searchList = document.getElementById("global-search-results");

  function renderSearch(query = "") {
    if (!searchList) return;
    const q = query.trim().toLowerCase();
    const hits = SEARCH_INDEX.filter((item) =>
      !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.kind.toLowerCase().includes(q),
    );
    if (!hits.length) {
      searchList.innerHTML = `<li style="padding:.85rem;color:var(--muted);font-size:.86rem;">No matching notes, projects, or pages.</li>`;
      return;
    }
    searchList.innerHTML = hits.map((item) => {
      const ext = item.url.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : "";
      return `<li><a href="${item.url}"${ext}><div><strong>${item.title}</strong><small>${item.desc}</small></div><span class="search-kind">${item.kind}</span></a></li>`;
    }).join("");
    searchList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (searchDialog?.open) searchDialog.close();
      });
    });
  }

  function openSearch() {
    if (!searchDialog) return;
    renderSearch("");
    searchDialog.showModal();
    if (searchInput) { searchInput.value = ""; searchInput.focus(); }
  }

  document.querySelectorAll("[data-open-search]").forEach((btn) => { btn.onclick = openSearch; });
  if (searchInput) searchInput.oninput = (e) => renderSearch(e.target.value);
  if (searchDialog) {
    searchDialog.addEventListener("click", (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target?.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (!typing && e.key === "/") {
      e.preventDefault();
      openSearch();
    }
  });

  // 4. Home Page: Populate Top 3 Recent Notes (using clean no-text thumbnails!)
  const homeNotes = document.getElementById("home-recent-notes");
  if (homeNotes) {
    homeNotes.innerHTML = WORKSHOP_NOTES.slice(0, 3).map((n) => `
      <a class="note-card" href="blog.html#${n.slug}">
        <img class="note-card-thumb" src="${n.thumb || n.cover}" alt="" loading="lazy" />
        <div class="note-meta"><span class="note-cat">${n.category}</span><span>${n.date} · ${n.readTime}</span></div>
        <h3>${n.title}</h3>
        <p>${n.excerpt}</p>
        <span class="note-read">Read note →</span>
      </a>
    `).join("");
  }

  // 5. Projects Page: Filter Pills + Search
  const projGrid = document.getElementById("projects-list");
  if (projGrid) {
    let activeCat = "all";
    const projSearch = document.getElementById("projects-search");
    const filterProjects = () => {
      const q = (projSearch?.value || "").trim().toLowerCase();
      let shown = 0;
      projGrid.querySelectorAll("[data-proj-cat]").forEach((card) => {
        const matchCat = activeCat === "all" || card.dataset.projCat === activeCat;
        const matchText = !q || card.textContent.toLowerCase().includes(q);
        const vis = matchCat && matchText;
        card.hidden = !vis;
        if (vis) shown++;
      });
      const empty = document.getElementById("projects-empty");
      if (empty) empty.hidden = shown > 0;
    };
    document.querySelectorAll("[data-proj-filter]").forEach((btn) => {
      btn.onclick = () => {
        activeCat = btn.dataset.projFilter;
        document.querySelectorAll("[data-proj-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        filterProjects();
      };
    });
    if (projSearch) projSearch.oninput = filterProjects;
  }

  // 6. Blog / Notes Page: Render Grid, Filter, Search & Full-Page Article Reader
  const blogGrid = document.getElementById("blog-notes-grid");
  const listView = document.getElementById("blog-list-view");
  const articleView = document.getElementById("note-article-view");
  if (blogGrid && listView && articleView) {
    let activeBlogCat = "all";
    const blogSearch = document.getElementById("blog-search");
    const backBtn = document.getElementById("btn-back-to-notes");
    const baseTitle = document.title;

    function showListView(push = true) {
      articleView.hidden = true;
      listView.hidden = false;
      document.title = baseTitle;
      if (push && location.hash) history.pushState(null, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openNote(slug, push = true) {
      const idx = WORKSHOP_NOTES.findIndex((n) => n.slug === slug);
      if (idx === -1) return;
      const note = WORKSHOP_NOTES[idx];
      document.getElementById("article-meta").textContent = `${note.category} · ${note.date} · ${note.readTime}`;
      document.getElementById("article-title").textContent = note.title;
      document.getElementById("article-excerpt").textContent = note.excerpt;
      const cover = document.getElementById("article-cover");
      if (cover) { cover.src = note.cover || note.thumb; cover.alt = note.title; }
      document.getElementById("article-content").innerHTML = note.body;
      document.querySelectorAll("#article-content pre").forEach((pre) => {
        const code = pre.querySelector("code");
        if (!code || pre.querySelector(".pre-copy-btn")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pre-copy-btn";
        btn.textContent = "Copy";
        btn.onclick = async () => {
          try {
            await navigator.clipboard.writeText(code.textContent.trim());
            btn.textContent = "Copied";
            setTimeout(() => { btn.textContent = "Copy"; }, 1500);
          } catch {
            btn.textContent = "Select";
          }
        };
        pre.appendChild(btn);
      });

      const linksCard = document.getElementById("article-links-card");
      if (linksCard) {
        if (note.links) {
          linksCard.hidden = false;
          const siteExt = note.links.site.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : "";
          linksCard.innerHTML = `
            <div>
              <strong>${note.links.heading}</strong>
              <small>${note.links.sub}</small>
            </div>
            <div class="article-links-actions">
              <a class="pill-btn primary" href="${note.links.site}"${siteExt}>Open site ↗</a>
              <a class="pill-btn" href="${note.links.repo}" target="_blank" rel="noopener noreferrer">GitHub repo</a>
            </div>
          `;
        } else {
          linksCard.hidden = true;
        }
      }

      const nav = document.getElementById("article-nav");
      if (nav) {
        const prev = WORKSHOP_NOTES[idx - 1];
        const next = WORKSHOP_NOTES[idx + 1];
        nav.innerHTML = `
          ${prev ? `<a class="article-nav-card" href="#${prev.slug}"><span>← Previous note</span><strong>${prev.title}</strong></a>` : `<div></div>`}
          ${next ? `<a class="article-nav-card is-next" href="#${next.slug}"><span>Next note →</span><strong>${next.title}</strong></a>` : `<div></div>`}
        `;
      }

      listView.hidden = true;
      articleView.hidden = false;
      document.title = `${note.title} · Casual User`;
      if (push && location.hash !== `#${note.slug}`) {
        history.pushState(null, "", `#${note.slug}`);
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function renderBlog() {
      const q = (blogSearch?.value || "").trim().toLowerCase();
      const filtered = WORKSHOP_NOTES.filter((n) => {
        const matchCat = activeBlogCat === "all" || n.category.toLowerCase() === activeBlogCat;
        const matchText = !q || n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q) || n.category.toLowerCase().includes(q);
        return matchCat && matchText;
      });
      if (!filtered.length) {
        blogGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--muted);">No notes match your search yet.</p>`;
        return;
      }
      blogGrid.innerHTML = filtered.map((n) => `
        <a class="note-card" href="#${n.slug}" data-open-note="${n.slug}">
          <img class="note-card-thumb" src="${n.thumb || n.cover}" alt="" loading="lazy" />
          <div class="note-meta"><span class="note-cat">${n.category}</span><span>${n.date} · ${n.readTime}</span></div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
          <span class="note-read">Read note →</span>
        </a>
      `).join("");
      blogGrid.querySelectorAll("[data-open-note]").forEach((a) => {
        a.onclick = (e) => {
          e.preventDefault();
          openNote(a.dataset.openNote, true);
        };
      });
    }

    document.querySelectorAll("[data-blog-filter]").forEach((btn) => {
      btn.onclick = () => {
        activeBlogCat = btn.dataset.blogFilter;
        document.querySelectorAll("[data-blog-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderBlog();
      };
    });
    if (blogSearch) blogSearch.oninput = renderBlog;
    if (backBtn) backBtn.onclick = () => showListView(true);

    const copyNoteBtn = document.getElementById("btn-copy-note-link");
    if (copyNoteBtn) {
      copyNoteBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          copyNoteBtn.textContent = "Copied link";
          setTimeout(() => { copyNoteBtn.textContent = "Copy link"; }, 1600);
        } catch {
          copyNoteBtn.textContent = "Copy URL bar";
        }
      };
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !articleView.hidden && !document.getElementById("search-dialog")?.open) {
        showListView(true);
      }
    });

    renderBlog();
    const handleBlogHash = () => {
      const hash = location.hash.replace(/^#/, "");
      if (!hash) {
        showListView(false);
        return;
      }
      if (WORKSHOP_NOTES.some((n) => n.slug === hash)) {
        openNote(hash, false);
      } else if (["security", "terminal", "web", "media", "discord"].includes(hash.toLowerCase())) {
        showListView(false);
        document.querySelector(`[data-blog-filter="${hash.toLowerCase()}"]`)?.click();
      }
    };
    handleBlogHash();
    window.addEventListener("hashchange", handleBlogHash);
  }

  // 7. Workshop Hub Page: Interactive Tabs + Copy Buttons
  const wsTabs = document.querySelectorAll("[data-ws-tab]");
  if (wsTabs.length) {
    const wsPanels = document.querySelectorAll("[data-ws-panel]");
    const setWsTab = (key, push = false) => {
      const valid = Array.from(wsTabs).some((t) => t.dataset.wsTab === key);
      const target = valid ? key : "install";
      wsTabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.wsTab === target)));
      wsPanels.forEach((p) => { p.hidden = p.dataset.wsPanel !== target; });
      if (push) history.replaceState(null, "", `#${target}`);
    };
    wsTabs.forEach((t) => {
      t.onclick = () => setWsTab(t.dataset.wsTab, true);
    });
    const hashTab = location.hash.replace(/^#/, "").toLowerCase();
    if (hashTab) setWsTab(hashTab, false);
    window.addEventListener("hashchange", () => setWsTab(location.hash.replace(/^#/, "").toLowerCase(), false));

    document.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
      btn.onclick = async () => {
        const el = document.getElementById(btn.dataset.copyCmd);
        if (!el) return;
        try {
          await navigator.clipboard.writeText(el.textContent.trim());
          btn.textContent = "Copied";
          setTimeout(() => { btn.textContent = "Copy"; }, 1600);
        } catch {
          btn.textContent = "Select";
        }
      };
    });
  }
})();
