import React, { useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';

function Report() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [data, setData] = useState(null);
  const [message, setMessage] = useState('');

  const fetchReport = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/attendance/report?month=${month}&year=${year}`);
      setData(res.data);
      setMessage('');
    } catch (err) {
      setMessage('Failed to load report');
    }
  };

  const downloadCSV = () => {
    window.open(`http://localhost:5000/api/attendance/report/download?month=${month}&year=${year}`);
  };

  // Prepare chart data
  const chartData = data
    ? {
        labels: Object.values(data).map(s => s.name),
        datasets: [
          {
            label: 'Present',
            data: Object.values(data).map(s => s.present),
            backgroundColor: 'rgba(75,192,192,0.8)',
          },
          {
            label: 'Absent',
            data: Object.values(data).map(s => s.absent),
            backgroundColor: 'rgba(255,99,132,0.8)',
          },
        ],
      }
    : null;

  return (
    <div>
      <h2>Monthly Attendance Report</h2>
      <label>
        Month:
        <select value={month} onChange={e => setMonth(e.target.value)}>
          {[...Array(12).keys()].map(m => (
            <option key={m + 1} value={m + 1}>{m + 1}</option>
          ))}
        </select>
      </label>
      <label>
        Year:
        <input type="number" value={year} onChange={e => setYear(e.target.value)} min="2000" max="2100" />
      </label>
      <button onClick={fetchReport}>Show Report</button>
      <button onClick={downloadCSV} disabled={!data}>Download CSV</button>
      {message && <p>{message}</p>}
      {chartData && (
        <Bar
          data={chartData}
          options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
        />
      )}
    </div>
  );
}

export default Report;