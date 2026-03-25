import React, { useEffect, useRef } from "react";
import { useAppContext } from "../../hooks/useAppContext";
import "./NotificationsBar.css";

const NotificationsBar: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const scheduledIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Schedule auto-dismiss for notifications not yet handled by this component.
    state.notifications.forEach((n) => {
      if (scheduledIds.current.has(n.id)) return;
      scheduledIds.current.add(n.id);

      window.setTimeout(() => {
        dispatch({
          type: "DISMISS_NOTIFICATION",
          payload: { id: n.id },
        });
      }, 4200);
    });
  }, [state.notifications, dispatch]);

  if (state.notifications.length === 0) return null;

  return (
    <div className="notifications-bar" aria-live="polite" aria-atomic="true">
      {state.notifications.map((n) => (
        <div key={n.id} className={`notification ${n.kind}`}>
          <div className="notification-message">{n.message}</div>
          <button
            type="button"
            className="notification-dismiss"
            onClick={() => dispatch({ type: "DISMISS_NOTIFICATION", payload: { id: n.id } })}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default React.memo(NotificationsBar);

