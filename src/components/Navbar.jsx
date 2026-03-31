import { Link, useNavigate } from 'react-router-dom';
import useAuth  from '../hooks/useAuth';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

function Navbar() {
    const { user, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const { language, toggleLanguage } = useLanguage();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const texts = {
        id: {
            activeNotes: 'Catatan Aktif',
            archivedNotes: 'Catatan Arsip',
            logout: 'Logout',
            darkMode: 'Mode Gelap',
            lightMode: 'Mode Terang',
            language: 'Bahasa',
        },
        en: {
            activeNotes: 'Active Notes',
            archivedNotes: 'Archived Notes',
            logout: 'Logout',
            darkMode: 'Dark Mode',
            lightMode: 'Light mode',
            language: 'Language',
        },
    };

    const t = texts[language];

    return (
        <nav className='navbar'>
            <div className='navbar-brand'>
                <Link to="/notes">Aplikasi Catatan</Link>
            </div>

            <div className='navbar-user'>
                {user && <span>Halo, {user.name}!</span>}
            </div>

            <div className='navbar-links'>
                <Link to="/notes">{t.activeNotes}</Link>
                <Link to="/notes/archived">{t.archivedNotes}</Link>
            </div>

            <div className='navbar-actions'>
                <button onClick={toggleTheme}>
                    {isDarkMode ? t.lightMode : t.darkMode}
                </button>
                <button onClick={toggleLanguage}>
                    {t.language}: {language === 'id' ? 'EN' : 'ID'}
                </button>
                <button onClick={handleLogout}>{t.logout}</button>
            </div>
        </nav>
    );
}

export default Navbar;