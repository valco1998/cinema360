import Member from "../models/membersModel.js";

export const addMember = async (obj) => {
  try {
    const member = new Member(obj);
    return await member.save();
  } catch (error) {
    throw new Error('Error adding member: ' + error.message);
  }
};

export const getAllMembers = async () => {
  try {
    return await Member.find();
  } catch (error) {
    throw new Error('Error fetching members: ' + error.message);
  }
};

export const updateMemberById = async (id, obj) => {
  try {
    const result = await Member.findByIdAndUpdate(id, obj, { new: true });
    if (!result) {
      throw new Error('Member not found');
    }
    return result;
  } catch (error) {
    throw new Error('Error updating member: ' + error.message);
  }
};

export const deleteMemberById = async (id) => {
  try {
    const result = await Member.findByIdAndDelete(id);
    if (!result) {
      throw new Error('Member not found');
    }
    return result;
  } catch (error) {
    throw new Error('Error deleting member: ' + error.message);
  }
};
const membersRepo = {
    addMember,
    getAllMembers,
    updateMemberById,
    deleteMemberById
  };
  
  export default membersRepo;
  