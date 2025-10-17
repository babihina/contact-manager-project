import React from "react";
import { deleteContact } from "../api";

export default function ContactList({ contacts, onContactDeleted }) {
  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      onContactDeleted(); 
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <table border="1" >
      <thead>
        <tr>
          <th>Name</th>
          <th>Phone</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <tr key={contact._id}>
              <td>{contact.name}</td>
              <td>{contact.phone}</td>
              <td>{contact.email}</td>
              <td>
                <button
                  onClick={() => handleDelete(contact._id)}
                  style={{ background: "red", color: "white" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4">No contacts found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
