const router = require("express").Router();

const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");


// REGISTER

router.post("/register", async (req, res) => {

  try {

    const existingUser = await User.findOne({
      email: req.body.email,
    });

    if (existingUser) {
      return res.status(400).json({
        msg: "User already exists",
      });
    }

    const hashed = await bcrypt.hash(
      req.body.password,
      10
    );

    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashed,
    });

    res.json({
      msg: "User registered",
      user,
    });

  } catch (err) {

    res.status(500).json({
      error: err.message,
    });

  }

});


// LOGIN

router.post("/login", async (req, res) => {

  try {

    const user = await User.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res.status(400).json({
        msg: "User not found",
      });
    }

    const validPassword =
      await bcrypt.compare(
        req.body.password,
        user.password
      );

    if (!validPassword) {
      return res.status(400).json({
        msg: "Invalid password",
      });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "7d" },

      (err, token) => {

        if (err) throw err;

        res.json({
          token,
          user,
        });

      }
    );

  } catch (err) {

    res.status(500).json({
      error: err.message,
    });

  }

});


module.exports = router;