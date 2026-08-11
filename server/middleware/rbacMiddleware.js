const { AppError } = require('./errorHandler');

const ROLES = {
  PATIENT: 'PATIENT',
  CLINICIAN: 'CLINICIAN',
  LAB_ADMIN: 'LAB_ADMIN',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN'
};

const ROLE_HIERARCHY = {
  PATIENT: 1,
  CLINICIAN: 2,
  LAB_ADMIN: 3,
  ADMIN: 4,
  SUPER_ADMIN: 5
};

/**
 * Enforces minimum role level from server-side JWT identity
 */
function requireRole(minRole) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new AppError('Unauthorized: Authentication required.', 401, 'UNAUTHORIZED'));
    }

    const userLevel = ROLE_HIERARCHY[req.user.role] || 0;
    const requiredLevel = ROLE_HIERARCHY[minRole] || 5;

    if (userLevel < requiredLevel) {
      return next(new AppError(`Forbidden: Action requires minimum role '${minRole}'.`, 403, 'FORBIDDEN'));
    }

    next();
  };
}

module.exports = {
  ROLES,
  requireRole
};
