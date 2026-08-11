const express = require("express");
const router = express.Router();
const { requestAccess, getActiveAccess, revokeAccess, getAllAccess } = require("../controllers/breakGlassController");
router.get("/", getAllAccess);
router.get("/active", getActiveAccess);
router.post("/request", requestAccess);
router.patch("/:id/revoke", revokeAccess);
module.exports = router;
