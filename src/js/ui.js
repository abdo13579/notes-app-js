import { formatDate } from './utils.js';

export const elements = {
  sidebar: document.getElementById('sidebar'),
  mobileOverlay: document.getElementById('mobile-overlay'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileSearchBtn: document.getElementById('mobile-search-btn'),
  searchInput: document.getElementById('search-input'),
  navItems: document.querySelectorAll('.nav-item'),
  
  notesListPanel: document.getElementById('notes-list-panel'),
  pinnedSection: document.getElementById('pinned-section'),
  pinnedList: document.getElementById('pinned-list'),
  standardSection: document.getElementById('standard-section'),
  standardList: document.getElementById('standard-list'),
  
  noteContentPanel: document.getElementById('note-content-panel'),
  emptyContentState: document.getElementById('empty-content-state'),
  activeNoteContent: document.getElementById('active-note-content'),
  contentTitle: document.getElementById('content-title'),
  contentMeta: document.getElementById('content-meta'),
  contentBody: document.getElementById('content-body'),
  fabAddNote: document.getElementById('fab-add-note'),
  collapseListBtn: document.getElementById('collapse-list-btn'),
  
  addNotePanel: document.getElementById('add-note-panel'),
  addNoteForm: document.getElementById('add-note-form'),
  inputTitle: document.getElementById('input-title'),
  inputAuthor: document.getElementById('input-author'),
  inputContent: document.getElementById('input-content'),
  btnAddNote: document.getElementById('btn-add-note'),
  btnAddPinned: document.getElementById('btn-add-pinned'),
};

export const ui = {
  updateView(activeNav, currentNoteId, isListCollapsed) {
    elements.navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.nav === activeNav);
    });
  
    const isMobile = window.innerWidth <= 900;
  
    if (activeNav === 'home') {
      elements.addNotePanel.classList.add('hidden');
      
      if (isMobile) {
        if (currentNoteId) {
          elements.notesListPanel.classList.add('mobile-hidden');
          elements.noteContentPanel.classList.remove('hidden', 'mobile-hidden');
        } else {
          elements.notesListPanel.classList.remove('mobile-hidden');
          elements.noteContentPanel.classList.add('mobile-hidden');
        }
      } else {
        elements.notesListPanel.classList.remove('hidden', 'mobile-hidden');
        elements.noteContentPanel.classList.remove('hidden', 'mobile-hidden');
        
        if (isListCollapsed) {
          elements.notesListPanel.style.display = 'none';
          elements.collapseListBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
        } else {
          elements.notesListPanel.style.display = 'flex';
          elements.collapseListBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
        }
      }
    } else if (activeNav === 'add') {
      elements.notesListPanel.classList.add('hidden', 'mobile-hidden');
      elements.noteContentPanel.classList.add('hidden', 'mobile-hidden');
      elements.addNotePanel.classList.remove('hidden', 'mobile-hidden');
      
      this.clearAddNoteForm();
    }
  },

  clearAddNoteForm() {
    elements.inputTitle.value = '';
    elements.inputAuthor.value = '';
    elements.inputContent.value = '';
  },

  showNoteContent(note) {
    elements.emptyContentState.style.display = 'none';
    elements.activeNoteContent.style.display = 'block';
    
    elements.contentTitle.textContent = note.title;
    elements.contentMeta.textContent = `${formatDate(note.createdAt)} / By ${note.author}`;
    elements.contentBody.textContent = note.content;
  },

  showEmptyState() {
    elements.emptyContentState.style.display = 'block';
    elements.activeNoteContent.style.display = 'none';
  },

  renderNotesList(notes, currentNoteId, onNoteSelect, onNoteDelete) {
    elements.pinnedList.innerHTML = '';
    elements.standardList.innerHTML = '';
    
    const pinned = notes.filter(n => n.isPinned);
    const standard = notes.filter(n => !n.isPinned);
    
    if (pinned.length > 0) {
      elements.pinnedSection.style.display = 'block';
      pinned.forEach(n => elements.pinnedList.appendChild(this.createNoteElement(n, currentNoteId, onNoteSelect, onNoteDelete)));
    } else {
      elements.pinnedSection.style.display = 'none';
    }
    
    if (standard.length > 0) {
      elements.standardSection.style.display = 'block';
      standard.forEach(n => elements.standardList.appendChild(this.createNoteElement(n, currentNoteId, onNoteSelect, onNoteDelete)));
    } else {
      elements.standardSection.style.display = 'none';
    }
  },

  createNoteElement(note, currentNoteId, onNoteSelect, onNoteDelete) {
    const div = document.createElement('div');
    div.className = `note-item ${note.id === currentNoteId ? 'active' : ''}`;
    div.onclick = () => onNoteSelect(note.id);
    
    div.innerHTML = `
      <div class="note-item-title">${note.title}</div>
      <div class="note-item-preview">${note.content}</div>
      <div class="note-item-footer">
        <span class="note-item-date">${formatDate(note.createdAt)}</span>
        <button class="note-item-delete">Delete</button>
      </div>
    `;
    
    const delBtn = div.querySelector('.note-item-delete');
    delBtn.onclick = (e) => onNoteDelete(note.id, e);
    
    return div;
  },

  toggleMobileMenu() {
    elements.sidebar.classList.toggle('open');
    elements.mobileOverlay.classList.toggle('active');
  },
  
  closeMobileMenu() {
    elements.sidebar.classList.remove('open');
    elements.mobileOverlay.classList.remove('active');
  }
};
