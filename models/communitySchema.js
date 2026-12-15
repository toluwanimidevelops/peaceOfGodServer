import mongoose from "mongoose";
const communitySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      
    },
    phoneNumber: {
      type: String,
     
    },
    nearestBusStop: {
      type: String,
      
    },
    areYouAMember: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true },
);

const Community = mongoose.model("Community", communitySchema);
export default Community;
