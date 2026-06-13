const pool = require("../config/db");

exports.getNotifications = async (req, res) => {
  try {
    const notif = await pool.query(
      "SELECT * FROM notifications WHERE user_id=$1 ORDER BY id DESC",
      [req.user.id]
    );

    res.json(notif.rows);
  } catch (err) {
    res.status(500).json({ message: "Erreur notifications" });
  }
};
