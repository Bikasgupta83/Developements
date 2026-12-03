import { DatabaseIcon } from './Icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <DatabaseIcon size={16} />
          <span>
            <strong>StaffVault</strong> — Employee Data Management System
          </span>
        </div>

        <div className="footer-links">
          <a href="#overview">Overview</a>
          <a href="#directory">Employee Directory</a>
          <a href="#api-routes">Connected APIs</a>
          <span>&copy; {currentYear} Express + React DMS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
