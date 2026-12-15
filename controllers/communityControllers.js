import Community from "../models/communitySchema.js";

export const JoinCommunity = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, nearestBusStop, areYouAMember } =
      req.body;
    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !nearestBusStop ||
      !areYouAMember
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Fill in all Required Field" });
    }
    const newCommunity = new Community.create({
      fullName,
      email,
      phoneNumber,
      nearestBusStop,
      areYouAMember,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
