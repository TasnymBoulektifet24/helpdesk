const pool = require("../config/db");

// GET tickets (student يشوف متاعو / admin يشوف الكل)
exports.getTickets = async (req, res) => {
  try {
    let result;

    if (req.user.role === "admin") {
      result = await pool.query("SELECT * FROM tickets ORDER BY id DESC");
    } else {
      result = await pool.query(
        "SELECT * FROM tickets WHERE student_id=$1 ORDER BY id DESC",
        [req.user.id]
      );
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Erreur get tickets" });
  }
};

// CREATE ticket
exports.createTicket = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "token manquante" });
    }

    if (!title || !description) {
      return res.status(400).json({ message: "Champs manquants" });
    }

    const fileName = req.file ? req.file.filename : null;

    const result = await pool.query(
      `INSERT INTO tickets (title, description, file, student_id)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [title, description, fileName, req.user.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ SQL ERROR:", err.message);
    res.status(500).json({ message: "Erreur création ticket" });
  }
};

// DELETE ticket
exports.deleteTicket = async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM tickets WHERE id=$1 AND student_id=$2",
      [req.params.id, req.user.id]
    );

    res.json({ message: "Ticket supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur suppression" });
  }
};
// UPDATE STATUS + RESPONSE (admin فقط)
exports.updateStatus = async (req, res) => {
  try {
    const { status, response } = req.body;

    const result = await pool.query(
      `UPDATE tickets
       SET status = $1, response = $2
       WHERE id = $3
       RETURNING *`,
      [status, response, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error("❌ UPDATE ERROR:", err.message);
    res.status(500).json({ message: "Erreur update ticket" });
  }
};
