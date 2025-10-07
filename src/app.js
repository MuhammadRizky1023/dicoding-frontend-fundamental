import "./styles/style.css";
import "./components/navbar-note.js";
import "./components/note-form.js";
import "./components/note-item.js";
import { RelaseLoading, BlockLoading } from "./components/loading-indicator.js";

const API_URL = "https://notes-api.dicoding.dev/v2/notes";
const listNote = document.querySelector("#listContent");
const formElement = document.querySelector("note-form");
const form = formElement.shadowRoot.querySelector("#noteForm");
const titleInput = formElement.shadowRoot.querySelector("#noteTitle");
const bodyInput = formElement.shadowRoot.querySelector("#noteBody");
const archivedCheckbox = formElement.shadowRoot.querySelector('#noteArchived')


const getNotes = async () => {
  try {
    const response = await fetch(API_URL);
    const result = await response.json();
    console.log("🔍 Hasil fetch:", result);
    return result.data;
  } catch (error) {
    console.error("Gagal fetch notes:", error);
    return [];
  }
};

const getArchived =  async () =>{
  try {
    const response = await fetch(`${API_URL}/archived`);
    const result = await response.json();
    console.log("🔍 Hasil fetch:", result);
    return result.data;
  } catch (error) {
    console.error("Gagal fetch notes:", error);
    return [];
  }
}

const renderNotes = async () => {
  RelaseLoading();
  const activeNotes = await getNotes();
  const archivedNotes = await getArchived();

  BlockLoading();

  const allNotes = [...activeNotes, ...archivedNotes]; 
  

  
  listNote.innerHTML = "";


  allNotes.forEach(note => {
    const itemNote = document.createElement("note-item");
    itemNote.note = note;
    listNote.appendChild(itemNote);
  });
};


form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();
  const archived = archivedCheckbox.checked;

  if (title && body) {
    RelaseLoading();
    try {

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const result = await res.json();
      console.log("Respon tambah note:", result);


      if (archived && result.data?.id) {
        await fetch(`${API_URL}/${result.data.id}/archive`, {
          method: "POST"
        });
      }

      await renderNotes();
      form.reset();
      formElement.classList.add("hidden");
    } catch (error) {
      console.error("Gagal menambahkan note:", error);
    } finally {
      BlockLoading();
    }
  }
});



document.addEventListener("delete-note", async (e) => {
  const { id } = e.detail;
  RelaseLoading();
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await renderNotes();
  } catch (error) {
    console.error("Gagal hapus note:", error);
  } finally {
    BlockLoading();
  }
});


document.addEventListener("toggle-form", () => {
  formElement.classList.toggle("hidden");
});

renderNotes();
