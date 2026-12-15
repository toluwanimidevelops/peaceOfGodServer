import Testimony from "../models/testimonySchema.js";

export const postTestimony = async (req, res) => {
  try {
    const { fullName, email, expression, phoneNumber, category, testimony } =
      req.body;
    if (!fullName || !category || !testimony) {
      return res.status(400).json({
        success: false,
        message: "Fill in all required field",
      });
    }
    const newTestimony = await Testimony.create({
      fullName,
      email,
      expression,
      phoneNumber,
      category,
      testimony,
    });
    res.status(201).json({
      success: true,
      message: "Joined community successfully",
      data: newTestimony,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get all Testimony (Admin)
export const GetAllTestimony = async (req, res) => {
  try {
    const allTestimony = await Testimony.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Testimony retrieved successfully",
      data: allTestimony,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
