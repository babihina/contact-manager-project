import React, { useState } from "react";
import { addContact } from "../api";

export default function AddContactForm({ onContactAdded }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      alert("Please fill all fields");
      return;
    }
    try {
      await addContact(form);
      setForm({ name: "", phone: "", email: "" });
      onContactAdded(); 
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <button type="submit">Add Contact</button>
    </form>
  );
}
