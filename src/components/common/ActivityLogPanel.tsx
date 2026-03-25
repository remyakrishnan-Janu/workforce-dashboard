import React, { useMemo } from "react";
import { ActivityLogEntry } from "../../context/AppContext";
import "./ActivityLogPanel.css";

interface ActivityLogPanelProps {
  entries: ActivityLogEntry[];
  title?: string;
  limit?: number;
}

const ActivityLogPanel: React.FC<ActivityLogPanelProps> = ({
  entries,
  title = "Activity logs",
  limit = 8,
}) => {
  const visible = useMemo(() => entries.slice(0, limit), [entries, limit]);

  return (
    <div className="activity-log">
      <h2 className="activity-log-title">{title}</h2>
      {visible.length === 0 ? (
        <p className="activity-log-empty">No activity yet.</p>
      ) : (
        <ul className="activity-log-list">
          {visible.map((e) => (
            <li key={e.id} className="activity-log-item">
              <span className="activity-log-message">{e.message}</span>
              <span className="activity-log-time">
                {new Date(e.createdAt).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default React.memo(ActivityLogPanel);

