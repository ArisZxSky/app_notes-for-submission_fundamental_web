import { useState, useCallback } from 'react';
import { getToken } from '../utils/storage';
import initialNotes from '../utils/initialData';

const API_URL = 'https://notes-api.dicoding.dev/v1';

function useNotes() {
  const [notes, setNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getAuthHeaders = () => {
    const token = getToken();
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  };

  const fetchActiveNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes`, {
        headers: getAuthHeaders(),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setNotes(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchArchivedNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes/archived`, {
        headers: getAuthHeaders(),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setArchivedNotes(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = useCallback(async (title, body) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ title, body }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        await fetchActiveNotes();
        return { success: true, note: data.data };
      } else {
        setError(data.message);
        return { success: false, error: data.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchActiveNotes]);

  const deleteNote = useCallback(async (noteId) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes/${noteId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      
      if (response.ok) {
        await Promise.all([fetchActiveNotes(), fetchArchivedNotes()]);
        return { success: true };
      } else {
        const data = await response.json();
        setError(data.message);
        return { success: false, error: data.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchActiveNotes, fetchArchivedNotes]);

  const archiveNote = useCallback(async (noteId) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes/${noteId}/archive`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      
      if (response.ok) {
        await Promise.all([fetchActiveNotes(), fetchArchivedNotes()]);
        return { success: true };
      } else {
        const data = await response.json();
        setError(data.message);
        return { success: false, error: data.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchActiveNotes, fetchArchivedNotes]);

  const unarchiveNote = useCallback(async (noteId) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes/${noteId}/unarchive`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      
      if (response.ok) {
        await Promise.all([fetchActiveNotes(), fetchArchivedNotes()]);
        return { success: true };
      } else {
        const data = await response.json();
        setError(data.message);
        return { success: false, error: data.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [fetchActiveNotes, fetchArchivedNotes]);

  const getNoteById = useCallback(async (noteId) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/notes/${noteId}`, {
        headers: getAuthHeaders(),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return { success: true, note: data.data };
      } else {
        setError(data.message);
        return { success: false, error: data.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const addInitialNotes = useCallback(async () => {
    const hasInitialized = localStorage.getItem('initialNotesAdded');
    if (hasInitialized) {
      return;
    }

    try {
      for (const note of initialNotes) {
        await fetch(`${API_URL}/notes`, {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({ title: note.title, body: note.body }),
        });

        if (note.archived) {
          const response = await fetch(`${API_URL}/notes`, {
            headers: getAuthHeaders(),
          });
          const data = await response.json();
          const newNote = data.data.find(n => n.title === note.title);
          if (newNote) {
            await fetch(`${API_URL}/notes/${newNote.id}/archive`, {
              method: 'POST',
              headers: getAuthHeaders(),
            });
          }
        }
      }
      
      localStorage.setItem('initialNotesAdded', 'true');
      
      await fetchActiveNotes();
      await fetchArchivedNotes();
    } catch (err) {
      console.error('Error adding initial notes:', err);
    }
  }, [fetchActiveNotes, fetchArchivedNotes]);

  return {
    notes,
    archivedNotes,
    loading,
    error,
    fetchActiveNotes,
    fetchArchivedNotes,
    createNote,
    deleteNote,
    archiveNote,
    unarchiveNote,
    getNoteById,
    addInitialNotes,
  };
}

export default useNotes;