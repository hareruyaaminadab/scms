import Supplier from "../models/Supplier.js";

export const create = async (req, res) => {
  try {
    const { supplierCode, supplierName, telephone, address, email } = req.body;

    const required = { supplierCode: "Supplier Code", supplierName: "Supplier Name", telephone: "Telephone", address: "Address", email: "Email" };
    for (const [key, label] of Object.entries(required)) {
      if (!req.body[key]) return res.status(400).json({ message: `${label} is required.` });
    }

    await Supplier.create({ 
      supplier_code: supplierCode, supplier_name: supplierName, 
      telephone, address, email 
    });
    return res.status(201).json({ message: "Supplier added successfully." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Supplier already exists." });
    }
    return res.status(500).json({ message: "Failed to add supplier." });
  }
};

export const getAll = async (_req, res) => {
  try {
    const rows = await Supplier.find().sort({ supplier_code: -1 }).select("-__v -_id").lean();
    return res.json(rows);
  } catch {
    return res.status(500).json({ message: "Failed to fetch supplier records." });
  }
};