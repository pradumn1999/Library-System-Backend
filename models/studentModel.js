const db = require('../config/db');


const Student = {
async create(data) {
const sql = `INSERT INTO students (name, gender, phone, email, address, plan, joining_date) VALUES (?, ?, ?, ?, ?, ?, ?)`;
const params = [data.name, data.gender, data.phone, data.email, data.address, data.plan, data.joining_date];
const [result] = await db.execute(sql, params);
return { id: result.insertId, ...data };
},


async findAll() {
const [rows] = await db.execute('SELECT * FROM students ORDER BY created_at DESC');
return rows;
},


async findById(id) {
const [rows] = await db.execute('SELECT * FROM students WHERE id = ?', [id]);
return rows[0];
},


async update(id, data) {
const sql = `UPDATE students SET name = ?, gender = ?, phone = ?, email = ?, address = ?, plan = ?, joining_date = ? WHERE id = ?`;
const params = [data.name, data.gender, data.phone, data.email, data.address, data.plan, data.joining_date, id];
const [result] = await db.execute(sql, params);
return result.affectedRows > 0;
},


async remove(id) {
const [result] = await db.execute('DELETE FROM students WHERE id = ?', [id]);
return result.affectedRows > 0;
}
};


module.exports = Student;