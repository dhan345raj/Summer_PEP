import { useState } from 'react'

export default function StudentForm() {
  const [form, setForm] = useState({
    name: '', regid: '', email: '', age: '', city: '', designation: 'student'
  })
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAdd = () => {
    if (!form.name && !form.regid && !form.email && !form.age && !form.city) {
      alert('Please fill in at least one field.')
      return
    }
    setSubmitted({ ...form })
    setForm({ name: '', regid: '', email: '', age: '', city: '', designation: 'student' })
  }

  return (
    <div className="card">
      <h2>Enter Your Details</h2>
      <div className="form-row">
        <input name="name"   value={form.name}   onChange={handleChange} placeholder="Enter your name" />
        <input name="regid"  value={form.regid}  onChange={handleChange} placeholder="Enter Registration Id" />
        <input name="email"  value={form.email}  onChange={handleChange} placeholder="Email Id" type="email" />
        <input name="age"    value={form.age}    onChange={handleChange} placeholder="Age" type="number" />
        <input name="city"   value={form.city}   onChange={handleChange} placeholder="City Name" />
        <select name="designation" value={form.designation} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="engineer">Engineer</option>
          <option value="other">Other</option>
        </select>
      </div>
      <button className="add-btn" onClick={handleAdd}>Add Details</button>

      {submitted && (
        <div className="student-data">
          <h2>Student Data</h2>
          <p><strong>Name:</strong> {submitted.name || '—'}</p>
          <p><strong>Registration Id:</strong> {submitted.regid || '—'}</p>
          <p><strong>Email:</strong> {submitted.email || '—'}</p>
          <p><strong>Age:</strong> {submitted.age || '—'}</p>
          <p><strong>City:</strong> {submitted.city || '—'}</p>
          <p><strong>Designation:</strong> {submitted.designation}</p>
        </div>
      )}
    </div>
  )
}
