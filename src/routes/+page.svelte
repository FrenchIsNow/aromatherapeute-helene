<script>
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';

  let canvas;
  let animationId;
  let mouseX = 0;
  let mouseY = 0;

  onMount(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Botanical particles
    const particleCount = 250;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const offsets = new Float32Array(particleCount);

    const green = new THREE.Color('#22C55E');
    const pink = new THREE.Color('#EC4899');
    const gold = new THREE.Color('#D4A843');

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const colorChoice = Math.random();
      const c = colorChoice < 0.5 ? green : colorChoice < 0.8 ? pink : gold;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * 6 + 2;
      speeds[i] = Math.random() * 0.3 + 0.1;
      offsets[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Create circular texture
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 64;
    texCanvas.height = 64;
    const ctx = texCanvas.getContext('2d');
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.3, 'rgba(255,255,255,0.8)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const circleTexture = new THREE.CanvasTexture(texCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      map: circleTexture,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Floating leaves (flat planes)
    const leafGroup = new THREE.Group();
    const leafMat = new THREE.MeshBasicMaterial({
      color: '#15803D',
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 4; i++) {
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.quadraticCurveTo(0.15, 0.3, 0, 0.6);
      leafShape.quadraticCurveTo(-0.15, 0.3, 0, 0);
      const leafGeo = new THREE.ShapeGeometry(leafShape);
      const leaf = new THREE.Mesh(leafGeo, leafMat.clone());
      leaf.material.opacity = 0.15 + Math.random() * 0.2;
      leaf.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3);
      leaf.rotation.z = Math.random() * Math.PI;
      leaf.userData = {
        rotSpeed: (Math.random() - 0.5) * 0.5,
        floatSpeed: Math.random() * 0.3 + 0.2,
        floatOffset: Math.random() * Math.PI * 2
      };
      leafGroup.add(leaf);
    }
    scene.add(leafGroup);

    const clock = new THREE.Clock();

    function onMouseMove(e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener('mousemove', onMouseMove);

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', onResize);

    function animate() {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const posArr = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += speeds[i] * 0.005;
        posArr[i * 3] += Math.sin(elapsed * 0.5 + offsets[i]) * 0.002;
        posArr[i * 3] -= mouseX * 0.001;
        posArr[i * 3 + 1] -= mouseY * 0.0005;
        if (posArr[i * 3 + 1] > 5) posArr[i * 3 + 1] = -5;
      }
      particleGeo.attributes.position.needsUpdate = true;

      leafGroup.children.forEach(leaf => {
        leaf.rotation.z += leaf.userData.rotSpeed * 0.01;
        leaf.position.y += Math.sin(elapsed * leaf.userData.floatSpeed + leaf.userData.floatOffset) * 0.003;
      });

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
    };
  });

  // Scroll reveal
  onMount(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  });

  let formData = { nom: '', email: '', tel: '', message: '' };
  let submitted = false;
  function handleSubmit() {
    submitted = true;
    setTimeout(() => submitted = false, 5000);
    formData = { nom: '', email: '', tel: '', message: '' };
  }
</script>

<svelte:head>
  <title>Hélène Rousseau — Aromatherapeute & Herboriste a Montpellier</title>
  <meta name="description" content="Hélène Rousseau, aromatherapeute et herboriste diplomee a Montpellier. Consultations personnalisees, huiles essentielles bio, ateliers decouverte." />
  <meta property="og:title" content="Hélène Rousseau — Aromatherapeute & Herboriste" />
  <meta property="og:description" content="Les tresors de la nature pour votre sante. 11 ans d'experience en aromatherapie a Montpellier." />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
</svelte:head>

<!-- HERO -->
<section class="hero" id="hero">
  <canvas bind:this={canvas} class="hero-canvas"></canvas>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <span class="hero-badge">Aromatherapie & Herboristerie</span>
    <h1>Hélène Rousseau</h1>
    <p class="hero-subtitle">Les tresors de la nature pour votre sante</p>
    <p class="hero-desc">Aromatherapeute et herboriste diplomee, je vous accompagne vers un mieux-etre naturel grace aux huiles essentielles et aux plantes medicinales depuis plus de 11 ans.</p>
    <div class="hero-actions">
      <a href="#contact" class="btn-primary">Prendre rendez-vous</a>
      <a href="#aromatherapie" class="btn-outline">Decouvrir</a>
    </div>
  </div>
  <div class="scroll-hint">
    <span class="scroll-line"></span>
  </div>
