const express = require("express");
const router = express.Router();

const ticketController = require("../controllers/ticketController");
const authMiddleware = require("../middleware/authMiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");

// TEST route 
router.get("/test", (req, res) => {
  res.json({ message: "ticket route OK" });
});

// GET tickets
router.get("/", authMiddleware, ticketController.getTickets);

// CREATE ticket
router.post(
  "/",
  authMiddleware,
  uploadMiddleware.single("file"),
  ticketController.createTicket
);
// DELETE ticket
router.delete(
  "/:id",
  authMiddleware,
  ticketController.deleteTicket
);
router.patch(
  "/status/:id",
  authMiddleware,
  ticketController.updateStatus
);

module.exports = router;
