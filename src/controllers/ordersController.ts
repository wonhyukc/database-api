import { Request, Response, NextFunction } from "express";
import sql, { executeQuery } from "../config/database";

type OrderRecord = {
  order_id: number;
  customer_id: string | null;
  employee_id: number | null;
  order_date: Date | null;
  required_date: Date | null;
  shipped_date: Date | null;
  ship_via: number | null;
  freight: number | null;
  ship_name: string | null;
  ship_address: string | null;
  ship_city: string | null;
  ship_region: string | null;
  ship_postal_code: string | null;
  ship_country: string | null;
};

const ORDERS_TABLE = "dbo.Orders";
const ORDER_SELECT_COLUMNS = `
  OrderID AS order_id,
  CustomerID AS customer_id,
  EmployeeID AS employee_id,
  OrderDate AS order_date,
  RequiredDate AS required_date,
  ShippedDate AS shipped_date,
  ShipVia AS ship_via,
  Freight AS freight,
  ShipName AS ship_name,
  ShipAddress AS ship_address,
  ShipCity AS ship_city,
  ShipRegion AS ship_region,
  ShipPostalCode AS ship_postal_code,
  ShipCountry AS ship_country
`;

export const getOrdersAll = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await executeQuery<OrderRecord>(
      `SELECT ${ORDER_SELECT_COLUMNS} FROM ${ORDERS_TABLE} ORDER BY OrderID ASC`
    );
    res.json(result.recordset);
  } catch (error) {
    next(error);
  }
};

export const getOrdersByOrderId = async (req: Request, res: Response, next: NextFunction) => {
  const { order_id: orderIdRaw } = req.query;

  if (typeof orderIdRaw !== "string" || orderIdRaw.trim().length === 0) {
    res.status(400).json({ message: "order_id query parameter is required." });
    return;
  }

  const orderId = Number(orderIdRaw);

  if (!Number.isInteger(orderId)) {
    res.status(400).json({ message: "order_id must be an integer." });
    return;
  }

  try {
    const result = await executeQuery<OrderRecord>(
      `SELECT ${ORDER_SELECT_COLUMNS}
       FROM ${ORDERS_TABLE}
       WHERE OrderID = @orderId`,
      (request) => request.input("orderId", sql.Int, orderId)
    );

    if (result.recordset.length === 0) {
      res.status(404).json({ message: `Order with order_id ${orderId} not found.` });
      return;
    }

    res.json(result.recordset[0]);
  } catch (error) {
    next(error);
  }
};

export const getOrdersByOrderDate = async (req: Request, res: Response, next: NextFunction) => {
  const { order_date: orderDate } = req.query;

  if (typeof orderDate !== "string" || orderDate.trim().length === 0) {
    res.status(400).json({ message: "order_date query parameter is required." });
    return;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(orderDate)) {
    res.status(400).json({ message: "order_date must be in YYYY-MM-DD format." });
    return;
  }

  try {
    const result = await executeQuery<OrderRecord>(
      `SELECT ${ORDER_SELECT_COLUMNS}
       FROM ${ORDERS_TABLE}
       WHERE CAST(OrderDate AS DATE) = @orderDate
       ORDER BY OrderID ASC`,
      (request) => request.input("orderDate", sql.Date, orderDate)
    );

    if (result.recordset.length === 0) {
      res.status(404).json({ message: `No orders found for order_date ${orderDate}.` });
      return;
    }

    res.json(result.recordset);
  } catch (error) {
    next(error);
  }
};

