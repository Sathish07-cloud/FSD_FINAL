const User = require("../models/user");
exports.createUser = async (req, res) => {
  try {
    const { email, name, password, passwordHash, status, role } = req.body;
    const passwordValue = passwordHash || password;
    if (!email || !name || !passwordValue) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const createUser = await User.create({
      email,
      name,
      passwordHash: passwordValue,
      status,
      role,
    });
    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: createUser,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