</section>

<!-- AROMATHERAPIE -->
<section class="section" id="aromatherapie">
  <div class="section-inner">
    <div class="intro-grid reveal">
      <div class="intro-text">
        <span class="section-label">L'Aromatherapie</span>
        <h2 class="section-title">La science des huiles essentielles</h2>
        <p class="section-subtitle">Une approche naturelle, scientifique et personnalisee de votre bien-etre.</p>
        <p>L'aromatherapie est une branche de la phytotherapie qui utilise les extraits aromatiques des plantes — les huiles essentielles — a des fins therapeutiques. Chaque huile essentielle possede une composition biochimique unique, analysee par chromatographie en phase gazeuse (GC-MS), garantissant qualite et efficacite.</p>
        <p>Mon approche allie rigueur scientifique et ecoute attentive. Je selectionne exclusivement des huiles essentielles chemoytpees (HECT), biologiques et issues de producteurs respectueux de l'environnement. Chaque conseil est adapte a votre terrain, vos antecedents et vos objectifs de sante.</p>
      </div>
      <div class="intro-image">
        <img src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=750&fit=crop" alt="Huiles essentielles et plantes medicinales" loading="lazy" />
        <div class="image-accent"></div>
      </div>
    </div>
  </div>
</section>

<!-- HUILES ESSENTIELLES -->
<section class="section section-alt" id="huiles">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Nos Incontournables</span>
      <h2 class="section-title">Huiles essentielles phares</h2>
      <p class="section-subtitle" style="margin: 0 auto 48px;">Six huiles essentielles aux vertus remarquables, selectionnees pour leur efficacite et leur polyvalence.</p>
    </div>
    <div class="oils-grid">
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#8B5CF6" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#8B5CF6" opacity="0.2" stroke="#8B5CF6" stroke-width="1.5"/></svg>
        </div>
        <h3>Lavande vraie</h3>
        <span class="oil-latin">Lavandula angustifolia</span>
        <p>Apaisante par excellence. Ideale pour le stress, l'insomnie et les brulures legeres. L'huile essentielle la plus polyvalente de votre trousse.</p>
        <span class="oil-tag">Relaxation</span>
      </div>
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#15803D" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#15803D" opacity="0.2" stroke="#15803D" stroke-width="1.5"/></svg>
        </div>
        <h3>Tea tree</h3>
        <span class="oil-latin">Melaleuca alternifolia</span>
        <p>Puissant anti-infectieux et immunostimulant. Indispensable contre les infections ORL, cutanees et pour assainir votre environnement.</p>
        <span class="oil-tag">Immunite</span>
      </div>
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#22C55E" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#22C55E" opacity="0.2" stroke="#22C55E" stroke-width="1.5"/></svg>
        </div>
        <h3>Ravintsara</h3>
        <span class="oil-latin">Cinnamomum camphora</span>
        <p>Antiviral majeur, ideal en prevention des epidemies hivernales. Stimule les defenses naturelles et degage les voies respiratoires.</p>
        <span class="oil-tag">Antiviral</span>
      </div>
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#D4A843" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#D4A843" opacity="0.2" stroke="#D4A843" stroke-width="1.5"/></svg>
        </div>
        <h3>Helichryse italienne</h3>
        <span class="oil-latin">Helichrysum italicum</span>
        <p>L'huile essentielle des bleus et des bosses. Exceptionnelle pour la cicatrisation, les hematomes et la regeneration cutanee.</p>
        <span class="oil-tag">Cicatrisation</span>
      </div>
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#0EA5E9" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#0EA5E9" opacity="0.2" stroke="#0EA5E9" stroke-width="1.5"/></svg>
        </div>
        <h3>Menthe poivree</h3>
        <span class="oil-latin">Mentha x piperita</span>
        <p>Tonique et rafraichissante. Efficace contre les migraines, les nausees et les troubles digestifs. Un coup de fouet naturel.</p>
        <span class="oil-tag">Digestion</span>
      </div>
      <div class="oil-card reveal">
        <div class="oil-icon">
          <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="none" stroke="#EC4899" stroke-width="2"/><path d="M20 8 C16 14, 14 18, 14 22 C14 26, 17 30, 20 30 C23 30, 26 26, 26 22 C26 18, 24 14, 20 8Z" fill="#EC4899" opacity="0.2" stroke="#EC4899" stroke-width="1.5"/></svg>
        </div>
        <h3>Ylang-ylang</h3>
        <span class="oil-latin">Cananga odorata</span>
        <p>Fleur des fleurs, reputee pour ses proprietes relaxantes et aphrodisiaques. Apaise le stress, equilibre les emotions et sublime la peau.</p>
        <span class="oil-tag">Bien-etre</span>
      </div>
    </div>
  </div>
