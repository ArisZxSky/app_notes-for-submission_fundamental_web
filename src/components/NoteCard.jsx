import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

function NoteCard({ note, onArchive, onUnarchive, onDelete, isArchived }) {
    const navigate = useNavigate();
    const { language } = useLanguage();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };

        if (language === 'id') {
            return date.toLocaleDateString('id-ID', options);
        }
        return date.toLocaleDateString('en-US', options);
    };

    const texts = {
        id:  {
            archive: 'Arsipkan',
            unarchive: 'Batal Arsip',
            delete: 'Hapus'
        },
        en: {
            archive: 'Archive',
            unarchive: 'Unarchive',
            delete: 'Delete'
        },
    };

    const t = texts[language];

    return (
        <div className="note-card">
            <div className="note-card-header" onClick={() => navigate(`/notes/${note.id}`)}>
                <h3>{note.title}</h3>
                <span className="note-date">{formatDate(note.createdAt)}</span>
            </div>
            <div className="note-card-body">
                <p>{note.body.length > 100 ? `${note.body.substring(0, 100)}...`: note.body}</p>
            </div>
            <div className="note-card-actions">
                {!isArchived ? (
                    <button onClick={() => onArchive(note.id)}>{t.archive}</button>
                ) : (
                    <button onClick={() => onUnarchive(note.id)}>{t.unarchive}</button>
                )}
                <button onClick={() => onDelete(note.id)} className="delete-btn">{t.delete}</button>
            </div>
        </div>
    );
}

export default NoteCard;