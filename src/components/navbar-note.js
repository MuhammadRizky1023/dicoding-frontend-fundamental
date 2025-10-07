class NavbarNote extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <div class="navbar">
          <h1>Note App</h1>
          <button id="createNote">Buat Catatan</button>
        </div>
      `;
  
      this.querySelector('#createNote').addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('toggle-form', { bubbles: true }));
      });
    }
  }
  
  customElements.define('navbar-note', NavbarNote);
  