</section>

<!-- CONSULTATIONS -->
<section class="section" id="consultations">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Accompagnement</span>
      <h2 class="section-title">Consultations</h2>
      <p class="section-subtitle" style="margin: 0 auto 48px;">Un accompagnement personnalise pour integrer les huiles essentielles en toute securite dans votre quotidien.</p>
    </div>
    <div class="consult-grid">
      <div class="consult-card reveal">
        <div class="consult-header">
          <h3>Consultation personnalisee</h3>
          <div class="consult-price"><span class="price">60&euro;</span><span class="duration">/ 1h</span></div>
        </div>
        <p>Un bilan complet de vos besoins et la creation d'un protocole aromatherapeutique sur mesure.</p>
        <ul>
          <li>Bilan de sante et antecedents</li>
          <li>Analyse de vos besoins specifiques</li>
          <li>Protocole personnalise avec posologies</li>
          <li>Fiche recapitulative detaillee</li>
          <li>Suivi par email pendant 15 jours</li>
        </ul>
        <a href="#contact" class="btn-primary">Reserver</a>
      </div>
      <div class="consult-card featured reveal">
        <span class="featured-badge">Populaire</span>
        <div class="consult-header">
          <h3>Atelier decouverte</h3>
          <div class="consult-price"><span class="price">35&euro;</span><span class="duration">/ 2h &middot; Groupe</span></div>
        </div>
        <p>Un atelier convivial pour apprendre les bases de l'aromatherapie et repartir avec vos creations.</p>
        <ul>
          <li>Initiation aux huiles essentielles</li>
          <li>Regles de securite et precautions</li>
          <li>Fabrication d'un roll-on personnalise</li>
          <li>Livret pedagogique offert</li>
          <li>6 participants maximum</li>
        </ul>
        <a href="#contact" class="btn-primary">S'inscrire</a>
      </div>
      <div class="consult-card reveal">
        <div class="consult-header">
          <h3>Programme familial</h3>
          <div class="consult-price"><span class="price">120&euro;</span><span class="duration">/ 3 seances</span></div>
        </div>
        <p>Apprenez a constituer votre trousse familiale d'huiles essentielles pour les maux du quotidien.</p>
        <ul>
          <li>3 seances d'1h espacees de 2 semaines</li>
          <li>La trousse SOS de la famille</li>
          <li>Gestes de premiers secours aromatiques</li>
          <li>Adaptations enfants et femmes enceintes</li>
          <li>Support ecrit complet</li>
        </ul>
        <a href="#contact" class="btn-primary">En savoir plus</a>
      </div>
    </div>
  </div>
</section>

