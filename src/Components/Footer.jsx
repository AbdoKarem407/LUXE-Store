
import "./Footer.css";

const css = `
:root {
  --neutral--white: #ffffff;
  --brand--blue: #2ec392;
  --brand--blue-darker: #183d32;
  --_theme---text--alternate: var(--neutral--white);
  --font-family--body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --_typography---font-size--small: 0.875rem;
  --_typography---font-size--medium: 1.25rem;
  --_layout---spacing--xtiny: 0.5rem;
  --_layout---spacing--tiny: 0.75rem;
  --_layout---spacing--xsmall: 1.25rem;
  --_layout---spacing--small: 1.5rem;
  --_layout---spacing--medium: 2rem;
  --_layout---spacing--xlarge: 4rem;
  --_layout---spacing--global-padding: 2.5rem;
  --_layout---section-padding--medium: 5rem;
  --_sizes---container--large: 80rem;
  --_sizes---border-radius--medium: 0.5rem;
}
@media screen and (max-width: 991px) {
  :root {
    --_layout---spacing--medium: 1.5rem;
    --_layout---spacing--xlarge: 3rem;
    --_layout---section-padding--medium: 4rem;
  }
}
@media screen and (max-width: 767px) {
  :root {
    --_layout---spacing--medium: 1.25rem;
    --_layout---spacing--xlarge: 2rem;
    --_layout---spacing--global-padding: 1rem;
    --_layout---section-padding--medium: 3rem;
  }
}

:where(.k2-footer-v1_component, .k2-footer-v1_component *, .k2-footer-v1_component *::before, .k2-footer-v1_component *::after) { box-sizing: border-box; }
:where(.k2-footer-v1_component) { font-family: var(--font-family--body); line-height: 1.5; -webkit-font-smoothing: antialiased; }
:where(.k2-footer-v1_component) :where(h1, h2, h3, h4, h5, h6, p) { margin-top: 0; margin-bottom: 0; }
:where(.k2-footer-v1_component) :where(a) { color: inherit; }
:where(.k2-footer-v1_component) :where(svg) { max-width: 100%; vertical-align: middle; display: inline-block; }

.padding-global { padding-left: var(--_layout---spacing--global-padding); padding-right: var(--_layout---spacing--global-padding); }
.container-large { width: 100%; max-width: var(--_sizes---container--large); margin-left: auto; margin-right: auto; }
.padding-section-medium { padding-top: var(--_layout---section-padding--medium); padding-bottom: var(--_layout---section-padding--medium); }
.text-size-small { font-size: var(--_typography---font-size--small); margin-top: 0; margin-bottom: 0; }
.text-weight-semibold { font-weight: 600; }
.text-color-alternate { color: var(--_theme---text--alternate); }
.k2-footer-v1_component { background-color: var(--brand--blue-darker); color: var(--neutral--white); }
.k2-footer-v1_main-wrap { display: flex; flex-direction: column; gap: var(--_layout---spacing--xlarge); }
.k2-footer-v1_top { display: grid; grid-template-columns: 1fr 1.6fr; gap: var(--_layout---spacing--xlarge); }
.k2-footer-v1_brand { display: flex; flex-direction: column; align-items: flex-start; gap: var(--_layout---spacing--xsmall); }
.k2-footer-v1_logo-link { display: flex; align-items: center; gap: var(--_layout---spacing--xtiny); color: var(--neutral--white); text-decoration: none; }
.k2-footer-v1_logo-mark { width: 1.75rem; height: 1.75rem; border-radius: var(--_sizes---border-radius--medium); background-image: linear-gradient(135deg, var(--brand--blue), #7b5cff); }
.k2-footer-v1_logo-text { font-size: var(--_typography---font-size--medium); font-weight: 700; }
.k2-footer-v1_blurb { opacity: 0.7; }
.k2-footer-v1_columns { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--_layout---spacing--medium); }
.k2-footer-v1_column { display: flex; flex-direction: column; align-items: flex-start; gap: var(--_layout---spacing--tiny); }
.k2-footer-v1_link { color: rgba(255, 255, 255, 0.7); text-decoration: none; }
.k2-footer-v1_link:hover { color: var(--neutral--white); }
.k2-footer-v1_link.is-small { font-size: var(--_typography---font-size--small); }
.k2-footer-v1_bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--_layout---spacing--small); padding-top: var(--_layout---spacing--medium); border-top: 1px solid rgba(255, 255, 255, 0.15); }
.k2-footer-v1_muted { color: rgba(255, 255, 255, 0.6); }
.k2-footer-v1_legal { display: flex; gap: var(--_layout---spacing--small); }
.k2-footer-v1_social { display: flex; gap: var(--_layout---spacing--xtiny); }
.k2-footer-v1_social-link { display: flex; justify-content: center; align-items: center; width: 2.5rem; height: 2.5rem; padding: 0.625rem; border-radius: 100vw; background-color: rgba(255, 255, 255, 0.08); color: var(--neutral--white); }
.k2-footer-v1_social-link:hover { background-color: var(--brand--blue); }
@media screen and (max-width: 991px) {
  .k2-footer-v1_top { grid-template-columns: 1fr; }
}
@media screen and (max-width: 479px) {
  .k2-footer-v1_columns { grid-template-columns: 1fr 1fr; }
  .k2-footer-v1_bottom { flex-direction: column; align-items: flex-start; }
}
`;

