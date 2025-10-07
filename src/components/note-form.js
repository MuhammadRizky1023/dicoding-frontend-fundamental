class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        form {
          display: flex;
          flex-direction: column;
          margin-bottom: 1rem;
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
        }

        form input, form textarea {
          margin-bottom: 0.5rem;
          padding: 0.5rem;
          font-size: 1rem;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        form label {
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        form button {
          padding: 0.5rem;
          background: #4c8bf5;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: background 0.2s;
        }

        form button:hover {
          background: #3a73d9;
        }
      </style>

      <form id="noteForm">
        <input type="text" id="noteTitle" placeholder="Judul Catatan" required />
        <textarea id="noteBody" placeholder="Isi Catatan" required></textarea>

        <label>
          <input type="checkbox" id="noteArchived" />
          Arsipkan catatan ini
        </label>

        <button type="submit">Simpan</button>
      </form>
    `;
  }
}

customElements.define("note-form", NoteForm);