<!-- PRECAUTIONS -->
<section class="section section-warning" id="precautions">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Important</span>
      <h2 class="section-title">Precautions d'emploi</h2>
      <p class="section-subtitle" style="margin: 0 auto 48px;">Les huiles essentielles sont des concentres puissants. Leur utilisation requiert des connaissances et des precautions.</p>
    </div>
    <div class="precautions-grid">
      <div class="precaution-card reveal">
        <div class="precaution-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round"><path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
        </div>
        <h3>Contre-indications</h3>
        <ul>
          <li>Femmes enceintes (premiers 3 mois minimum)</li>
          <li>Enfants de moins de 3 ans</li>
          <li>Personnes epileptiques</li>
          <li>Asthmatiques (certaines HE)</li>
          <li>Traitements anticoagulants</li>
        </ul>
      </div>
      <div class="precaution-card reveal">
        <div class="precaution-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#15803D" stroke-width="2" stroke-linecap="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h3>Qualite des huiles</h3>
        <ul>
          <li>Certification biologique (AB, Ecocert)</li>
          <li>Huiles HECT (chemotypees)</li>
          <li>Analyse GC-MS disponible</li>
          <li>Conservation a l'abri de la lumiere</li>
          <li>Producteurs transparents et ethiques</li>
        </ul>
      </div>
      <div class="precaution-card reveal">
        <div class="precaution-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
        </div>
        <h3>Voies d'utilisation</h3>
        <ul>
          <li>Voie cutanee : toujours diluee dans une huile vegetale</li>
          <li>Diffusion : 15-20 min max, piece aeree</li>
          <li>Voie orale : uniquement sur conseil professionnel</li>
          <li>Test allergique : pli du coude 48h avant</li>
          <li>Ne jamais appliquer dans les yeux</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- TEMOIGNAGES -->
<section class="section" id="temoignages">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Ils temoignent</span>
      <h2 class="section-title">Temoignages</h2>
    </div>
    <div class="testimonials-grid">
      <div class="testimonial-card reveal">
        <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <blockquote>"Apres des annees de migraines chroniques, le protocole d'Helene avec la menthe poivree et la lavande a completement change ma vie. Je n'ai plus besoin de medicaments."</blockquote>
        <div class="testimonial-author">
          <div class="author-avatar">NB</div>
          <div>
            <strong>Nathalie Bertin</strong>
            <span>Consultation personnalisee</span>
          </div>
        </div>
      </div>
      <div class="testimonial-card reveal">
        <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <blockquote>"Mes problemes de sommeil se sont resorbes en quelques semaines grace aux synergies aromatiques proposees. Un accompagnement bienveillant et ultra-professionnel."</blockquote>
        <div class="testimonial-author">
          <div class="author-avatar">PL</div>
          <div>
            <strong>Philippe Leclerc</strong>
            <span>Programme familial</span>
          </div>
        </div>
      </div>
      <div class="testimonial-card reveal">
        <div class="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <blockquote>"L'atelier decouverte m'a ouvert un monde. J'ai appris a faire mes propres melanges et je gere desormais les petits bobos de mes enfants naturellement."</blockquote>
        <div class="testimonial-author">
          <div class="author-avatar">SC</div>
          <div>
            <strong>Sandrine Caillot</strong>
            <span>Atelier decouverte</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- TARIFS -->
