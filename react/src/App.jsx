import React, { useState, useMemo } from 'react';
const INITIAL_BATCHES = {
  'Batch Alpha': [
    { id: 1, name: 'Amit Sharma', attendance: { '2026-06-25': 'Present', '2026-06-24': 'Present' } },
    { id: 2, name: 'Priya Patel', attendance: { '2026-06-25': 'Absent', '2026-06-24': 'Present' } },
    { id: 3, name: 'Rohan Das', attendance: { '2026-06-25': 'Present', '2026-06-24': 'Absent' } },
  ],
  'Batch Beta': [
    { id: 4, name: 'Sneha Reddy', attendance: { '2026-06-25': 'Present', '2026-06-24': 'Present' } },
    { id: 5, name: 'Vikram Singh', attendance: { '2026-06-25': 'Absent', '2026-06-24': 'Absent' } },
  ]
};

function App(){
  const [data, setData] = useState(INITIAL_BATCHES);
  const [selectedBatch, setSelectedBatch] = useState('Batch Alpha');
  const [selectedDate, setSelectedDate] = useState('2026-06-25');

  
  const handleAttendanceChange = (studentId, status) => {
    setData((prevData) => {
      const updatedBatch = prevData[selectedBatch].map((student) => {
        if (student.id === studentId) {
          return {
            ...student,
            attendance: {
              ...student.attendance,
              [selectedDate]: status,
            },
          };
        }
        return student;
      });

      return {
        ...prevData,
        [selectedBatch]: updatedBatch,
      };
    });
  };

  
  const stats = useMemo(() => {
    const students = data[selectedBatch] || [];
    const total = students.length;
    if (total === 0) return { present: 0, absent: 0, percentage: 0 };

    const present = students.filter(s => s.attendance[selectedDate] === 'Present').length;
    const absent = students.filter(s => s.attendance[selectedDate] === 'Absent').length;
    const unmarked = total - (present + absent);
    const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

    return { present, absent, unmarked, percentage };
  }, [data, selectedBatch, selectedDate]);

  
  const calculateStudentPercentage = (attendanceMap) => {
    const records = Object.values(attendanceMap);
    if (records.length === 0) return '0%';
    const presentCount = records.filter(status => status === 'Present').length;
    return `${((presentCount / records.length) * 100).toFixed(0)}%`;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Trainer Session Attendance Dashboard</h1>
        <p>Track, manage, and analyze student daily attendance records.</p>
      </header>


      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="batch-select">Select Batch:</label>
          <select 
            id="batch-select" 
            value={selectedBatch} 
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            {Object.keys(data).map(batch => (
              <option key={batch} value={batch}>{batch}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="date-select">Select Date:</label>
          <input 
            type="date" 
            id="date-select" 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)} 
          />
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card percentage">
          <h3>Daily Attendance Rate</h3>
          <p className="metric-value">{stats.percentage}%</p>
        </div>
        <div className="metric-card present">
          <h3>Present</h3>
          <p className="metric-value">{stats.present}</p>
        </div>
        <div className="metric-card absent">
          <h3>Absent</h3>
          <p className="metric-value">{stats.absent}</p>
        </div>
      </div>

      <div className="table-container">
        <h2>Roster: {selectedBatch} ({selectedDate})</h2>
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Overall Attendance</th>
              <th>Status for Today</th>
            </tr>
          </thead>
          <tbody>
            {data[selectedBatch]?.map((student) => {
              const currentStatus = student.attendance[selectedDate] || 'Unmarked';
              return (
                <tr key={student.id} className={`row-${currentStatus.toLowerCase()}`}>
                  <td>#{student.id}</td>
                  <td><strong>{student.name}</strong></td>
                  <td>
                    <span className="overall-perf">
                      {calculateStudentPercentage(student.attendance)}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group">
                      <button 
                        className={`btn btn-present ${currentStatus === 'Present' ? 'active' : ''}`}
                        onClick={() => handleAttendanceChange(student.id, 'Present')}
                      >
                        Present
                      </button>
                      <button 
                        className={`btn btn-absent ${currentStatus === 'Absent' ? 'active' : ''}`}
                        onClick={() => handleAttendanceChange(student.id, 'Absent')}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
