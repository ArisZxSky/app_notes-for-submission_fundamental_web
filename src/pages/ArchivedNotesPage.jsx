// pages/ArchivedNotesPage.jsx
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import useNotes from '../hooks/useNotes';
import { useLanguage } from '../contexts/LanguageContext';

function ArchivedNotesPage() {
  const { archivedNotes, loading, fetchArchivedNotes, unarchiveNote, deleteNote } = useNotes();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchKeyword, setSearchKeyword] = useState(searchParams.get('search') || '');
  const { language } = useLanguage();

  useEffect(() => {
    fetchArchivedNotes();
  }, [fetchArchivedNotes]);

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword);
    if (keyword) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  const filteredNotes = archivedNotes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const handleUnarchive = async (noteId) => {
    await unarchiveNote(noteId);
  };

  const handleDelete = async (noteId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      await deleteNote(noteId);
    }
  };

  const texts = {
    id: {
      title: 'Catatan Arsip',
      empty: 'Tidak ada catatan',
    },
    en: {
      title: 'Archived Notes',
      empty: 'No archived notes',
    },
  };

  const t = texts[language];

  return (
    <div className="notes-page">
      <Navbar />
      <div className="notes-container">
        <h1>{t.title}</h1>
        <SearchBar onSearch={handleSearch} initialValue={searchKeyword} />
        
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
                  onUnarchive={handleUnarchive}
                  onDelete={handleDelete}
                  isArchived={true}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ArchivedNotesPage;