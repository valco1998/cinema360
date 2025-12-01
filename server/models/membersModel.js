import mongoose from "mongoose"
const membersSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  city: { type: String, required: true }
}, 
{ versionKey: false });

const Member = mongoose.model('Member', membersSchema);

export default Member;
