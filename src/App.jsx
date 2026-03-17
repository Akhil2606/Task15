import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "https://jsonplaceholder.typicode.com/users";

  // GET DATA
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  // ADD USER
  const addUser = () => {
    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    fetch(API, {
      method: "POST",
      body: JSON.stringify({ name, email }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, data]); // add at bottom
        setName("");
        setEmail("");

        // scroll to bottom
        setTimeout(() => {
          window.scrollTo(0, document.body.scrollHeight);
        }, 100);
      })
      .catch((err) => console.log(err));
  };

  // DELETE USER
  const deleteUser = (id) => {
    fetch(API + "/" + id, { method: "DELETE" })
      .then(() => {
        setUsers(users.filter((u) => u.id !== id));
      })
      .catch((err) => console.log(err));
  };

  // EDIT USER
  const editUser = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);

    // scroll to bottom for editing
    setTimeout(() => {
      window.scrollTo(0, document.body.scrollHeight);
    }, 100);
  };

  // UPDATE USER
  const updateUser = () => {
    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    fetch(API + "/" + editId, {
      method: "PUT",
      body: JSON.stringify({ name, email }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(() => {
        const updatedList = users.map((u) =>
          u.id === editId ? { ...u, name, email } : u
        );

        setUsers(updatedList);
        setName("");
        setEmail("");
        setEditId(null);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h2>CRUD App</h2>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3">Loading...</td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button onClick={() => editUser(u)}>Edit</button>
                  <button onClick={() => deleteUser(u.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* INPUTS AT BOTTOM */}
      <div className="form">
        <h3>{editId ? "Edit User" : "Add User"}</h3>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {editId ? (
          <button onClick={updateUser}>Update</button>
        ) : (
          <button onClick={addUser}>Add</button>
        )}
      </div>
    </div>
  );
}

export default App;