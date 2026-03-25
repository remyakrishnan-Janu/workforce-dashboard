import React from 'react';
import './DashboardCard.css';

interface DashboardCardProps {
  title: string;
  value: number | string;
  icon?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon }) => {
  return (
    <div className="dashboard-card">
      <div className="card-content">
        <h3>{title}</h3>
        <p className="value">{value}</p>
      </div>
      {icon && <div className="card-icon">{icon}</div>}
    </div>
  );
};

export default React.memo(DashboardCard);