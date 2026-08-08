const prisma = require("../config/prisma");

// Create Skill
const createSkill = async (req, res, next) => {
  try {
    const { title, description, level } = req.body;

    const skill = await prisma.skill.create({
      data: {
        title,
        description,
        level,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Skill created successfully",
      skill,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Skills of Logged-in User
const getAllSkills = async (req, res, next) => {
  try {
    const skills = await prisma.skill.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(skills);
  } catch (error) {
    next(error);
  }
};

// Get Skill by ID (Ownership Check)
const getSkillById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const skill = await prisma.skill.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    res.status(200).json(skill);
  } catch (error) {
    next(error);
  }
};

// Update Skill (Ownership Check)
const updateSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, level } = req.body;

    console.log("Skill ID:", id);
    console.log("Body:", req.body);
    console.log("User:", req.user);

    const existingSkill = await prisma.skill.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    console.log("Existing Skill:", existingSkill);

    if (!existingSkill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    const updatedSkill = await prisma.skill.update({
      where: { id },
      data: {
        title,
        description,
        level,
      },
    });

    console.log("Updated Skill:", updatedSkill);

    res.status(200).json({
      message: "Skill updated successfully",
      skill: updatedSkill,
    });

  }  catch (error) {
    console.error("========== UPDATE ERROR ==========");
    console.error(error);
    return res.status(500).json({
        success: false,
        message: error.message,
    });
}
};

// Delete Skill (Ownership Check)
const deleteSkill = async (req, res, next) => {
  try {
    const { id } = req.params;

    const existingSkill = await prisma.skill.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!existingSkill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    await prisma.skill.delete({
      where: {
        id,
      },
    });

    res.status(200).json({
      message: "Skill deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSkill,
  getAllSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
};