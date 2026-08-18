import './style.css'

/* ── Trehus — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The farm', href: 'index.html' },
  { key: 'cabins', label: 'Cabins', href: 'cabins.html' },
  { key: 'seasons', label: 'Seasons', href: 'seasons.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/trehus/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/trehus/index.html" aria-label="Trehus — home">
        <span class="brand-mark">T</span>
        <span class="brand-name">Trehus<sup>Hemsedal</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-ember" href="/trehus/cabins.html">The cabins</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/trehus/index.html" aria-label="Trehus — home">
            <span class="brand-mark">T</span>
            <span class="brand-name">Trehus<sup>Hemsedal</sup></span>
          </a>
          <p class="footer-tag">Three wooden cabins at the edge of the forest in Hemsedal. Built by our grandfather, kept by us, warmed by wood.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The farm</h4>
            <ul>
              <li><a href="/trehus/index.html">Home</a></li>
              <li><a href="/trehus/cabins.html">The cabins</a></li>
              <li><a href="/trehus/seasons.html">Seasons</a></li>
              <li><a href="/trehus/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/trehus/contact.html">Tregrenda 12, Hemsedal</a></li>
              <li><a href="mailto:hei@trehus.no">hei@trehus.no</a></li>
              <li><a href="tel:+4732061450">+47 32 06 14 50</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Remember</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">The stove is lit two hours before you arrive</span></li>
              <li><span style="color:var(--ink-soft)">The key is where it's been since 1961</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Trehus hytteutleie. Wood, stove, and silence.</span>
        <span class="stove">−4° tonight · the stove will earn its keep</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the kitchen table reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Takk, ${name}. Your message is on the kitchen table — we answer within a day.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
