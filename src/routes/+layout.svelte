<script>
  import { onMount } from 'svelte';

  let { children } = $props();
  let scrolled = $state(false);
  let mobileMenuOpen = $state(false);

  const navLinks = [
    { href: '#aromatherapie', label: "L'Aromathérapie" },
    { href: '#huiles', label: 'Huiles Essentielles' },
    { href: '#consultations', label: 'Consultations' },
    { href: '#precautions', label: 'Précautions' },
    { href: '#temoignages', label: 'Témoignages' },
    { href: '#tarifs', label: 'Tarifs' },
    { href: '#contact', label: 'Contact' }
  ];

  onMount(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 50;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  });

  function closeMobile() {
    mobileMenuOpen = false;
  }

  function handleNavClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        closeMobile();
      }
    }
  }
</script>

<svelte:head>
  <title>Hélène Rousseau — Aromathérapeute & Herboriste | Montpellier</title>
</svelte:head>

<nav class="nav" class:scrolled>
  <div class="nav-inner">
    <a href="/" class="nav-logo">
      <span class="logo-leaf">&#127807;</span>
      <span class="logo-text">Hélène Rousseau</span>
    </a>

    <button
      class="mobile-toggle"
      onclick={() => mobileMenuOpen = !mobileMenuOpen}
      aria-label="Menu"
      aria-expanded={mobileMenuOpen}
    >
      <span class="toggle-bar" class:open={mobileMenuOpen}></span>
      <span class="toggle-bar" class:open={mobileMenuOpen}></span>
      <span class="toggle-bar" class:open={mobileMenuOpen}></span>
    </button>

    <div class="nav-links" class:open={mobileMenuOpen}>
      {#each navLinks as link}
        <a href={link.href} class="nav-link" onclick={handleNavClick}>{link.label}</a>
      {/each}
      <a href="#contact" class="nav-cta" onclick={handleNavClick}>Prendre RDV</a>
    </div>
  </div>
</nav>

<main>
  {@render children()}
</main>

<footer class="footer">
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-col">
        <div class="footer-logo">
          <span class="logo-leaf">&#127807;</span>
          <span>Hélène Rousseau</span>
        </div>
        <p class="footer-desc">
          Aromathérapeute et herboriste diplômée, accompagnant votre bien-être par les trésors de la nature depuis plus de 11 ans.
        </p>
      </div>
      <div class="footer-col">
        <h4>Navigation</h4>
        <a href="#aromatherapie" onclick={handleNavClick}>L'Aromathérapie</a>
        <a href="#huiles" onclick={handleNavClick}>Huiles Essentielles</a>
        <a href="#consultations" onclick={handleNavClick}>Consultations</a>
        <a href="#tarifs" onclick={handleNavClick}>Tarifs</a>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <a href="mailto:contact@mindzy.me">contact@mindzy.me</a>
      </div>
      <div class="footer-col">
        <h4>Horaires</h4>
        <p>Lundi - Vendredi : 9h - 19h</p>
        <p>Samedi : 9h - 13h</p>
        <p>Sur rendez-vous uniquement</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Hélène Rousseau — Aromathérapeute. Tous droits réservés.</p>
      <p class="footer-legal">Les huiles essentielles ne remplacent pas un traitement médical. Consultez votre médecin.</p>
      <p class="footer-mentions"><a href="https://mindzy.me/fr/legal/mentions/redirect?site=aromatherapeute-helene" target="_blank" rel="noopener noreferrer">Mentions légales</a></p>
      <p class="footer-credit">Site créé par <a href="https://mindzy.me" target="_blank" rel="noopener noreferrer">Mindzy</a></p>
      <a href="mailto:contact@mindzy.me" style="position:absolute;left:-9999px;opacity:0;pointer-events:none;" aria-hidden="true" tabindex="-1">contact@mindzy.me</a>
    </div>
  </div>
</footer>


<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(:root) {
    --forest: #15803D;
    --leaf: #22C55E;
    --pink: #EC4899;
    --mint-bg: #F0FDF4;
    --deep-green: #14532D;
    --cream: #FEFDF8;
    --gold: #D4A843;
    --light-pink: #FDF2F8;
    --border-green: #BBF7D0;
    --shadow-green: rgba(21, 128, 61, 0.1);
    --shadow-soft: rgba(0, 0, 0, 0.06);
    --font-heading: 'Lora', serif;
    --font-body: 'Raleway', sans-serif;
    --radius: 16px;
    --radius-sm: 10px;
    --radius-lg: 24px;
    --max-width: 1200px;
    --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  :global(html) {
    scroll-behavior: smooth;
  }

  :global(body) {
    font-family: var(--font-body);
    color: var(--deep-green);
    background: var(--cream);
    line-height: 1.7;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  :global(h1, h2, h3, h4, h5, h6) {
    font-family: var(--font-heading);
    font-weight: 600;
    line-height: 1.3;
  }

  :global(img) {
    max-width: 100%;
    height: auto;
  }

  :global(a) {
    text-decoration: none;
    color: inherit;
  }

  :global(.section) {
    padding: 100px 24px;
  }

  :global(.section-inner) {
    max-width: var(--max-width);
    margin: 0 auto;
  }

  :global(.section-label) {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-body);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--forest);
    background: var(--mint-bg);
    border: 1px solid var(--border-green);
    padding: 8px 20px;
    border-radius: 50px;
    margin-bottom: 16px;
  }

  :global(.section-title) {
    font-size: clamp(2rem, 4vw, 2.8rem);
    color: var(--deep-green);
    margin-bottom: 16px;
  }

  :global(.section-subtitle) {
    font-size: 1.1rem;
    color: #4B7C5A;
    max-width: 600px;
    line-height: 1.8;
    margin-bottom: 48px;
  }

  /* Nav */
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 20px 24px;
    transition: all var(--transition);
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.15) 60%, transparent 100%);
  }

  .nav.scrolled {
    background: rgba(254, 253, 248, 0.92);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 12px 24px;
    box-shadow: 0 4px 30px var(--shadow-green);
  }

  .nav-inner {
    max-width: var(--max-width);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-heading);
    font-size: 1.3rem;
    font-weight: 600;
    color: white;
    transition: color var(--transition);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .nav.scrolled .nav-logo {
    color: var(--deep-green);
    text-shadow: none;
  }

  .logo-leaf {
    font-size: 1.5rem;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .nav-link {
    font-size: 0.88rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.92);
    padding: 8px 14px;
    border-radius: 50px;
    transition: all var(--transition);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .nav-link:hover {
    background: rgba(255, 255, 255, 0.15);
    color: white;
  }

  .nav.scrolled .nav-link {
    color: var(--deep-green);
    text-shadow: none;
  }

  .nav.scrolled .nav-link:hover {
    background: var(--mint-bg);
    color: var(--forest);
  }

  .nav-cta {
    font-size: 0.88rem;
    font-weight: 600;
    color: white;
    background: var(--forest);
    padding: 10px 24px;
    border-radius: 50px;
    margin-left: 8px;
    transition: all var(--transition);
    box-shadow: 0 4px 15px rgba(21, 128, 61, 0.3);
  }

  .nav-cta:hover {
    background: var(--deep-green);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(21, 128, 61, 0.4);
  }

  .mobile-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    z-index: 1001;
  }

  .toggle-bar {
    width: 24px;
    height: 2px;
    background: white;
    border-radius: 2px;
    transition: all var(--transition);
  }

  .nav.scrolled .toggle-bar {
    background: var(--deep-green);
  }

  .toggle-bar.open:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }

  .toggle-bar.open:nth-child(2) {
    opacity: 0;
  }

  .toggle-bar.open:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }

  /* Footer */
  .footer {
    background: var(--deep-green);
    color: rgba(255, 255, 255, 0.85);
    padding: 80px 24px 40px;
  }

  .footer-inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
    gap: 48px;
    margin-bottom: 48px;
  }

  .footer-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-heading);
    font-size: 1.3rem;
    font-weight: 600;
    color: white;
    margin-bottom: 16px;
  }

  .footer-desc {
    font-size: 0.92rem;
    line-height: 1.8;
    opacity: 0.8;
  }

  .footer-col h4 {
    font-family: var(--font-heading);
    font-size: 1rem;
    color: white;
    margin-bottom: 20px;
  }

  .footer-col a,
  .footer-col p {
    display: block;
    font-size: 0.9rem;
    margin-bottom: 10px;
    opacity: 0.75;
    transition: opacity var(--transition);
  }

  .footer-col a:hover {
    opacity: 1;
  }

  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    padding-top: 32px;
    text-align: center;
  }

  .footer-bottom p {
    font-size: 0.85rem;
    opacity: 0.7;
  }

  .footer-legal {
    margin-top: 8px;
    font-size: 0.8rem !important;
    font-style: italic;
  }

  .footer-mentions {
    margin-top: 10px;
    font-size: 0.82rem !important;
  }
  .footer-mentions a {
    color: inherit;
    text-decoration: underline;
    opacity: 0.8;
    transition: opacity 0.2s ease;
  }
  .footer-mentions a:hover {
    opacity: 1;
  }

  @media (max-width: 1024px) {
    .nav-links {
      display: none;
    }

    .nav-links.open {
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(254, 253, 248, 0.98);
      backdrop-filter: blur(20px);
      justify-content: center;
      align-items: center;
      gap: 16px;
      z-index: 999;
    }

    .nav-links.open .nav-link {
      font-size: 1.2rem;
    }

    .nav-links.open .nav-cta {
      margin-left: 0;
      margin-top: 16px;
      font-size: 1.1rem;
    }

    .mobile-toggle {
      display: flex;
    }

    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 32px;
    }
  }

  @media (max-width: 768px) {
    :global(.section) {
      padding: 72px 20px;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }

  .footer-credit {
    font-size: 0.85rem;
    opacity: 0.7;
    margin-top: 0.5rem;
  }
  .footer-credit a {
    color: inherit;
    text-decoration: underline;
  }
  .footer-credit a:hover {
    opacity: 1;
  }
</style>
