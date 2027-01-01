/* Casual User · shared interactions: search palette, blog notes, scroll progress & reveal */

const WORKSHOP_NOTES = [
  {
    slug: "casuallystored-envelope-encryption",
    title: "Building a local-first password vault with envelope encryption",
    category: "Security",
    date: "Jan 2027",
    readTime: "4 min read",
    banner: "assets/casuallystored-project-banner.png",
    excerpt: "How CasuallyStored encrypts every entry with scrypt + AES-256-GCM, offline RFC 6238 2FA, and private HIBP k-Anonymity checks.",
    body: `
      <p>Cloud password managers are convenient, but for day-to-day local work I wanted a calm vault that runs right on <code>127.0.0.1:8775</code> with zero external accounts or telemetry.</p>
      <h4>Envelope encryption in SQLite WAL</h4>
      <p>CasuallyStored generates a random 256-bit Data Encryption Key (DEK) and wraps it using a salted <code>scrypt</code> Key Encryption Key (<code>N=32768, r=8, p=1</code>). Rotating your master passphrase only re-wraps the DEK — every vault item stays encrypted individually with a unique 96-bit nonce and item-bound AAD.</p>
      <pre><code>Master Passphrase → scrypt KEK → wraps 256-bit DEK
DEK → AES-256-GCM (unique nonce + item AAD) → SQLite WAL</code></pre>
      <h4>Private leak checks &amp; in-memory Guard Wall</h4>
      <p>Weak, reused, stale, and HTTP checks run purely in memory. On-demand Have I Been Pwned checks use k-Anonymity — only the first 5 SHA-1 prefix characters ever leave the machine. When the vault locks, key material and cached breach alerts are cleared from memory immediately.</p>
      <p>Check out the <a href="https://casuallyregistered.github.io/casuallystored/" target="_blank" rel="noopener noreferrer">live showcase</a> or browse the <a href="https://github.com/casuallyregistered/casuallystored" target="_blank" rel="noopener noreferrer">source on GitHub</a>.</p>
    `,
  },
  {
    slug: "shared-sqlite-wal",
    title: "Sharing one SQLite database between a Discord bot and a local dashboard",
    category: "Discord",
    date: "Jan 2027",
    readTime: "3 min read",
    banner: "assets/benchmate-project-banner.png",
    excerpt: "How Benchmate keeps slash commands and browser settings in sync using SQLite WAL mode and one service layer.",
    body: `
      <p>When a Discord bot has both slash commands and a browser dashboard, the fastest way to create subtle bugs is letting each interface write its own config format.</p>
      <h4>One service layer, one SQLite file</h4>
      <p>Benchmate puts every setting, moderation case, embed template, and staged media draft in a single SQLite file running in <code>WAL</code> (Write-Ahead Logging) mode behind a thread-safe repository. Both the Discord slash commands and the local <code>aiohttp</code> server call the exact same Python service methods.</p>
      <pre><code>PRAGMA journal_mode=WAL;
PRAGMA foreign_keys=ON;</code></pre>
      <h4>Why local-first works for small servers</h4>
      <p>Binding the dashboard strictly to <code>127.0.0.1:8765</code> with a per-session CSRF token means zero exposed ports, zero monthly hosting bills, and instant online backups via SQLite’s built-in backup API.</p>
    `,
  },
  {
    slug: "localhost-tools-over-cloud",
    title: "Why localhost dashboards beat cloud panels for small communities",
    category: "Web",
    date: "Jan 2027",
    readTime: "2 min read",
    banner: "assets/security-banner.png",
    excerpt: "Skip OAuth headaches and third-party tracking when you are the only person administering a workshop server.",
    body: `
      <p>Most Discord bot dashboards assume you are managing ten thousand servers at once — OAuth redirects, cookie banners, paid tiers, and remote databases you cannot inspect.</p>
      <h4>Keep the loop tight</h4>
      <p>For a focused community, a localhost studio running alongside the bot starts in under two seconds, stores every backup directly in your own folder, and never ships your member IDs or logs to someone else’s server.</p>
      <h4>Follow the request end to end</h4>
      <p>You can open browser DevTools, watch a <code>POST /api/security</code> call leave the page with its <code>X-Benchmate-CSRF</code> header, and trace the exact line of Python that writes to SQLite and updates Discord.</p>
    `,
  },
  {
    slug: "mascot-banner-pipeline",
    title: "Building a cohesive 3:1 Discord embed banner kit with Pillow",
    category: "Media",
    date: "Jan 2027",
    readTime: "3 min read",
    banner: "assets/embeds-banner.png",
    excerpt: "Keeping custom Discord embed banners crisp at 883×298 and 512×512 with flood-fill cutouts and 2× supersampling.",
    body: `
      <p>Discord crops and compresses embed images aggressively if aspect ratios vary wildly from card to card. Standardizing every banner to a clean <code>3:1</code> ratio keeps mobile and desktop previews balanced.</p>
      <h4>2× supersampling for clean curves</h4>
      <p>When drawing rounded arches, pill badges, and strokes programmatically with Pillow, rendering at <code>2×</code> resolution and downsampling with <code>Image.Resampling.LANCZOS</code> removes jagged edges completely.</p>
      <pre><code>canvas = Image.new("RGBA", (2172 * 2, 724 * 2), bg)
# draw vector shapes and composite transparent mascot
final = canvas.convert("RGB").resize((2172, 724), Image.Resampling.LANCZOS)</code></pre>
      <p>Keeping both a clean no-text variant and a bold-text variant lets every embed match the tone of its channel.</p>
    `,
  },
  {
    slug: "safe-windows-launchers",
    title: "Prompting for secrets safely in a Windows PowerShell launcher",
    category: "Terminal",
    date: "Dec 2026",
    readTime: "2 min read",
    banner: "assets/welcome-wave-banner.png",
    excerpt: "Pass a Discord bot token into a child process in memory so it never lands in .env or Git history.",
    body: `
      <p>The easiest mistake when publishing a small bot on GitHub is leaving a real token inside <code>.env</code> or a shell script.</p>
      <h4>Masked input, memory only</h4>
      <p>Instead of writing the token to disk, prompt once with <code>Read-Host -AsSecureString</code>, assign it to the process environment for the current session only, and double-check <code>.gitignore</code> before every first push.</p>
      <pre><code>$sec = Read-Host "Discord bot token" -AsSecureString
# Convert in memory for this run only — never saved to disk</code></pre>
    `,
  },
];

