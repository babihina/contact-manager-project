import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// POST (add a new contact)
// /api/contacts  
router.post("/", async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    const newContact = new Contact({ name, phone, email });
    const savedContact = await newContact.save();
    res.status(201).json(savedContact);
  } catch (error) {
    res.status(500).json({ error: "Failed to add contact" });
  }
});

// GET (fetch all contacts)
// /api/contacts 
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

// DELETE (delete a contact)
// /api/contacts/:id 
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete contact" });
  }
});

export default router;
