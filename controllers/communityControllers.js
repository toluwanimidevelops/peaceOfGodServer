import Community from "../models/communitySchema.js";

// Join Community (Public)
export const JoinCommunity = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, nearestBusStop, areYouAMember } =
      req.body;

    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !nearestBusStop ||
      areYouAMember === undefined ||
      areYouAMember === ""
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Fill in all required fields" });
    }

    const newCommunity = await Community.create({
      fullName,
      email,
      phoneNumber,
      nearestBusStop,
      areYouAMember,
    });

    res.status(201).json({
      success: true,
      message: "Joined community successfully",
      data: newCommunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all community members (Admin)
export const GetAllCommunity = async (req, res) => {
  try {
    const allCommunity = await Community.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Community members retrieved successfully",
      data: allCommunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
