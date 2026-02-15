import { w as head, x as attr_class, y as attr, z as ensure_array_like } from "../../chunks/index.js";
import { k as escape_html } from "../../chunks/context.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    let scrolled = false;
    let mobileMenuOpen = false;
    const navLinks = [
      { href: "#aromatherapie", label: "L'Aromathérapie" },
      { href: "#huiles", label: "Huiles Essentielles" },
      { href: "#consultations", label: "Consultations" },
      { href: "#precautions", label: "Précautions" },
      { href: "#temoignages", label: "Témoignages" },
      { href: "#tarifs", label: "Tarifs" },
      { href: "#contact", label: "Contact" }
    ];
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Hélène Rousseau — Aromathérapeute &amp; Herboriste | Montpellier</title>`);
      });
    });
    $$renderer2.push(`<nav${attr_class("nav svelte-12qhfyh", void 0, { "scrolled": scrolled })}><div class="nav-inner svelte-12qhfyh"><a href="/" class="nav-logo svelte-12qhfyh"><span class="logo-leaf svelte-12qhfyh">🌿</span> <span class="logo-text">Hélène Rousseau</span></a> <button class="mobile-toggle svelte-12qhfyh" aria-label="Menu"${attr("aria-expanded", mobileMenuOpen)}><span${attr_class("toggle-bar svelte-12qhfyh", void 0, { "open": mobileMenuOpen })}></span> <span${attr_class("toggle-bar svelte-12qhfyh", void 0, { "open": mobileMenuOpen })}></span> <span${attr_class("toggle-bar svelte-12qhfyh", void 0, { "open": mobileMenuOpen })}></span></button> <div${attr_class("nav-links svelte-12qhfyh", void 0, { "open": mobileMenuOpen })}><!--[-->`);
    const each_array = ensure_array_like(navLinks);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<a${attr("href", link.href)} class="nav-link svelte-12qhfyh">${escape_html(link.label)}</a>`);
    }
    $$renderer2.push(`<!--]--> <a href="#contact" class="nav-cta svelte-12qhfyh">Prendre RDV</a></div></div></nav> <main>`);
    children($$renderer2);
    $$renderer2.push(`<!----></main> <footer class="footer svelte-12qhfyh"><div class="footer-inner svelte-12qhfyh"><div class="footer-grid svelte-12qhfyh"><div class="footer-col svelte-12qhfyh"><div class="footer-logo svelte-12qhfyh"><span class="logo-leaf svelte-12qhfyh">🌿</span> <span>Hélène Rousseau</span></div> <p class="footer-desc svelte-12qhfyh">Aromathérapeute et herboriste diplômée, accompagnant votre bien-être par les trésors de la nature depuis plus de 11 ans.</p></div> <div class="footer-col svelte-12qhfyh"><h4 class="svelte-12qhfyh">Navigation</h4> <a href="#aromatherapie" class="svelte-12qhfyh">L'Aromathérapie</a> <a href="#huiles" class="svelte-12qhfyh">Huiles Essentielles</a> <a href="#consultations" class="svelte-12qhfyh">Consultations</a> <a href="#tarifs" class="svelte-12qhfyh">Tarifs</a></div> <div class="footer-col svelte-12qhfyh"><h4 class="svelte-12qhfyh">Contact</h4> <p class="svelte-12qhfyh">7 Rue de l'Ancien Courrier</p> <p class="svelte-12qhfyh">34000 Montpellier</p></div> <div class="footer-col svelte-12qhfyh"><h4 class="svelte-12qhfyh">Horaires</h4> <p class="svelte-12qhfyh">Lundi - Vendredi : 9h - 19h</p> <p class="svelte-12qhfyh">Samedi : 9h - 13h</p> <p class="svelte-12qhfyh">Sur rendez-vous uniquement</p></div></div> <div class="footer-bottom svelte-12qhfyh"><p class="svelte-12qhfyh">© 2026 Hélène Rousseau — Aromathérapeute. Tous droits réservés.</p> <p class="footer-legal svelte-12qhfyh">Les huiles essentielles ne remplacent pas un traitement médical. Consultez votre médecin.</p> <p class="footer-credit svelte-12qhfyh">Site créé par <a href="https://mindzy.me" target="_blank" rel="noopener noreferrer" class="svelte-12qhfyh">Mindzy</a></p> <a href="mailto:contact@mindzy.me" style="position:absolute;left:-9999px;opacity:0;pointer-events:none;" aria-hidden="true" tabindex="-1">contact@mindzy.me</a></div></div></footer>`);
  });
}
export {
  _layout as default
};
