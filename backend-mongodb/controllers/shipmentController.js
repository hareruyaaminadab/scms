import Shipment from "../models/Shipment.js";

export const create = async (req, res) => {
  try {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
    
    const required = { shipmentNumber: "Shipment Number", shipmentDate: "Shipment Date", shipmentStatus: "Status", destination: "Destination", supplierCode: "Supplier Code" };
    for (const [key, label] of Object.entries(required)) {
      if (!req.body[key]) return res.status(400).json({ message: `${label} is required.` });
    }

    await Shipment.create({ 
      shipment_number: shipmentNumber, shipment_date: shipmentDate, 
      shipment_status: shipmentStatus, destination, supplier_code: supplierCode 
    });
    return res.status(201).json({ message: "Shipment added successfully." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Shipment already exists." });
    }
    return res.status(500).json({ message: "Failed to add shipment." });
  }
};

export const getAll = async (_req, res) => {
  try {
    const rows = await Shipment.find().sort({ shipment_number: -1 }).select("-__v -_id").lean();
    return res.json(rows);
  } catch {
    return res.status(500).json({ message: "Failed to fetch shipment records." });
  }
};

export const update = async (req, res) => {
  try {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
    if (!shipmentNumber || !shipmentDate || !shipmentStatus || !destination || !supplierCode) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const updated = await Shipment.findOneAndUpdate(
      { shipment_number: req.params.id },
      { shipment_number: shipmentNumber, shipment_date: shipmentDate, shipment_status: shipmentStatus, destination, supplier_code: supplierCode },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Shipment not found." });
    }
    return res.json({ message: "Shipment updated successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to update shipment." });
  }
};

export const remove = async (req, res) => {
  try {
    const deleted = await Shipment.findOneAndDelete({ shipment_number: req.params.id });
    if (!deleted) {
      return res.status(404).json({ message: "Shipment not found." });
    }
    return res.json({ message: "Shipment deleted successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to delete shipment." });
  }
};