import membersRepo from '../repositories/membersRepo.js';

const createMember = async (obj) => {
    try {
        return await membersRepo.addMember(obj);
    } catch (error) {
        throw new Error('Error creating member: ' + error.message);
    }
};

const getAllMembers = async () => {
    try {
        return await membersRepo.getAllMembers();
    } catch (error) {
        throw new Error('Error fetching members: ' + error.message);
    }
};

const updateMemberById = async (id, obj) => {
    try {
        return await membersRepo.updateMemberById(id, obj);
    } catch (error) {
        throw new Error('Error updating member: ' + error.message);
    }
};

const deleteMemberById = async (id) => {
    try {
        return await membersRepo.deleteMemberById(id);
    } catch (error) {
        throw new Error('Error deleting member: ' + error.message);
    }
};

export default {
    createMember,
    getAllMembers,
    updateMemberById,
    deleteMemberById
  };
  