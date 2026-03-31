import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingIndicator from '../components/LoadingIndicator';
import useNotes from '../hooks/useNotes';
import { useLanguage } from '../contexts/LanguageContext';

function DetailNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getNoteById, deleteNote, archiveNote, unarchiveNote, loading } = useNotes();
  const [note, setNote] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    const fetchNote = async () => {
      setIsLoading(true);
      const result = await getNoteById(id);
      if (result.success) {
        setNote(result.note);
      } else {
        setError(result.error);
      }
      setIsLoading(false);
    };
    
    fetchNote();
  }, [id, getNoteById]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    
    if (language === 'id') {
      return date.toLocaleDateString('id-ID', options);
    }
    return date.toLocaleDateString('en-US', options);
  };

  const handleDelete = async () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      const result = await deleteNote(id);
      if (result.success) {
        navigate('/notes');
      }
    }
  };

  const handleArchive = async () => {
    let result;
    if (note.archived) {
      result = await unarchiveNote(id);
    } else {
      result = await archiveNote(id);
    }
    if (result.success) {
      navigate('/notes');
    }
  };

  const texts = {
    id: {
      back: 'Kembali',
      delete: 'Hapus',
      archive: 'Arsipkan',
      unarchive: 'Batal Arsip',
      noteNotFound: 'Catatan tidak ditemukan',
    },
    en: {
      back: 'Back',
      delete: 'Delete',
      archive: 'Archive',
      unarchive: 'Unarchive',
      noteNotFound: 'Note not found',
    },
  };

  const t = texts[language];

  if (isLoading || loading) {
    return (
      <>
        <Navbar />
        <LoadingIndicator />
      </>
    );
  }

  if (error || !note) {
    return (
      <>
        <Navbar />
        <div className="detail-page">
          <p>{t.noteNotFound}</p>
          <button onClick={() => navigate('/notes')}>{t.back}</button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="detail-page">
        <div className="detail-header">
          <button onClick={() => navigate('/notes')}>{t.back}</button>
          <div className="detail-actions">
            <button onClick={handleArchive}>
              {note.archived ? t.unarchive : t.archive}
            </button>
            <button onClick={handleDelete} className="delete-btn">{t.delete}</button>
          </div>
        </div>
        <h1>{note.title}</h1>
        <div className="detail-date">{formatDate(note.createdAt)}</div>
        <div className="detail-body">{note.body}</div>
      </div>
    </>
  );
}

export default DetailNotePage;