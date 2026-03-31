// pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

function NotFoundPage() {
  const { language } = useLanguage();

  const texts = {
    id: {
      title: '404 - Halaman Tidak Ditemukan',
      message: 'Maaf, halaman yang Anda cari tidak tersedia.',
      backHome: 'Kembali ke Beranda',
    },
    en: {
      title: '404 - Page Not Found',
      message: 'Sorry, the page you are looking for does not exist.',
      backHome: 'Back to Home',
    },
  };

  const t = texts[language];

  return (
    <div className="not-found-page">
      <h1>{t.title}</h1>
      <p>{t.message}</p>
      <Link to="/notes">{t.backHome}</Link>
    </div>
  );
}

export default NotFoundPage;