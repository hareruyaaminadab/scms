import { query } from "../config/db.js";

const ranges = {
  daily: "DATE({f}) = CURDATE()",
  weekly: "YEARWEEK({f}, 1) = YEARWEEK(CURDATE(), 1)",
  monthly: "YEAR({f}) = YEAR(CURDATE()) AND MONTH({f}) = MONTH(CURDATE())",
};

export const getReports = async (req, res) => {
  try {
    const period = req.query.period || "daily";
    const safePeriod = Object.prototype.hasOwnProperty.call(ranges, period) ? period : "daily";

    const shipmentClause = ranges[safePeriod].replace(/{f}/g, "shipment_date");
    const deliveryClause = ranges[safePeriod].replace(/{f}/g, "delivery_date");

    const suppliers = await query("SELECT * FROM suppliers ORDER BY supplier_code DESC");
    const shipments = await query(`SELECT * FROM shipments WHERE ${shipmentClause} ORDER BY shipment_date DESC`);
    const deliveries = await query(`SELECT * FROM deliveries WHERE ${deliveryClause} ORDER BY delivery_date DESC`);

    return res.json({ period: safePeriod, reports: { suppliers, shipments, deliveries } });
  } catch {
    return res.status(500).json({ message: "Failed to generate reports." });
  }
};

