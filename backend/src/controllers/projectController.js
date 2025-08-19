// require db
const db = require("../db/index");

exports.getProjects = async (req, res) => {
  try {
    const userId = req.user.id;

    const projects = await db.query(
      "SELECT project_id, title, description, created_at FROM projects where user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.json(projects.rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

exports.createProjects = async (req, res) => {
  const { title, description } = req.body;

  const userId = req.user.id;
  console.log(userId, title, description);
  try {
    const newProject = await db.query(
      "INSERT INTO PROJECTS (user_id, title, description) VALUES ($1,$2,$3) returning user_id, title, description",
      [userId, title, description || null]
    );

    res.status(201).json(newProject.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};
