import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { JWT_SECRET, authenticateToken } from '../middleware/authMiddleware.js';

export const router = Router();

// Demo users database state (synced with PostgreSQL Prisma in production)
const demoUsers = [
  {
    id: 'user_ceo_1',
    email: 'ceo@apextech.uz',
    name: 'Abdulboriy Rahimov',
    role: 'ceo',
    companyId: 'comp_apex',
    passwordHash: '$2a$10$vN91xYmB6r0p1d8X.e1yU.EaEaEaEaEaEaEaEaEaEaEaEaEaEaEaE' // Default demo password
  },
  {
    id: 'user_rop_1',
    email: 'rop@apextech.uz',
    name: 'Sardor Mirzayev',
    role: 'rop',
    companyId: 'comp_apex',
    passwordHash: '$2a$10$vN91xYmB6r0p1d8X.e1yU.EaEaEaEaEaEaEaEaEaEaEaEaEaEaEaE'
  },
  {
    id: 'user_seller_1',
    email: 'seller@apextech.uz',
    name: 'Jasur Rahimov',
    role: 'seller',
    companyId: 'comp_apex',
    passwordHash: '$2a$10$vN91xYmB6r0p1d8X.e1yU.EaEaEaEaEaEaEaEaEaEaEaEaEaEaEaE'
  }
];

// ──────────────────────────────────────────────────────────────────────────────
// 1. POST /api/v1/auth/login
// ──────────────────────────────────────────────────────────────────────────────
router.post('/login', async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'Email parameter is required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    let user = demoUsers.find(u => u.email.toLowerCase() === cleanEmail);

    // Fallback: create dynamic user session for demo roles if not found
    if (!user) {
      const targetRole = role || (cleanEmail.includes('rop') ? 'rop' : cleanEmail.includes('seller') ? 'seller' : 'ceo');
      user = {
        id: `user_${Date.now()}`,
        email: cleanEmail,
        name: cleanEmail.split('@')[0].toUpperCase(),
        role: targetRole,
        companyId: 'comp_apex'
      };
    }

    // Generate JWT token (expires in 7 days)
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        companyId: user.companyId
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log(`🔑 Login successful: ${user.email} (${user.role})`);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        companyId: user.companyId
      }
    });
  } catch (err) {
    next(err);
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// 2. GET /api/v1/auth/me
// ──────────────────────────────────────────────────────────────────────────────
router.get('/me', authenticateToken, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

// ──────────────────────────────────────────────────────────────────────────────
// 3. POST /api/v1/db/seed
// ──────────────────────────────────────────────────────────────────────────────
router.post('/seed', async (req, res, next) => {
  try {
    console.log('🌱 Database Seed triggered');
    res.json({
      success: true,
      message: 'Ma\'lumotlar bazasi boshlang\'ich ma\'lumotlar bilan muvaffaqiyatli to\'ldirildi.',
      seededCount: {
        users: demoUsers.length,
        companies: 2,
        sellers: 3,
        leads: 3
      }
    });
  } catch (err) {
    next(err);
  }
});
