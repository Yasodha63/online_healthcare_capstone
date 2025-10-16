import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/notifications/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(res.data);
    } catch (e) {
      console.error('Error fetching notifications:', e);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/notifications/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchNotifications(); // Refresh
    } catch (e) {
      console.error('Error marking as read:', e);
      alert('Failed to mark as read: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  if (loading) {
    return <div className="container mt-4"><div className="text-center">Loading notifications...</div></div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Notifications</h2>

      {notifications.length === 0 ? (
        <div className="alert alert-info">
          <h5>No notifications</h5>
          <p>You have no notifications at the moment.</p>
        </div>
      ) : (
        <div className="list-group">
          {notifications.map(notif => (
            <div key={notif._id} className={`list-group-item ${notif.read ? 'list-group-item-light' : 'list-group-item-primary'}`}>
              <div className="d-flex w-100 justify-content-between">
              <h6 className="mb-1">
                {notif.type === 'appointment_confirmed' ? 'Appointment Confirmed' :
                 notif.type === 'video_call_ready' ? 'Video Call Ready' : 'Notification'}
              </h6>
                <small>{new Date(notif.createdAt).toLocaleString()}</small>
              </div>
              <p className="mb-2">{notif.message}</p>
              {notif.videoLink && (
                <a href={notif.videoLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success me-2">
                  Join Video Call
                </a>
              )}
              {!notif.read && (
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => markAsRead(notif._id)}
                >
                  Mark as Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
