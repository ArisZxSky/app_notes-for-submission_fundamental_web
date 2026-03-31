// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ActiveNotesPage from './pages/ActiveNotesPage';
import ArchivedNotesPage from './pages/ArchivedNotesPage';
import DetailNotePage from './pages/DetailNotePage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/notes"
          element={
            <PrivateRoute>
              <ActiveNotesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/notes/archived"
          element={
            <PrivateRoute>
              <ArchivedNotesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/notes/:id"
          element={
            <PrivateRoute>
              <DetailNotePage />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/notes" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;