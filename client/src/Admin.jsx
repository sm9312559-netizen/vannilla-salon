import React, { useState, useEffect } from 'react';

function Admin() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/bookings')
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error("Error fetching bookings:", err));
  }, []);

  return (
    <div className="admin-panel container" style={{ padding: '100px 20px' }}>
      <h2>Admin Dashboard - Bookings</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#eee', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Date</th>
            <th style={{ padding: '10px' }}>Customer</th>
            <th style={{ padding: '10px' }}>Phone</th>
            <th style={{ padding: '10px' }}>Service</th>
            <th style={{ padding: '10px' }}>Time</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{booking.date}</td>
              <td style={{ padding: '10px' }}>{booking.name}</td>
              <td style={{ padding: '10px' }}>{booking.phone}</td>
              <td style={{ padding: '10px' }}>{booking.service}</td>
              <td style={{ padding: '10px' }}>{booking.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {bookings.length === 0 && <p style={{ marginTop: '20px' }}>No bookings found.</p>}
    </div>
  );
}

export default Admin;
