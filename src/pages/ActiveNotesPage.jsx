import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import AddNoteForm from '../components/AddNoteForm';
import LoadingIndicator from '../components/LoadingIndicator';
import useNotes from '../hooks/useNotes';
import { useLanguage } from '../contexts/LanguageContext';

function ActiveNotesPage() {
  const { 
    notes, 
    loading, 
    fetchActiveNotes, 
    createNote, 
    archiveNote, 
    deleteNote,
    addInitialNotes 
  } = useNotes();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchKeyword, setSearchKeyword] = useState(searchParams.get('search') || '');
  const { language } = useLanguage();

  useEffect(() => {
    const loadNotes = async () => {
      await fetchActiveNotes();
      await addInitialNotes();
    };
    loadNotes();
  }, [fetchActiveNotes, addInitialNotes]);

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword);
    if (keyword) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const handleCreateNote = async (title, body) => {
    const result = await createNote(title, body);
    return result.success;
  };

  const handleArchive = async (noteId) => {
    await archiveNote(noteId);
  };

  const handleDelete = async (noteId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      await deleteNote(noteId);
    }
  };

  const texts = {
    id: {
      title: 'Catatan Aktif',
      empty: 'Tidak ada catatan',
    },
    en: {
      title: 'Active Notes',
      empty: 'No notes',
    },
  };

  const t = texts[language];

  return (
    <div className="notes-page">
      <Navbar />
      <div className="notes-container">
        <h1>{t.title}</h1>
        <SearchBar onSearch={handleSearch} initialValue={searchKeyword} />
        <AddNoteForm onCreateNote={handleCreateNote} loading={loading} />
        
        {loading && <LoadingIndicator />}
        
        {!loading && (
          <div className="notes-list">
            {filteredNotes.length === 0 ? (
              <p className="empty-notes">{t.empty}</p>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onArchive={handleArchive}
                  onDelete={handleDelete}
                  isArchived={false}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ActiveNotesPage;