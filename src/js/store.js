import { nanoid } from 'nanoid';

const STORAGE_KEY = 'almdrasa-notes-data';

const initialData = [
  { 
    id: nanoid(), 
    title: 'Light & Bright in Brooklyn', 
    author: 'Yousef', 
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at arcu dui. Lorem ipsum dolor sit amet, consectetur adipiscing elit.', 
    isPinned: true, 
    createdAt: 1612742400000 
  },
  { 
    id: nanoid(), 
    title: 'Business Partners Work at Modern Office', 
    author: 'Yousef', 
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at arcu dui. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at arcu dui. Lorem ipsum dolor sit amet, consectetur adipiscing elit.', 
    isPinned: false, 
    createdAt: 1612742400000 
  },
  { 
    id: nanoid(), 
    title: 'Light & Bright in Brooklyn', 
    author: 'Yousef', 
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at arcu dui.', 
    isPinned: false, 
    createdAt: 1612742400000 
  }
];

export const store = {
  notes: [],
  currentNoteId: null,
  activeNav: 'home',

  init() {
    let data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!data || data.length === 0) {
      data = initialData;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    this.notes = data;
  },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes));
  },

  addNote({ title, author, content, isPinned }) {
    const newNote = {
      id: nanoid(),
      title,
      author,
      content,
      isPinned,
      createdAt: Date.now()
    };
    this.notes.unshift(newNote);
    this.save();
    return newNote;
  },

  deleteNote(id) {
    this.notes = this.notes.filter(n => n.id !== id);
    this.save();
  },

  getNote(id) {
    return this.notes.find(n => n.id === id);
  },

  getFilteredNotes(query = '') {
    const q = query.toLowerCase().trim();
    return this.notes.filter(n => 
      n.title.toLowerCase().includes(q) || 
      n.content.toLowerCase().includes(q)
    );
  }
};
