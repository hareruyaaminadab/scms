import { query } from "../config/db.js";

export const create = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;

    const required = { deliveryCode: "Delivery Code", deliveryDate: "Delivery Date", quantityDelivered: "Quantity Delivered", deliveryStatus: "Delivery Status", shipmentNumber: "Shipment Number" };
    for (const [key, label] of Object.entries(required)) {
      if (req.body[key] === undefined || req.body[key] === "") return res.status(400).json({ message: `${label} is required.` });
    }

    const values = [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber];
    await query("INSERT INTO deliveries (delivery_code, delivery_date, quantity_delivered, delivery_status, shipment_number) VALUES (?, ?, ?, ?, ?)", values);
    return res.status(201).json({ message: "Delivery added successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Delivery already exists." });
    }
    return res.status(500).json({ message: "Failed to add delivery." });
  }
};

export const getAll = async (_req, res) => {
  try {
    const rows = await query("SELECT * FROM deliveries ORDER BY delivery_code DESC");
    return res.json(rows);
  } catch {
    return res.status(500).json({ message: "Failed to fetch delivery records." });
  }
};

export const update = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
    if (!deliveryCode || !deliveryDate || quantityDelivered === "" || !deliveryStatus || !shipmentNumber) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const values = [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, req.params.id];
    const result = await query("UPDATE deliveries SET delivery_code = ?, delivery_date = ?, quantity_delivered = ?, delivery_status = ?, shipment_number = ? WHERE delivery_code = ?", values);
    if (!result.affectedRows) {
      return res.status(404).json({ message: "Delivery not found." });
    }
    return res.json({ message: "Delivery updated successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to update delivery." });
  }
};

export const remove = async (req, res) => {
  try {
    const result = await query("DELETE FROM deliveries WHERE delivery_code = ?", [req.params.id]);
    if (!result.affectedRows) {
      return res.status(404).json({ message: "Delivery not found." });
    }
    return res.json({ message: "Delivery deleted successfully." });
  } catch {
    return res.status(500).json({ message: "Failed to delete delivery." });
  }
};