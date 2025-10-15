// Monthly attendance summary for all students
router.get('/report', async (req, res) => {
  try {
    const { month, year } = req.query;
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    const records = await Attendance.find({ date: { $gte: start, $lte: end } }).populate('student');
    // Prepare summary: { studentId: { name, present: count, absent: count } }
    const summary = {};
    records.forEach(r => {
      if (!summary[r.student._id]) {
        summary[r.student._id] = { name: r.student.name, present: 0, absent: 0 };
      }
      if (r.status === 'P') summary[r.student._id].present += 1;
      else summary[r.student._id].absent += 1;
    });
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate report', error });
  }
});

// CSV Download
router.get('/report/download', async (req, res) => {
  try {
    const { month, year } = req.query;
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    const records = await Attendance.find({ date: { $gte: start, $lte: end } }).populate('student');
    let csv = 'Student Name,Present,Absent\n';
    const summary = {};
    records.forEach(r => {
      if (!summary[r.student._id]) {
        summary[r.student._id] = { name: r.student.name, present: 0, absent: 0 };
      }
      if (r.status === 'P') summary[r.student._id].present += 1;
      else summary[r.student._id].absent += 1;
    });
    Object.values(summary).forEach(s => {
      csv += `${s.name},${s.present},${s.absent}\n`;
    });
    res.header('Content-Type', 'text/csv');
    res.attachment(`attendance-${month}-${year}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: 'CSV download failed', error });
  }
});