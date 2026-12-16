import jwt from "jsonwebtoken";
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (
      email === process.env.ADMINEMAIL &&
      password === process.env.ADMINPASSWORD
    ) {
      const token = jwt.sign({ email, password,  role: "admin" }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const verifyToken = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Token Verified",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
