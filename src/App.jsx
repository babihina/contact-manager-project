import React, { useEffect, useState } from "react";
import AddContactForm from "./components/Add";
import ContactList from "./components/List";
import { getContacts } from "./api";

export default function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    try {
      const res = await getContacts();
      setContacts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2> Contact Manager</h2>
      <AddContactForm onContactAdded={fetchContacts} />
      <ContactList contacts={contacts} onContactDeleted={fetchContacts} />
    </div>
  );
}


