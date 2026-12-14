import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart2,
  BookOpen,
  Calendar,
  CheckSquare,
  FileText,
  Home,
  Info,
  LogOut,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';
import Toast from './Toast';

function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'US';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AppLayout() {
  const { currentUser, disciplines, tasks, logout } = useStudyHub();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const pendingTasksCount = tasks.filter(
    (task) => task.status !== 'Concluída'
  ).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <NavLink to="/" className="sidebar-brand" onClick={closeSidebar}>
          <img
            src="/img/favicon.svg"
            alt="StudyHub"
            className="sidebar-brand-icon"
          />
          <div>
            <div className="sidebar-brand-title">StudyHub</div>
            <div className="sidebar-brand-sub">Organizador de Estudos</div>
          </div>
        </NavLink>

        <nav className="sidebar-nav" aria-label="Menu principal">
          <NavLink
            to="/"
            end
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Home size={17} />
            <span>Início</span>
          </NavLink>

          <NavLink
            to="/disciplinas"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <BookOpen size={17} />
            <span>Disciplinas</span>
            <span className="nav-item-badge">{disciplines.length}</span>
          </NavLink>

          <NavLink
            to="/tarefas"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <CheckSquare size={17} />
            <span>Tarefas</span>
            <span className="nav-item-badge">{pendingTasksCount}</span>
          </NavLink>

          <NavLink
            to="/calendario"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Calendar size={17} />
            <span>Calendário</span>
          </NavLink>

          <NavLink
            to="/progresso"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <BarChart2 size={17} />
            <span>Progresso</span>
          </NavLink>

          <div className="sidebar-section-label">Institucional</div>

          <NavLink
            to="/sobre"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Info size={17} />
            <span>Sobre o StudyHub</span>
          </NavLink>

          <NavLink
            to="/termos"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <FileText size={17} />
            <span>Termos de Uso</span>
          </NavLink>

          <NavLink
            to="/contato"
            onClick={closeSidebar}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Mail size={17} />
            <span>Contato</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <NavLink
            to="/conta"
            onClick={closeSidebar}
            className="sidebar-user-link"
          >
            <span className="avatar-circle">
              {getInitials(currentUser?.name)}
            </span>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">
                {currentUser?.name?.split(' ').slice(0, 2).join(' ')}
              </div>
              <div className="sidebar-user-sub">Minha conta</div>
            </div>
          </NavLink>

          <button
            type="button"
            className="icon-btn"
            onClick={handleLogout}
            title="Sair da sessão"
            aria-label="Sair da sessão"
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="mobile-topbar">
          <NavLink to="/" className="sidebar-brand" style={{ padding: 0 }}>
            <img
              src="/img/favicon.svg"
              alt="StudyHub"
              style={{ width: 28, height: 28 }}
            />
            <span className="sidebar-brand-title">StudyHub</span>
          </NavLink>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        <main className="page-container">
          <Outlet />
        </main>
      </div>

      <Toast />
    </div>
  );
}
