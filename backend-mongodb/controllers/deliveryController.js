import Delivery from "../models/Delivery.js";

export const create = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;

    const required = { deliveryCode: "Delivery Code", deliveryDate: "Delivery Date", quantityDelivered: "Quantity", deliveryStatus: "Status", shipmentNumber: "Shipment Number" };
    for (const [key, label] of Object.entries(required)) {
      if (!req.body[key]) return res.status(400).json({ message: `${label} is required.` });
    }

    await Delivery.create({ 
      delivery_code: deliveryCode, delivery_date: deliveryDate, 
      quantity_delivered: quantityDelivered, delivery_status: deliveryStatus, shipment_number: shipmentNumber 
    });
    return res.status(201).json({ message: "Delivery added successfully." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Delivery already exists." });
    }
    return res.status(500).json({ message: "Failed to add delivery." });
  }
};

export const getAll = async (_req, res) => {
  try {
    const rows = await Delivery.find().sort({ delivery_code: -1 }).select("-__v -_id").lean();
    return res.json(rows);
  } catch {
    return res.status(500).json({ message: "Failed to fetch delivery records." });
  }
};

export const update = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
    if (!deliveryCode || !deliveryDate || !quantityDelivered || !deliveryStatus || !shipmentNumber) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const updated = await Delivery.findOneAndUpdate(
      { delivery_code: req.params.id },
      { delivery_code: deliveryCode, delivery_date: deliveryDate, quantity_delivered: quantityDelivered, delivery_status: deliveryStatus, shipment_number: shipmentNumber },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Delivery not found." });
    }
    return res.json({ message: "Delivery updated successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to update delivery." });
  }
};

export const remove = async (req, res) => {
  try {
    const deleted = await Delivery.findOneAndDelete({ delivery_code: req.params.id });
    if (!deleted) {
      return res.status(404).json({ message: "Delivery not found." });
    }
    return res.json({ message: "Delivery deleted successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to delete delivery." });
  }
};