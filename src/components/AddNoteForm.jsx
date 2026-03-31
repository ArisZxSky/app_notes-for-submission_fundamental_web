import { useState } from 'react';
import useInput from '../hooks/useInput';
import { useLanguage } from '../contexts/LanguageContext';

function AddNoteForm({ onCreateNote, loading }) {
    const [title, onTitleChange, setTitle] = useInput('');
    const [body, onBodyChange, setBody] = useInput('');
    const [isOpen, setIsOpen] = useState(false);
    const { language } = useLanguage();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;

        const success = await onCreateNote(title, body);
        if (success) {
            setTitle('');
            setBody('');
            setIsOpen(false);
        }
    };

    const texts = {
        id: {
            addNote: '+ Tambah Catatan',
            title: 'Judul',
            body: 'Isi Catatan',
            save: 'Simpan',
            cancel: 'Batal',
        },
        en: {
            addNote: 'Add Note',
            title: 'Title',
            body: 'Body',
            save: 'Save',
            cancel: 'Cancel'
        },
    };

    const t = texts[language];

    if (!isOpen) {
        return (
            <button className='add-note-btn' onClick={() => setIsOpen(true)}>
                {t.addNote}
            </button>
        );
    }

    return (
        <form className='add-note-form' onSubmit={handleSubmit}>
            <input type="text" placeholder={t.title} value={title} onChange={onTitleChange} required />
            <textarea placeholder={t.body} value={body} onChange={onBodyChange} rows={4} required />
            <div className='form-actions'>
                <button type='submit' disabled={loading}>
                    {loading ? '...' : t.save}
                </button>
                <button type='button' onClick={() => setIsOpen(false)}>
                    {t.cancel}
                </button>
            </div>
        </form>
    );
}

export default AddNoteForm;