import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Bootstrap's own menu toggle needs jQuery, which this site doesn't load, so
// the open/closed state lives here.
const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header>
      <nav className="navbar navbar-inverse navbar-fixed-top">
        <div className="container">
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle"
              aria-expanded={open}
              aria-controls="main-menu"
              onClick={() => setOpen(!open)}
            >
              <span className="sr-only">Toggle navigation</span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>
            <Link className="navbar-brand title" to="/" onClick={close}>Camera Exposure Calculator</Link>
          </div>
          <div id="main-menu" className={`navbar-collapse collapse${open ? ' in' : ''}`}>
            <ul className="nav navbar-nav" id="nav-dropdown">
              <li><Link to="/" onClick={close}>Home</Link></li>
              <li><Link to="/About" onClick={close}>About</Link></li>
              <li><Link to="/Contact" onClick={close}>Contact</Link></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
