import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import {todayIso} from './dates.js';
import './styles.css';

function App() {
  const [tab, setTab] = useState('book');
  const [draft, setDraft] = useState({roomId: '1', date: todayIso()});

  const pickRoom = (roomId, date) => {
    setDraft({roomId: String(roomId), date});
    setTab('book');
  };

  const tabButton = (id, label) => (
    <button className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
      {label}
    </button>
  );

  return (
    <>
      <header className="topbar">
        <div className="brand">Đặt phòng họp</div>
        <nav>
          {tabButton('book', 'Đặt phòng')}
          {tabButton('rooms', 'Phòng họp')}
          {tabButton('mine', 'Lịch của tôi')}
        </nav>
      </header>
      <main>
        {tab === 'book' && (
          <BookingForm key={`${draft.roomId}-${draft.date}`} initialRoom={draft.roomId} initialDate={draft.date} />
        )}
        {tab === 'rooms' && <Rooms onPick={pickRoom} />}
        {tab === 'mine' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
