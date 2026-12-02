const express = require("express");
const router = express.Router();
const {
  createUser,
  getAllUsers,
  blockUser,
  deleteUser,
} = require("../controller/userController");
router.post("/createUser", createUser);
router.get("/getAllUsers", getAllUsers);
router.post("/blockUser", blockUser);
router.delete("/deleteUser", deleteUser);
module.exports = router;
