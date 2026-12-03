import { DatabaseIcon, PlusIcon } from './Icons';

const Navbar = ({ onAddEmployee, apiStatus = 'checking' }) => {
  const statusLabel =
    apiStatus === 'online'
      ? 'API Connected'
      : apiStatus === 'offline'
        ? 'API Offline'
        : 'Checking API';

  const statusClass =
    apiStatus === 'online'
      ? 'status-pill online'
      : apiStatus === 'offline'
        ? 'status-pill offline'
        : 'status-pill';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#overview" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <DatabaseIcon size={20} />
          </span>
          <span className="brand-text">
            <span className="brand-name">StaffVault</span>
            <span className="brand-tagline">Employee Data Management</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#overview" className="nav-link">
            Overview
          </a>
          <a href="#directory" className="nav-link">
            Directory
          </a>
          <a href="#api-routes" className="nav-link">
            API Routes
          </a>
        </nav>

        <div className="nav-actions">
          <span className={statusClass} title="Backend API status">
            <span className="status-dot" aria-hidden="true" />
            {statusLabel}
          </span>

          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddEmployee}
          >
            <PlusIcon size={16} />
            Add Employee
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
