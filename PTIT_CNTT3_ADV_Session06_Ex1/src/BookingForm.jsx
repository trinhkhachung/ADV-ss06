import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';
import {todayIso} from './dates.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: todayIso(), startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoom = '1', initialDate = todayIso()}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoom, date: initialDate});
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    setForm((current) => ({...current, roomId: initialRoom, date: initialDate}));
  }, [initialRoom, initialDate]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <section>
      <h2>Đặt phòng</h2>
      <form className="booking-form" onSubmit={submit}>
        <label>
          Phòng
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Nội dung
          <input {...field('title')} />
        </label>
        <label>
          Ngày
          <DateField value={form.date} onChange={(date) => setForm((current) => ({...current, date}))} />
        </label>
        <label>
          Từ
          <input type="time" {...field('startTime')} />
        </label>
        <label>
          Đến
          <input type="time" {...field('endTime')} />
        </label>
        <button className="primary">Đặt phòng</button>
        <p>{message}</p>
      </form>
    </section>
  );
}
