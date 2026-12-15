import mongoose from "mongoose";
const EventSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    isFree: {
      type: Boolean,
      default: true,
    },
    rsvpUrl: {
      type: String,
    },
    about: {
      type: String,
      required: true,
    },
    guests: {
      type: [{ name: String, role: String }],
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    expect: { type: [String] },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
  },
  { timestamps: true },
);
const Event = mongoose.model("Event", EventSchema);
export default Event;
