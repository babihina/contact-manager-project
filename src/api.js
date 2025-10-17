import axios from "axios";

const API_URL = "http://localhost:5000/api/contacts";

// Add contact
export const addContact = (contact) => axios.post(API_URL, contact);

// Get contacts
export const getContacts = () => axios.get(API_URL);

// Delete  contact
export const deleteContact = (id) => axios.delete(`${API_URL}/${id}`);
