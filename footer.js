class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #1f2937;
          color: white;
          padding: 3rem 0;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .brand {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        .tagline {
          color: #9ca3af;
          margin-bottom: 2rem;
        }
        .social-links {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .social-link {
          color: #9ca3af;
          transition: color 0.3s;
        }
        .social-link:hover {
          color: white;
        }
        .copyright {
          padding-top: 2rem;
          border-top: 1px solid #374151;
          width: 100%;
          color: #9ca3af;
        }
        @media (min-width: 768px) {
          .footer-content {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
          .brand-info {
            margin-bottom: 0;
          }
        }
      </style>
      <div class="container">
        <div class="footer-content">
          <div class="brand-info">
            <div class="brand">Taco Fiesta</div>
            <div class="tagline">Authentic Mexican Flavors</div>
          </div>
          <div class="social-links">
            <a href="#" class="social-link">
              <i data-feather="facebook"></i>
            </a>
            <a href="#" class="social-link">
              <i data-feather="instagram"></i>
            </a>
            <a href="#" class="social-link">
              <i data-feather="twitter"></i>
            </a>
          </div>
        </div>
        <div class="copyright">
          &copy; 2023 Taco Fiesta. All rights reserved.
        </div>
      </div>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);