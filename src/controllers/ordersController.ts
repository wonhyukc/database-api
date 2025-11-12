import { Request, Response, NextFunction } from "express";
import pool from "../config/database";

const ORDERS_TABLE = "public.orders";

export const getOrdersAll = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { rows } = await pool.query(`SELECT * FROM ${ORDERS_TABLE} ORDER BY order_id ASC`);
    res.json(rows);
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
    const { rows } = await pool.query(`SELECT * FROM ${ORDERS_TABLE} WHERE order_id = $1`, [orderId]);

    if (rows.length === 0) {
      res.status(404).json({ message: `Order with order_id ${orderId} not found.` });
      return;
    }

    res.json(rows[0]);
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
    const { rows } = await pool.query(
      `SELECT * FROM ${ORDERS_TABLE} WHERE order_date = $1 ORDER BY order_id ASC`,
      [orderDate]
    );

    if (rows.length === 0) {
      res.status(404).json({ message: `No orders found for order_date ${orderDate}.` });
      return;
    }

    res.json(rows);
  } catch (error) {
    next(error);
  }
};

