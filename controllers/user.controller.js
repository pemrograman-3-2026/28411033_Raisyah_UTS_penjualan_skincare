import bcrypt from 'bcrypt';
import { prisma } from '../lib/prisma.js';

export const register = async (req, res) => {
  try {
    const { username, password, no_telp } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username dan password wajib diisi',
      });
    }

    const isUsernameExist = await prisma.user.findUnique({
      where: { username },
    });

    if (isUsernameExist) {
      return res.status(400).json({
        message: 'Username already exist',
      });
    }

    const hashPassword = bcrypt.hashSync(password, 12);

    await prisma.user.create({
      data: {
        username,
        password: hashPassword,
        no_telp,
      },
    });

    return res.json({
      message: 'Register Successfully',
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return res.status(404).json({
        message: 'Username not found',
      });
    }

    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Incorrect Password',
      });
    }

    return res.json({
      message: 'Login successfully',
      data: {
        username: user.username,
        role: user.role,
        no_telp: user.no_telp,
      },
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};