/** Footer 1 · free component from k2-web.com */
export default function Footer() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <footer id="Contact" className="k2-footer-v1_component">
        <div className="padding-global padding-section-medium">
          <div className="container-large">
            <div className="k2-footer-v1_main-wrap">
              <div className="k2-footer-v1_top">
                <div className="k2-footer-v1_brand">
                  <a href="#" className="k2-footer-v1_logo-link">
                    <div>   
     <img
    style={{ width: "60px" }}
    className="luxe-image"
    src={`${import.meta.env.BASE_URL}image.svg`}
    alt="LUXE Logo"
  /></div>
                    <div style={{fontSize:'35px'}} className="k2-footer-v1_logo-text">LUXE</div>
                  </a>
                  <p className="k2-footer-v1_blurb text-color-alternate">We help teams launch fast, beautiful websites with Webflow.</p>
                </div>
                <div className="k2-footer-v1_columns">
                  <div className="k2-footer-v1_column">
                    <div className="text-weight-semibold">Product</div>
                    <a href="#" className="k2-footer-v1_link">Features</a>
                    <a href="#" className="k2-footer-v1_link">Pricing</a>
                    <a href="#" className="k2-footer-v1_link">Integrations</a>
                    <a href="#" className="k2-footer-v1_link">Changelog</a>
                  </div>
                  <div className="k2-footer-v1_column">
                    <div className="text-weight-semibold">Company</div>
                    <a href="#" className="k2-footer-v1_link">About</a>
                    <a href="#" className="k2-footer-v1_link">Careers</a>
                    <a href="#" className="k2-footer-v1_link">Blog</a>
                    <a href="#" className="k2-footer-v1_link">Contact</a>
                  </div>
                  <div className="k2-footer-v1_column">
                    <div className="text-weight-semibold">Resources</div>
                    <a href="#" className="k2-footer-v1_link">Docs</a>
                    <a href="#" className="k2-footer-v1_link">Templates</a>
                    <a href="#" className="k2-footer-v1_link">Community</a>
                    <a href="#" className="k2-footer-v1_link">Help centre</a>
                  </div>
                </div>
              </div>
              <div className="k2-footer-v1_bottom">
                <div className="k2-footer-v1_muted text-size-small">© 2026 Brandly. All rights reserved.</div>
                <div className="k2-footer-v1_legal">
                  <a href="#" className="k2-footer-v1_link is-small">Privacy</a>
                  <a href="#" className="k2-footer-v1_link is-small">Terms</a>
                  <a href="#" className="k2-footer-v1_link is-small">Cookies</a>
                </div>
                <div className="k2-footer-v1_social">
                  <a href="#" className="k2-footer-v1_social-link" aria-label="X"><svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" /></svg></a>
                  <a href="#" className="k2-footer-v1_social-link" aria-label="LinkedIn"><svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9z" /></svg></a>
                  <a href="#" className="k2-footer-v1_social-link" aria-label="Instagram"><svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}