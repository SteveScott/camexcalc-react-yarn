import React from 'react';
import { Link } from 'react-router-dom';


const Footer = () => (
    <footer>
        <div className="copyright">
            <p>© {new Date().getFullYear()} - Steve Scott</p>
        </div>
        <div style={{float:"right"}}>
            <Link style={{color: "white"}} to="/Privacy">Privacy Policy</Link>
        </div>
    </footer>
);

export default Footer;
