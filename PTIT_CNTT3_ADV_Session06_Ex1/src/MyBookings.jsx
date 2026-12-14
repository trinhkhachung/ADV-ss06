import {useEffect, useState} from 'react';
import {formatDate} from './dates.js';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => {
    fetch('/api/bookings?owner=Nam').then((response) => response.json()).then(setBookings);
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (booking) => {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch "${booking.title}"?`)) return;
    const response = await fetch(`/api/bookings/${booking.id}/cancel`, {method: 'POST'});
    const result = await response.json();
    setMessage(response.ok ? 'Đã hủy lịch' : result.error);
    if (response.ok) load();
  };

  return (
    <section>
      <h2>Lịch của tôi</h2>
      {bookings.length === 0 && <p>Chưa có lịch nào.</p>}
      <div className="card-grid">
        {bookings.map((booking) => (
          <article className="card booking-card" key={booking.id}>
            <h3>{booking.title}</h3>
            <p>{booking.room_name}</p>
            <p>
              {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
            </p>
            <span className={`status ${booking.status}`}>{booking.status === 'booked' ? 'Đã đặt' : 'Đã hủy'}</span>
            {booking.status === 'booked' && (
              <div>
                <button className="secondary-danger" onClick={() => cancel(booking)}>
                  Hủy lịch
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
      <p>{message}</p>
    </section>
  );
}
