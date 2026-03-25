import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div className="message-page" role="alert">
      <span className="message-code" aria-hidden="true">
        404
      </span>
      <h1>Page not found</h1>
      <p>The URL you requested does not exist. Check the address or return to the dashboard.</p>
      <div className="message-actions">
        <Link to="/dashboard">Go to dashboard</Link>
        <Link to="/employees" className="secondary">
          Employees
        </Link>
        <Link to="/tasks" className="secondary">
          Tasks
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
