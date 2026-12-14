import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';
import {todayIso} from './dates.js';

export default function Rooms({onPick}) {
  const [rooms, setRooms] = useState([]);
  const [date, setDate] = useState(todayIso());
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    fetch(`/api/bookings?date=${date}`).then((response) => response.json()).then(setBookings);
  }, [date]);

  const bookedFor = (roomId) =>
    bookings.filter((booking) => booking.room_id === roomId && booking.status === 'booked');

  return (
    <section>
      <h2>Phòng họp</h2>
      <label className="date-pill">
        Ngày:
        <DateField value={date} onChange={setDate} />
      </label>
      <div className="card-grid">
        {rooms.map((room) => {
          const slots = bookedFor(room.id);
          return (
            <article className="card" key={room.id}>
              <h3>{room.name}</h3>
              <p>Sức chứa: {room.capacity} người</p>
              <p>{slots.length ? slots.map((slot) => `${slot.start_time}–${slot.end_time} đã đặt`).join(' · ') : 'Còn trống cả ngày'}</p>
              <button className="primary" onClick={() => onPick(room.id, date)}>
                Đặt phòng này
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
