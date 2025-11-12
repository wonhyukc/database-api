import { Router } from "express";
import {
  getOrdersAll,
  getOrdersByOrderDate,
  getOrdersByOrderId,
} from "../controllers/ordersController";

const router = Router();

router.get("/getOrdersAll", getOrdersAll);
router.get("/getOrdersByOrderId", getOrdersByOrderId);
router.get("/getOrdersByOrderDate", getOrdersByOrderDate);

export default router;

