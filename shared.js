/* NI4E Lagos Chapter — shared header/footer + interactions */
(function () {
  const NAV = [
    { label: "Home", href: "index.html" },
    {
      label: "About", href: "about.html",
      sub: [
        { label: "About NI4E", href: "about.html" },
        { label: "Our History", href: "history.html" },
        { label: "Leadership", href: "leadership.html" },
        { label: "Code of Ethics", href: "ethics.html" }
      ]
    },
    { label: "Chapters", href: "chapters.html" },
    {
      label: "Membership", href: "membership.html",
      sub: [
        { label: "Membership Categories", href: "membership.html" },
        { label: "Membership Benefits", href: "benefits.html" },
        { label: "Membership Directory", href: "directory.html" },
        { label: "Apply for Membership", href: "apply.html" }
      ]
    },
    {
      label: "Media", href: "news.html",
      sub: [
        { label: "News & Events", href: "news.html" },
        { label: "Digital Library", href: "library.html" },
        { label: "Trainings", href: "trainings.html" },
        { label: "Downloads", href: "downloads.html" }
      ]
    },
    { label: "Contact", href: "contact.html" }
  ];

  const topbar = `
  <div class="topbar">
    <div class="wrap">
      <div>📍 Lagos, Nigeria <span class="sep">|</span> 📞 +234 800 000 0000 <span class="sep">|</span> ✉️ info@ni4e.org.ng</div>
      <div>Mon – Fri: 9:00am – 5:00pm &nbsp;·&nbsp; <a href="apply.html">Join NI4E</a></div>
    </div>
  </div>`;

  const header = `
  <header class="site">
    <div class="wrap nav-row">
      <a class="brand" href="index.html">
        <img src="assets/crest-small.png" alt="NI4E Lagos Chapter crest">
        <span class="names">
          <span class="abbr">NI<em>4</em>E</span>
          <span class="full">Nigerian Institution of Energy, Electrical &amp; Electronics Engineering · Lagos Chapter</span>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Menu">☰</button>
      <nav class="main">
        <ul>${NAV.map(item => `
          <li class="${item.sub ? "has-sub" : ""}">
            <a href="${item.href}">${item.label}</a>
            ${item.sub ? `<ul class="sub">${item.sub.map(s => `<li><a href="${s.href}">${s.label}</a></li>`).join("")}</ul>` : ""}
          </li>`).join("")}
        </ul>
      </nav>
      <a class="btn gold nav-join" href="apply.html">Join NI4E</a>
    </div>
  </header>`;

  const footer = `
  <footer class="site">
    <div class="wrap">
      <div class="grid c4">
        <div>
          <div class="fbrand">
            <img src="assets/crest-small.png" alt="">
            <span class="abbr">NI4E <span style="color:var(--gold-light);font-size:.75rem">Lagos</span></span>
          </div>
          <p class="small">The Nigerian Institution of Energy, Electrical &amp; Electronics Engineering — advancing power, energy and electronics excellence across Lagos State.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="about.html">About NI4E</a></li>
            <li><a href="leadership.html">Chapter Executive</a></li>
            <li><a href="membership.html">Membership Grades</a></li>
            <li><a href="news.html">News &amp; Events</a></li>
            <li><a href="downloads.html">Downloads</a></li>
          </ul>
        </div>
        <div>
          <h4>Programs</h4>
          <ul>
            <li><a href="trainings.html">Professional Trainings</a></li>
            <li><a href="library.html">Digital Library</a></li>
            <li><a href="news.html">Technical Talks</a></li>
            <li><a href="ethics.html">Code of Ethics</a></li>
          </ul>
        </div>
        <div>
          <h4>Secretariat</h4>
          <p class="small">Lagos Chapter Secretariat,<br>Lagos State, Nigeria</p>
          <p class="small">✉️ info@ni4e.org.ng<br>📞 +234 800 000 0000</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="yr"></span> <span class="gold">NI4E Lagos Chapter</span>. All Rights Reserved.</span>
        <span>Designed by Olonade Julius (JayfreshInc.)</span>
      </div>
    </div>
  </footer>`;

  document.addEventListener("DOMContentLoaded", function () {
    const body = document.body;
    if (!document.querySelector("header.site")) body.insertAdjacentHTML("afterbegin", topbar + header);
    if (!document.querySelector("footer.site")) body.insertAdjacentHTML("beforeend", footer);
    const yr = document.getElementById("yr");
    if (yr) yr.textContent = new Date().getFullYear();

    const toggle = document.querySelector(".nav-toggle");
    if (toggle) toggle.addEventListener("click", () => document.querySelector("nav.main").classList.toggle("open"));

    // FAQ accordions
    document.querySelectorAll(".faq-item button").forEach(btn => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
  });
})();