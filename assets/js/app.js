/**
 * ============================================================================
 *  Shared Layout & Page Renderer
 *  Reads window.SITE_DATA from data/site-data.js and renders all pages.
 * ============================================================================
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) {
    console.error("SITE_DATA not found. Load data/site-data.js before app.js.");
    return;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const val = String(url ?? "").trim();
    if (/^(https?:|mailto:|tel:|#|\/|\.{1,2}\/)/i.test(val)) return val;
    if (/^[a-z0-9._-]+(\.html|\?|#|$)/i.test(val)) return val;
    return "#";
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(String(url ?? "").trim());
  }

  function currentPageId() {
    return document.body.getAttribute("data-page") || "home";
  }

  // Crisp monochrome social icons (matching header style)
  function socialIconSvg(name) {
    switch (String(name).toLowerCase()) {
      case "youtube":
        return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>`;
      case "instagram":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
      case "twitter":
      case "x":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.6 8.6 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3 4.79a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 24 5.9a8.5 8.5 0 0 1-1.54.1z"/></svg>`;
      case "linkedin":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 12.82c0-3.17-1.7-4.64-3.96-4.64-1.82 0-2.64 1-3.1 1.7V8.5H10c.04.9 0 10.5 0 10.5h3.38v-5.86c0-.32.02-.63.12-.86.26-.63.84-1.29 1.83-1.29 1.29 0 1.8.98 1.8 2.42V19h3.31v-6.18z"/></svg>`;
      case "github":
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>`;
      default:
        return esc(name);
    }
  }

  // --------------------------------------------------------------------------
  // Global Header & Footer
  // --------------------------------------------------------------------------
  function renderHeader() {
    const target = document.getElementById("site-header");
    if (!target) return;

    const page = currentPageId();
    const socialsHtml = (data.headerSocials || [])
      .map(
        (s) =>
          `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}">${socialIconSvg(s.icon)}</a>`
      )
      .join("");

    target.className = "site-header";
    target.innerHTML = `
      <div class="container">
        <div class="header-grid">
          <div class="brand-wrap">
            <a class="brand" href="index.html">${esc(data.profile.siteTitle || data.profile.name)}</a>
          </div>
          <div class="header-right">
            <div class="header-socials">${socialsHtml}</div>
            <div class="nav-wrap">
              <button class="nav-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="primary-nav">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
              <ul class="nav-links" id="primary-nav">
                <li><a class="nav-link ${page === "home" ? "active" : ""}" href="index.html">Home</a></li>
                <li><a class="nav-link ${page === "about" ? "active" : ""}" href="about.html">About Me</a></li>
                <li><a class="nav-link ${page === "projects" || page === "project" ? "active" : ""}" href="projects.html">Projects</a></li>
                <li><a class="nav-link ${page === "contact" ? "active" : ""}" href="contact.html">Contact Me</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    const toggle = target.querySelector(".nav-toggle");
    const menu = target.querySelector("#primary-nav");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function renderFooter() {
    const target = document.getElementById("site-footer");
    if (!target) return;

    target.className = "site-footer";
    target.innerHTML = `
      <div class="container footer-inner">
        <div>${esc(data.footer.copyright)}</div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Reusable Clickable Project Item (flat editorial layout)
  // --------------------------------------------------------------------------
  function projectItemHtml(project) {
    const meta = [project.year, project.status].filter(Boolean).map(esc).join(" &middot; ");
    return `
      <a class="project-item" href="project.html?id=${encodeURIComponent(project.id)}">
        <div class="project-thumb-wrap">
          <img src="${esc(project.thumbnail)}" alt="${esc(project.title)}" loading="lazy" />
        </div>
        ${meta ? `<div class="project-meta">${meta}</div>` : ""}
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.summary)}</p>
        <span class="read-more">View project &rarr;</span>
      </a>
    `;
  }

  // --------------------------------------------------------------------------
  // Page: Home (index.html)
  // --------------------------------------------------------------------------
  function renderHome() {
    const root = document.getElementById("page-root");
    if (!root) return;

    const p = data.profile;
    const h = data.home;

    root.innerHTML = `
      <div class="container">
        <div class="divider-title">${esc(h.dividerTitle || "Home")}</div>

        <div class="entry-header">
          <h1>${esc(p.name)}</h1>
          <div class="entry-subtitle">${esc(p.role)}</div>
          <hr class="thick-rule" />
        </div>

        <div class="bio-row">
          <div class="bio-text">
            ${(h.introParagraphs || []).map((para) => `<p>${esc(para)}</p>`).join("")}
            <div class="action-row">
              <a class="btn" href="projects.html">View Projects</a>
              <a class="btn btn-outline" href="about.html">About Me</a>
            </div>
          </div>
          <div class="bio-media">
            <img src="${esc(p.avatar)}" alt="${esc(p.avatarAlt)}" />
            ${p.avatarCaption ? `<p class="media-caption">${esc(p.avatarCaption)}</p>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Page: About Me (about.html — mirrors styropyro.com/about-me/)
  // --------------------------------------------------------------------------
  function renderAbout() {
    const root = document.getElementById("page-root");
    if (!root) return;

    const p = data.profile;
    const a = data.about;
    const bg = a.background;

    const backgroundSection = bg
      ? `
        <div class="background-row">
          <div class="circle-media">
            <img src="${esc(bg.image)}" alt="${esc(bg.imageAlt || bg.heading)}" />
          </div>
          <div class="background-text">
            <h2>${esc(bg.heading)}</h2>
            ${(bg.paragraphs || []).map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
        </div>
      `
      : "";

    const timelineSection = (a.timeline || []).length
      ? `
        <section class="sub-section">
          <div class="sub-section-head">
            <h2>${esc(a.timelineHeading || "Experience")}</h2>
          </div>
          <div class="timeline-list">
            ${a.timeline
              .map(
                (item) => `
                  <div class="timeline-row">
                    <div class="timeline-period">${esc(item.period)}</div>
                    <div>
                      <h3>${esc(item.title)}</h3>
                      <div class="timeline-org">${esc(item.org)}</div>
                      <p>${esc(item.description)}</p>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      `
      : "";

    root.innerHTML = `
      <div class="container">
        <div class="divider-title">${esc(a.dividerTitle || "About Me")}</div>

        <div class="entry-header">
          <h1>${esc(p.name)}</h1>
          <div class="entry-subtitle">${esc(p.role)}</div>
          <hr class="thick-rule" />
        </div>

        <div class="bio-row">
          <div class="bio-text">
            ${(a.bioParagraphs || []).map((para) => `<p>${esc(para)}</p>`).join("")}
          </div>
          <div class="bio-media">
            <img src="${esc(p.avatar)}" alt="${esc(p.avatarAlt)}" />
            ${p.avatarCaption ? `<p class="media-caption">${esc(p.avatarCaption)}</p>` : ""}
          </div>
        </div>

        ${backgroundSection}
        ${timelineSection}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Page: Projects List (projects.html) — all projects on one page
  // --------------------------------------------------------------------------
  function renderProjects() {
    const root = document.getElementById("page-root");
    if (!root) return;

    const allProjects = data.projects || [];

    root.innerHTML = `
      <div class="container">
        <div class="divider-title">Projects</div>
        <div class="projects-grid">
          ${allProjects.map(projectItemHtml).join("")}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Page: Project Detail (project.html?id=...)
  // --------------------------------------------------------------------------
  function renderProjectDetail() {
    const root = document.getElementById("page-root");
    if (!root) return;

    const id = new URLSearchParams(window.location.search).get("id");
    const projects = data.projects || [];
    const index = projects.findIndex((p) => p.id === id);

    if (index === -1) {
      root.innerHTML = `
        <div class="container">
          <div class="divider-title">Project Not Found</div>
          <p>That project could not be found. Browse all available projects below.</p>
          <div class="action-row" style="margin-bottom: 32px;">
            <a class="btn" href="projects.html">&larr; Back to Projects</a>
          </div>
          <div class="projects-grid">
            ${projects.map(projectItemHtml).join("")}
          </div>
        </div>
      `;
      return;
    }

    const project = projects[index];
    const prev = index > 0 ? projects[index - 1] : null;
    const next = index < projects.length - 1 ? projects[index + 1] : null;
    document.title = `${project.title} — ${data.profile.name}`;

    const safetyHtml = project.safetyNote
      ? `
        <div class="note-box">
          <strong>Safety &amp; Build Notes</strong>
          <p>${esc(project.safetyNote)}</p>
        </div>
      `
      : "";

    const highlightsHtml = (project.buildHighlights || []).length
      ? `
        <div class="detail-block">
          <h2>Highlights</h2>
          <ul>${project.buildHighlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>
      `
      : "";

    const partsHtml = (project.partsList || []).length
      ? `
        <div class="detail-block">
          <h2>Parts &amp; Materials</h2>
          <ul>${project.partsList.map((part) => `<li>${esc(part)}</li>`).join("")}</ul>
        </div>
      `
      : "";

    const galleryHtml = (project.gallery || []).length
      ? `
        <div class="detail-block">
          <h2>Photos</h2>
          <div class="gallery-grid">
            ${project.gallery
              .map(
                (item) => `
                  <figure class="gallery-item">
                    <img src="${esc(item.src)}" alt="${esc(item.caption || project.title)}" loading="lazy" />
                    ${item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ""}
                  </figure>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const specsRows = (project.specs || [])
      .map((s) => `<tr><th>${esc(s.label)}</th><td>${esc(s.value)}</td></tr>`)
      .join("");

    const linksHtml = (project.links || [])
      .map((link) => {
        const href = safeUrl(link.url);
        const ext = isExternal(href) ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `<a class="btn" href="${esc(href)}"${ext}>${esc(link.label)}</a>`;
      })
      .join("");

    const subtitle = [project.year, project.status].filter(Boolean).map(esc).join(" &middot; ");

    root.innerHTML = `
      <div class="container">
        <div class="divider-title">Project</div>

        <div class="breadcrumb">
          <a href="index.html">Home</a> / <a href="projects.html">Projects</a> / <span>${esc(project.title)}</span>
        </div>

        <div class="entry-header">
          <h1>${esc(project.title)}</h1>
          ${subtitle ? `<div class="entry-subtitle">${subtitle}</div>` : ""}
          <hr class="thick-rule" />
        </div>

        <div class="project-detail-hero-img">
          <img src="${esc(project.thumbnail)}" alt="${esc(project.title)}" />
        </div>

        <div class="project-detail-grid">
          <div>
            <div class="detail-block">
              <h2>Overview</h2>
              <p>${esc(project.summary)}</p>
              ${(project.overview || []).map((para) => `<p>${esc(para)}</p>`).join("")}
            </div>
            ${safetyHtml}
            ${highlightsHtml}
            ${partsHtml}
            ${galleryHtml}
          </div>

          <aside class="specs-sidebar">
            <h3>Specifications</h3>
            <table class="specs-table">
              <tbody>${specsRows}</tbody>
            </table>
            <div class="sidebar-links">
              ${linksHtml}
              <a class="btn btn-outline" href="projects.html">&larr; All Projects</a>
            </div>
          </aside>
        </div>

        <nav class="project-pager" aria-label="Adjacent projects">
          ${
            prev
              ? `<a class="pager-link prev" href="project.html?id=${encodeURIComponent(prev.id)}">
                  <span class="pager-label">&larr; Previous Project</span>
                  <span class="pager-title">${esc(prev.title)}</span>
                 </a>`
              : `<span></span>`
          }
          ${
            next
              ? `<a class="pager-link next" href="project.html?id=${encodeURIComponent(next.id)}">
                  <span class="pager-label">Next Project &rarr;</span>
                  <span class="pager-title">${esc(next.title)}</span>
                 </a>`
              : `<span></span>`
          }
        </nav>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Page: Contact Me (contact.html)
  // --------------------------------------------------------------------------
  function renderContact() {
    const root = document.getElementById("page-root");
    if (!root) return;

    const c = data.contact;

    const socialsHtml = (c.socials || [])
      .map(
        (s) => `
          <li>
            <a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a>
            <span class="social-handle">${esc(s.handle)}</span>
          </li>
        `
      )
      .join("");

    const addressBlock = c.mailingAddress
      ? `
        <div class="contact-block">
          <h2>${esc(c.mailingAddressTitle || "Mailing Address")}</h2>
          <div class="address-box">${esc(c.mailingAddress)}</div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="container">
        <div class="divider-title">Contact Me</div>
        <p>${esc(c.intro)}</p>

        <div class="contact-columns">
          <div class="contact-block">
            <h2>Email</h2>
            <p><a href="mailto:${esc(c.email)}"><strong>${esc(c.email)}</strong></a></p>
            <p class="contact-note">${esc(c.emailNote)}</p>

            <h2 style="margin-top: 32px;">${esc(c.communityTitle || "Community")}</h2>
            <p>${esc(c.communityText)}</p>
            <p><a class="btn btn-outline" href="${esc(safeUrl(c.communityLinkUrl))}">${esc(c.communityLinkLabel)}</a></p>
          </div>

          <div class="contact-block">
            <h2>Social Media</h2>
            <ul class="social-list">${socialsHtml}</ul>
          </div>
        </div>

        ${addressBlock ? `<div style="margin-top: 40px; max-width: 460px;">${addressBlock}</div>` : ""}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  renderHeader();
  renderFooter();

  switch (currentPageId()) {
    case "home":
      renderHome();
      break;
    case "about":
      renderAbout();
      break;
    case "projects":
      renderProjects();
      break;
    case "project":
      renderProjectDetail();
      break;
    case "contact":
      renderContact();
      break;
    default:
      renderHome();
  }
})();
