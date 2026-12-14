import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import { StudyHubProvider, useStudyHub } from './context/StudyHubContext';
import AboutPage from './pages/AboutPage';
import AccountPage from './pages/AccountPage';
import AuthPage from './pages/AuthPage';
import CalendarPage from './pages/CalendarPage';
import ContactPage from './pages/ContactPage';
import DashboardPage from './pages/DashboardPage';
import DisciplinesPage from './pages/DisciplinesPage';
import ProgressPage from './pages/ProgressPage';
import TasksPage from './pages/TasksPage';
import TermsPage from './pages/TermsPage';

function ProtectedRoute({ children }) {
  const { currentUser } = useStudyHub();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function PublicOnlyRoute({ children }) {
  const { currentUser } = useStudyHub();
  if (currentUser) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <AuthPage initialMode="login" />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/cadastro"
        element={
          <PublicOnlyRoute>
            <AuthPage initialMode="register" />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="disciplinas" element={<DisciplinesPage />} />
        <Route path="tarefas" element={<TasksPage />} />
        <Route path="calendario" element={<CalendarPage />} />
        <Route path="progresso" element={<ProgressPage />} />
        <Route path="conta" element={<AccountPage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="termos" element={<TermsPage />} />
        <Route path="contato" element={<ContactPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <StudyHubProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StudyHubProvider>
  );
}
