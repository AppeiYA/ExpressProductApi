const express = require("express");
const { HashPassword, ComparePassword } = require("../utils/bcrypt");
const { SignToken } = require("../utils/jwt");

const router = express.Router();

const Users = [
  // {
  //     id: 0,
  //     name: "james",
  //     email: "james@mail.com",
  //     role: "admin",
  //     password: "user-password"
  // }
];

router.post("/auth/sign-up", async (req, res) => {
    try {
        const body = req.body;

        if (!body.name || !body.email || !body.password) {
          return res.status(422).json({
            message: "invalid",
          });
        }

        // hash password
        const hash = await HashPassword(body.password);

        const id = Users.length + 1;

        const newUser = {
          id: id,
          name: body.name,
          email: body.email,
          role:  body.role  || "user",
          password: hash,
        };

        Users.push(newUser);

        return res.status(201).json({
            message: "sign up successfull"
        })
    } catch (error) {
        return res.status(500).json({
          message: "internal server error",
        });
    }
  
});

router.post("/auth/login", async (req, res) => {
  try {
    const body = req.body;

    if (!body.email) {
      return res.status(422).json({
        message: "Email is missing",
      });
    }

    // check if user exists
    const user = Users.find((user) => user.email == body.email);
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    if (!body.password) {
      return res.status(422).json({
        message: "password is missing",
      });
    }

    // validate password
    const match = await ComparePassword(user.password, body.password);
    if (!match) {
      return res.status(401).json({
        message: "user unauthorized",
      });
    }

    // if match, sign token
    const token = await SignToken({
      user_id: user.id,
      email: user.email,
      role: user.role,
    });

    return res.status(200).json({
      message: "login successful",
      data: {
        user_id: user.id,
        email: user.email,
        role: user.role,
      },
      token: token,
    });

  } catch (err) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
});

module.exports={Users, router}