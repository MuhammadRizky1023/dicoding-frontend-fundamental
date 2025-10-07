class NoteItem extends HTMLElement {
  set note(data) {
    this.innerHTML = `
      <div class="note-item">
        <h3>${data.title}</h3>
        <p>${data.body}</p>
        <P>Diarsipkan: ${data.archived}</p>
        <small>Dibuat: ${new Date(data.createdAt).toLocaleString()}</small><br/>
        <button class="delete-btn">Hapus</button>
      </div>
    `;

    this.querySelector(".delete-btn").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("delete-note", {
        detail: { id: data.id },
        bubbles: true
      }));
    });
  }
}
customElements.define("note-item", NoteItem);
