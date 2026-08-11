import { store } from './src/js/store.js';
import { ui, elements } from './src/js/ui.js';

let isListCollapsed = false;

function init() {
  store.init();
  setupEventListeners();
  
  if (store.notes.length > 0) {
    selectNote(store.notes[0].id);
  } else {
    showEmptyState();
  }
  
  ui.updateView(store.activeNav, store.currentNoteId, isListCollapsed);
}

function setNav(nav) {
  store.activeNav = nav;
  if (nav === 'home' && window.innerWidth <= 900) {
    store.currentNoteId = null; // go back to list on mobile
  }
  ui.updateView(store.activeNav, store.currentNoteId, isListCollapsed);
  ui.closeMobileMenu();
}

function selectNote(id) {
  store.currentNoteId = id;
  const note = store.getNote(id);
  
  if (!note) {
    showEmptyState();
    return;
  }
  
  ui.showNoteContent(note);
  renderList();
  ui.updateView(store.activeNav, store.currentNoteId, isListCollapsed);
}

function showEmptyState() {
  store.currentNoteId = null;
  ui.showEmptyState();
  renderList();
}

function createNote(isPinned) {
  const title = elements.inputTitle.value.trim();
  const author = elements.inputAuthor.value.trim();
  const content = elements.inputContent.value.trim();
  
  if (!title || !author || !content) {
    alert('Please fill out all fields.');
    return;
  }
  
  const newNote = store.addNote({ title, author, content, isPinned });
  
  setNav('home');
  selectNote(newNote.id);
}

function deleteNote(id, e) {
  e.stopPropagation();
  store.deleteNote(id);
  
  if (store.currentNoteId === id) {
    if (store.notes.length > 0) {
      selectNote(store.notes[0].id);
    } else {
      showEmptyState();
    }
  } else {
    renderList();
  }
}

function renderList() {
  const filteredNotes = store.getFilteredNotes(elements.searchInput.value);
  ui.renderNotesList(filteredNotes, store.currentNoteId, selectNote, deleteNote);
}

function setupEventListeners() {
  // Mobile Menu
  elements.mobileMenuBtn.onclick = ui.toggleMobileMenu;
  elements.mobileOverlay.onclick = ui.closeMobileMenu;
  elements.mobileSearchBtn.onclick = () => {
    ui.toggleMobileMenu();
    setTimeout(() => elements.searchInput.focus(), 300);
  };
  
  // Navigation
  elements.navItems.forEach(item => {
    item.onclick = () => setNav(item.dataset.nav);
  });
  
  // Search
  elements.searchInput.oninput = () => {
    setNav('home'); 
    renderList();
  };
  
  // Add Note Form
  elements.btnAddNote.onclick = () => createNote(false);
  elements.btnAddPinned.onclick = () => createNote(true);
  
  // Floating Action Button
  elements.fabAddNote.onclick = () => setNav('add');
  
  // List Collapse Button
  elements.collapseListBtn.onclick = () => {
    isListCollapsed = !isListCollapsed;
    ui.updateView(store.activeNav, store.currentNoteId, isListCollapsed);
  };
  
  // Window Resize
  window.addEventListener('resize', () => {
    ui.updateView(store.activeNav, store.currentNoteId, isListCollapsed);
  });
}

init();
