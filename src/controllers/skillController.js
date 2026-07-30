const prisma = require("../config/prisma");

// ================= CREATE SKILL =================
exports.createSkill = async (req, res) => {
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
    console.error("CREATE SKILL ERROR:", error);

    res.status(500).json({
      message: "Failed to create skill",
      error: error.message,
    });
  }
};

// ================= GET MY SKILLS =================
exports.getSkills = async (req, res) => {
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
    console.error("GET SKILLS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch skills",
      error: error.message,
    });
  }
};

// ================= GET ONE SKILL =================
exports.getSkillById = async (req, res) => {
  try {
    const { id } = req.params;

    const skill = await prisma.skill.findUnique({
      where: { id },
    });

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    res.status(200).json(skill);
  } catch (error) {
    console.error("GET SKILL ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch skill",
      error: error.message,
    });
  }
};

// ================= UPDATE SKILL =================
exports.updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, level } = req.body;

    const skill = await prisma.skill.update({
      where: { id },
      data: {
        title,
        description,
        level,
      },
    });

    res.status(200).json({
      message: "Skill updated successfully",
      skill,
    });
  } catch (error) {
    console.error("UPDATE SKILL ERROR:", error);

    res.status(500).json({
      message: "Failed to update skill",
      error: error.message,
    });
  }
};

// ================= DELETE SKILL =================
exports.deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.skill.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Skill deleted successfully",
    });
  } catch (error) {
    console.error("DELETE SKILL ERROR:", error);

    res.status(500).json({
      message: "Failed to delete skill",
      error: error.message,
    });
  }
};