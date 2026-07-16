const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");

exports.getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        walletAddress: true,
        role: true,
        bio: true,
        github: true,
        linkedin: true,
        portfolio: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, walletAddress } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        walletAddress,
      },
      select: {
        id: true,
        name: true,
        email: true,
        walletAddress: true,
        role: true,
        bio: true,
        github: true,
        linkedin: true,
        portfolio: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create user",
      error: error.message,
    });
  }
};
exports.updateProfile = async (req, res) => {
  try {
    const { bio, github, linkedin, portfolio } = req.body;

    const updatedUser = await prisma.user.update({
      where: {
        id: req.user.id,
      },
      data: {
        bio,
        github,
        linkedin,
        portfolio,
      },
      select: {
        id: true,
        name: true,
        email: true,
        walletAddress: true,
        role: true,
        bio: true,
        github: true,
        linkedin: true,
        portfolio: true,
      },
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update profile",
      error: error.message,
    });
  }
};