const SEARCH_INDEX = [
  { title: "Home · Casual User", desc: "Overview, topics, Casual Workshop, and toolkit.", kind: "Page", url: "index.html" },
  { title: "Projects", desc: "Benchmate Discord bot and workshop experiments.", kind: "Page", url: "projects.html" },
  { title: "Notes & Blog", desc: "Short notes on Discord, web internals, media, and terminal tools.", kind: "Page", url: "blog.html" },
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

  // 1. Scroll progress bar + floating Back-to-Top pill
  const progressBar = document.querySelector(".scroll-progress");
  const backTop = document.getElementById("back-top");
  const onScroll = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;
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

  // 4. Home Page: Populate Top 3 Recent Notes
  const homeNotes = document.getElementById("home-recent-notes");
  if (homeNotes) {
    homeNotes.innerHTML = WORKSHOP_NOTES.slice(0, 3).map((n) => `
      <a class="note-card" href="blog.html#${n.slug}">
        <img class="note-card-thumb" src="${n.banner}" alt="" loading="lazy" />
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

  // 6. Blog / Notes Page: Render Grid, Filter, Search & Reader Modal
  const blogGrid = document.getElementById("blog-notes-grid");
  const readerDialog = document.getElementById("note-reader-dialog");
  if (blogGrid) {
    let activeBlogCat = "all";
    const blogSearch = document.getElementById("blog-search");

    function openNote(slug) {
      const note = WORKSHOP_NOTES.find((n) => n.slug === slug);
      if (!note || !readerDialog) return;
      document.getElementById("reader-meta").textContent = `${note.category} · ${note.date} · ${note.readTime}`;
      document.getElementById("reader-title").textContent = note.title;
      const cover = document.getElementById("reader-cover");
      if (cover) { cover.src = note.banner; cover.alt = note.title; }
      document.getElementById("reader-content").innerHTML = note.body;
      history.replaceState(null, "", `#${note.slug}`);
      if (!readerDialog.open) readerDialog.showModal();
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
        <button type="button" class="note-card" data-open-note="${n.slug}">
          <img class="note-card-thumb" src="${n.banner}" alt="" loading="lazy" />
          <div class="note-meta"><span class="note-cat">${n.category}</span><span>${n.date} · ${n.readTime}</span></div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
          <span class="note-read">Read note →</span>
        </button>
      `).join("");
      blogGrid.querySelectorAll("[data-open-note]").forEach((btn) => {
        btn.onclick = () => openNote(btn.dataset.openNote);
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
    if (readerDialog) {
      readerDialog.addEventListener("click", (e) => {
        if (e.target === readerDialog) readerDialog.close();
      });
    }

    renderBlog();
    const handleBlogHash = () => {
      const hash = location.hash.replace(/^#/, "");
      if (!hash) return;
      if (WORKSHOP_NOTES.some((n) => n.slug === hash)) {
        openNote(hash);
      } else if (["terminal", "web", "media", "discord"].includes(hash.toLowerCase())) {
        document.querySelector(`[data-blog-filter="${hash.toLowerCase()}"]`)?.click();
      }
    };
    handleBlogHash();
    window.addEventListener("hashchange", handleBlogHash);
  }
})();
