import mongoose from "mongoose";
const testimonySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    expression: {
      type: String,
    },
    phoneNumber: {
      type: String,
    },
    category: {
      type: String,
      enum: [
        "Healing & Health",
        "Financial Breakthrough",
        "Family & Relationships",
        "Spiritual Growth",
        "Career & Business",
        "Other",
      ],
      required: true,
    },
    testimony: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Testimony = mongoose.model("Testimony", testimonySchema);
export default Testimony;