<section class="section section-alt" id="tarifs">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Tarifs</span>
      <h2 class="section-title">Tarifs & Produits</h2>
    </div>
    <div class="tarifs-table-wrap reveal">
      <table class="tarifs-table">
        <thead>
          <tr>
            <th>Prestation</th>
            <th>Duree</th>
            <th>Tarif</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Consultation personnalisee</td>
            <td>1h</td>
            <td><strong>60 &euro;</strong></td>
          </tr>
          <tr>
            <td>Atelier decouverte (groupe)</td>
            <td>2h</td>
            <td><strong>35 &euro;</strong></td>
          </tr>
          <tr>
            <td>Programme familial</td>
            <td>3 x 1h</td>
            <td><strong>120 &euro;</strong></td>
          </tr>
          <tr>
            <td>Consultation de suivi</td>
            <td>30min</td>
            <td><strong>35 &euro;</strong></td>
          </tr>
          <tr>
            <td>Teleconsultation</td>
            <td>45min</td>
            <td><strong>50 &euro;</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="products-grid reveal">
      <div class="product-card">
        <h4>Roll-on personnalise</h4>
        <p>Melange sur mesure en flacon roll-on 10ml selon vos besoins.</p>
        <span class="product-price">15 &euro;</span>
      </div>
      <div class="product-card">
        <h4>Melange diffusion</h4>
        <p>Synergie aromatique pour diffuseur, flacon 15ml.</p>
        <span class="product-price">12 &euro;</span>
      </div>
      <div class="product-card">
        <h4>Huile de massage</h4>
        <p>Huile vegetale + huiles essentielles, flacon 50ml.</p>
        <span class="product-price">22 &euro;</span>
      </div>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="section" id="contact">
  <div class="section-inner">
    <div class="text-center reveal">
      <span class="section-label">Rendez-vous</span>
      <h2 class="section-title">Prendre contact</h2>
    </div>
    <div class="contact-grid">
      <form class="contact-form reveal" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        {#if submitted}
          <div class="form-success">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#15803D" stroke-width="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <p>Merci ! Votre message a bien ete envoye. Je vous repondrai sous 24h.</p>
          </div>
        {:else}
          <div class="form-row">
            <div class="form-group">
              <label for="nom">Nom complet</label>
              <input type="text" id="nom" bind:value={formData.nom} required placeholder="Votre nom" />
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input type="email" id="email" bind:value={formData.email} required placeholder="votre@email.fr" />
            </div>
          </div>
          <div class="form-group">
            <label for="tel">Telephone</label>
            <input type="tel" id="tel" bind:value={formData.tel} placeholder="06 XX XX XX XX" />
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" bind:value={formData.message} required rows="5" placeholder="Decrivez vos besoins ou posez vos questions..."></textarea>
          </div>
          <button type="submit" class="btn-primary">Envoyer le message</button>
        {/if}
      </form>
      <div class="contact-info reveal">
        <div class="info-card">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          <div>
            <h4>Horaires</h4>
            <p>Lundi - Vendredi : 9h - 19h<br/>Samedi : 9h - 13h</p>
          </div>
        </div>
        <div class="info-card">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>
          <div>
            <h4>Email</h4>
            <p>contact@helene-aromatherapie.fr</p>
          </div>
        </div>
        <p class="info-note">Commandes de melanges personnalises egalement possibles a distance.</p>
      </div>
    </div>
  </div>
</section>

<style>
  /* HERO */
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(135deg, #0B3D1E 0%, #14532D 40%, #1A472A 100%);
  }

  .hero-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  .hero-overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 30%, rgba(11, 61, 30, 0.6) 100%);
    z-index: 2;
  }

  .hero-content {
    position: relative;
    z-index: 3;
    text-align: center;
    max-width: 700px;
    padding: 0 24px;
    color: white;
  }

  .hero-badge {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
    border: 1px solid rgba(255,255,255,0.2);
    padding: 8px 24px;
    border-radius: 50px;
    margin-bottom: 24px;
    backdrop-filter: blur(8px);
  }

  .hero h1 {
    font-family: var(--font-heading);
    font-size: clamp(2.8rem, 6vw, 4.5rem);
    font-weight: 600;
    color: white;
    margin-bottom: 16px;
    line-height: 1.1;
  }

  .hero-subtitle {
    font-family: var(--font-heading);
    font-size: clamp(1.1rem, 2.5vw, 1.5rem);
    font-style: italic;
    color: #BBF7D0;
    margin-bottom: 20px;
  }

  .hero-desc {
    font-size: 1rem;
    line-height: 1.8;
    color: rgba(255,255,255,0.75);
    margin-bottom: 36px;
  }

  .hero-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    padding: 16px 36px;
    background: var(--forest);
    color: white;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 0.95rem;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(21, 128, 61, 0.4);
  }

  .btn-primary:hover {
    background: #0D6B2F;
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(21, 128, 61, 0.5);
  }

  .btn-outline {
    display: inline-flex;
    align-items: center;
    padding: 16px 36px;
    background: transparent;
    color: white;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 0.95rem;
    border: 2px solid rgba(255,255,255,0.3);
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-outline:hover {
    border-color: white;
    background: rgba(255,255,255,0.1);
  }

  .scroll-hint {
    position: absolute;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 3;
  }

  .scroll-line {
    display: block;
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, rgba(255,255,255,0.5), transparent);
    animation: scrollPulse 2s ease-in-out infinite;
  }

  @keyframes scrollPulse {
    0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
    50% { opacity: 1; transform: scaleY(1); }
  }

  /* TEXT CENTER */
  .text-center { text-align: center; }

  /* SECTIONS */
  .section-alt { background: var(--mint-bg); }
  .section-warning { background: #FFF7ED; }

  /* INTRO GRID */
  .intro-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
  }

  .intro-text p {
    margin-bottom: 16px;
    line-height: 1.8;
    color: #4B7C5A;
  }

  .intro-image {
    position: relative;
  }

  .intro-image img {
    border-radius: var(--radius);
    box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  }

  .image-accent {
    position: absolute;
    top: -16px;
    right: -16px;
    width: 100%;
    height: 100%;
    border: 2px solid var(--forest);
    border-radius: var(--radius);
    opacity: 0.2;
    z-index: -1;
  }

  /* OILS GRID */
  .oils-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .oil-card {
    background: white;
    border: 1px solid var(--border-green);
    border-radius: var(--radius);
    padding: 32px;
    transition: all 0.3s ease;
    cursor: default;
  }

  .oil-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(21, 128, 61, 0.12);
    border-color: var(--forest);
  }

  .oil-icon { margin-bottom: 16px; }

  .oil-card h3 {
    font-size: 1.25rem;
    margin-bottom: 4px;
  }

  .oil-latin {
    font-size: 0.85rem;
    font-style: italic;
    color: #6B7280;
    display: block;
    margin-bottom: 12px;
  }

  .oil-card p {
    font-size: 0.92rem;
    line-height: 1.7;
    color: #4B7C5A;
    margin-bottom: 16px;
  }

  .oil-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 4px 14px;
    border-radius: 50px;
    background: var(--mint-bg);
    color: var(--forest);
    border: 1px solid var(--border-green);
  }

  /* CONSULTATIONS */
  .consult-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .consult-card {
    background: white;
    border: 1px solid #E5E7EB;
    border-radius: var(--radius);
    padding: 36px;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .consult-card.featured {
    border-color: var(--forest);
    box-shadow: 0 8px 40px rgba(21, 128, 61, 0.15);
  }

  .featured-badge {
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--forest);
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 4px 20px;
    border-radius: 50px;
    letter-spacing: 1px;
  }

  .consult-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.08);
  }

  .consult-header {
    margin-bottom: 16px;
  }

  .consult-header h3 {
    font-size: 1.3rem;
    margin-bottom: 8px;
  }

  .consult-price {
    display: flex;
    align-items: baseline;
    gap: 4px;
  }

  .price {
    font-size: 2rem;
    font-weight: 700;
    color: var(--forest);
  }

  .duration {
    font-size: 0.9rem;
    color: #6B7280;
  }

  .consult-card p {
    font-size: 0.92rem;
    line-height: 1.7;
    color: #4B7C5A;
    margin-bottom: 16px;
  }

  .consult-card ul {
    list-style: none;
    margin-bottom: 24px;
    flex: 1;
  }

  .consult-card li {
    padding: 6px 0;
    font-size: 0.9rem;
    color: #4B7C5A;
    padding-left: 20px;
    position: relative;
  }

  .consult-card li::before {
    content: '\2713';
    position: absolute;
    left: 0;
    color: var(--forest);
    font-weight: 700;
  }

  /* PRECAUTIONS */
  .precautions-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .precaution-card {
    background: white;
    border-radius: var(--radius);
    padding: 32px;
    border: 1px solid #FED7AA;
  }

  .precaution-icon { margin-bottom: 16px; }

  .precaution-card h3 {
    font-size: 1.15rem;
    margin-bottom: 16px;
  }

  .precaution-card ul {
    list-style: none;
  }

  .precaution-card li {
    padding: 6px 0;
    font-size: 0.9rem;
    color: #78350F;
    padding-left: 16px;
    position: relative;
  }

  .precaution-card li::before {
    content: '\2022';
    position: absolute;
    left: 0;
    color: #F59E0B;
  }

  /* TESTIMONIALS */
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-top: 48px;
  }

  .testimonial-card {
    background: white;
    border: 1px solid var(--border-green);
    border-radius: var(--radius);
    padding: 32px;
    transition: all 0.3s ease;
  }

  .testimonial-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(21, 128, 61, 0.1);
  }

  .testimonial-stars {
    color: #F59E0B;
    font-size: 1.2rem;
    margin-bottom: 16px;
    letter-spacing: 2px;
  }

  .testimonial-card blockquote {
    font-size: 0.95rem;
    font-style: italic;
    line-height: 1.8;
    color: #4B7C5A;
    margin-bottom: 20px;
  }

  .testimonial-author {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .author-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--mint-bg);
    color: var(--forest);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85rem;
    border: 2px solid var(--border-green);
  }

  .testimonial-author strong {
    display: block;
    font-size: 0.9rem;
    color: var(--deep-green);
  }

  .testimonial-author span {
    font-size: 0.8rem;
    color: #6B7280;
  }

  /* TARIFS TABLE */
  .tarifs-table-wrap {
    overflow-x: auto;
    margin-bottom: 48px;
  }

  .tarifs-table {
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.05);
  }

  .tarifs-table th {
    background: var(--deep-green);
    color: white;
    padding: 16px 24px;
    text-align: left;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 0.95rem;
  }

  .tarifs-table td {
    padding: 16px 24px;
    border-bottom: 1px solid #E5E7EB;
    font-size: 0.92rem;
  }

  .tarifs-table tr:last-child td { border-bottom: none; }

  .tarifs-table tr:hover td { background: var(--mint-bg); }

  /* PRODUCTS */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .product-card {
    background: white;
    border: 1px solid var(--border-green);
    border-radius: var(--radius-sm);
    padding: 24px;
    text-align: center;
    transition: all 0.3s ease;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(21, 128, 61, 0.1);
  }

  .product-card h4 {
    font-size: 1.1rem;
    margin-bottom: 8px;
  }

  .product-card p {
    font-size: 0.88rem;
    color: #6B7280;
    margin-bottom: 12px;
  }

  .product-price {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--forest);
  }

  /* CONTACT */
  .contact-grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 48px;
    margin-top: 48px;
  }

  .contact-form {
    background: white;
    border: 1px solid var(--border-green);
    border-radius: var(--radius);
    padding: 40px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-group label {
    display: block;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--deep-green);
    margin-bottom: 6px;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 14px 16px;
    border: 1px solid #D1D5DB;
    border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 0.95rem;
    color: var(--deep-green);
    transition: border-color 0.3s ease;
    background: #FAFAFA;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: var(--forest);
    box-shadow: 0 0 0 3px rgba(21, 128, 61, 0.1);
  }

  .form-success {
    text-align: center;
    padding: 40px 20px;
  }

  .form-success p {
    margin-top: 16px;
    color: var(--forest);
    font-weight: 500;
  }

  .contact-info {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .info-card {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    padding: 20px;
    background: var(--mint-bg);
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-green);
  }

  .info-card svg { flex-shrink: 0; color: var(--forest); }

  .info-card h4 {
    font-size: 0.95rem;
    margin-bottom: 4px;
  }

  .info-card p {
    font-size: 0.88rem;
    color: #4B7C5A;
    line-height: 1.6;
  }

  .info-note {
    font-size: 0.85rem;
    font-style: italic;
    color: #6B7280;
    padding: 16px;
    text-align: center;
  }

  /* SCROLL REVEAL */
  :global(.reveal) {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }

  :global(.reveal.visible) {
    opacity: 1;
    transform: translateY(0);
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .intro-grid { grid-template-columns: 1fr; gap: 40px; }
    .oils-grid { grid-template-columns: repeat(2, 1fr); }
    .consult-grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
    .precautions-grid { grid-template-columns: 1fr; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .products-grid { grid-template-columns: 1fr; }
    .contact-grid { grid-template-columns: 1fr; }
  }

  @media (max-width: 768px) {
    .hero-content { padding: 0 16px; }
    .hero h1 { font-size: 2.4rem; }
    .hero-actions { flex-direction: column; align-items: center; }
    .oils-grid { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
  }
</style>
