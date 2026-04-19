import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/users";

  // READ
  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE & UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", email: "" });
    fetchUsers();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  // EDIT
  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditId(user._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CRUD App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          style={{marginLeft:"20px"}}
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit" style={{marginLeft:"20px"}}>
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul>
        {users.map((user) => (
          <li key={user._id} style={{marginLeft:"20px",marginTop:"10px"}}>
            {user.name} - {user.email}
            <button onClick={() => handleEdit(user)} style={{marginLeft:"20px"}}>Edit</button>
            <button onClick={() => handleDelete(user._id)} style={{marginLeft:"20px"}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
