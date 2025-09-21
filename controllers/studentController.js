const Student = require('../models/studentModel');

const validateStudent = (body) => {
  const { name, gender, phone, email, plan, joining_date } = body;
  if (!name || !gender || !phone || !email || !plan || !joining_date) return false;
  return true;
};

exports.createStudent = async (req, res) => {
  try {
    const body = req.body;
    if (!validateStudent(body)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const created = await Student.create(body);
    res.status(201).json({ message: 'Student created', student: created });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Phone or email already exists' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json({ students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const id = req.params.id;
    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    if (!validateStudent(body)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const updated = await Student.update(id, body);
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student updated' });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Phone or email already exists' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const removed = await Student.remove(id);
    if (!removed) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
