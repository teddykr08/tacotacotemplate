class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          background-color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 4rem;
        }
        .brand {
          font-size: 1.5rem;
          font-weight: bold;
          color: #e67e22;
          text-decoration: none;
        }
        .nav-links {
          display: none;
        }
        .nav-link {
          color: #4b5563;
          text-decoration: none;
          margin-left: 2rem;
          transition: color 0.3s;
        }
        .nav-link:hover {
          color: #e67e22;
        }
        .menu-button {
          background: none;
          border: none;
          cursor: pointer;
          display: block;
        }
        @media (min-width: 768px) {
          .nav-links {
            display: flex;
          }
          .menu-button {
            display: none;
          }
        }
      </style>
      <div class="container">
        <a href="#" class="brand">Taco Fiesta</a>
        <div class="nav-links">
          <a href="#home" class="nav-link">Home</a>
          <a href="#about" class="nav-link">About</a>
          <a href="#gallery" class="nav-link">Gallery</a>
          <a href="#menu" class="nav-link">Menu</a>
          <a href="#contact" class="nav-link">Contact</a>
        </div>
        <button class="menu-button">
          <i data-feather="menu"></i>
        </button>
      </div>
    `;
  }
}

customElements.define('custom-navbar', CustomNavbar);