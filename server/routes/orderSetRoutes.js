const express = require("express");
const router = express.Router();
const { listOrderSets, createOrderSet, placeOrder } = require("../controllers/orderSetController");
router.get("/", listOrderSets);
router.post("/", createOrderSet);
router.post("/:id/order", placeOrder);
module.exports = router;
