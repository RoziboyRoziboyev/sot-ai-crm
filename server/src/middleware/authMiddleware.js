import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'sot_ai_crm_secret_jwt_key_2026';

/**
 * Middleware: Verify Bearer JWT Token
 */
export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Access Token Missing',
      message: 'Ushbu manzilga kirish uchun JWT token talab qilinadi.'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      error: 'Invalid Token',
      message: 'JWT token yaroqsiz yoki muddati o\'tgan.'
    });
  }
}

/**
 * Middleware: Role Guard (RBAC)
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const userRole = (req.user.role || '').toLowerCase();
    const isAllowed = allowedRoles.some(role => role.toLowerCase() === userRole);

    if (!isAllowed) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Ushbu amalni bajarish uchun huquqingiz yetarli emas.'
      });
    }

    next();
  };
}

export { JWT_SECRET };
