const db = require("../db/index");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const userCheck = await db.query(
      "Select user_id from users where email = $1 OR username = $2",
      [email, username]
    );
    if (userCheck.rows.length > 0) {
      return res
        .status(400)
        .json({ msg: "User with this email or username already exists" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    //save new user
    const newUser = await db.query(
      "Insert into users (username, email, password_hash) values ($1,$2,$3) returning user_id, username, email",
      [username, email, passwordHash]
    );

    // create and sign a jwt
    const payload = {
      user: {
        id: newUser.rows[0].user_id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "5h" },
      (err, token) => {
        if (err) throw err;
        res.status(200).json({ token });
      }
    );
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userResult = await db.query(
      "Select user_id, email, password_hash from users where email = $1",
      [email]
    );
    if (userResult.rows.length === 0) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    // compare provided password with stored hash
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const payload = {
      user: {
        id: user.user_id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "5h" },
      (err, token) => {
        if (err) throw err;
        res.status(200).json({ token });
      }
    );
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};
