import prisma from '../../config/db.config.js';
import logger from '../../config/logger.config.js';

export const logAuditAction = async ({ userId, action, entityType, entityId, details }) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entityType,
        entityId,
        details: details || {}
      }
    });
    
    // Also emit to Winston
    logger.info(`[AUDIT] ${action} - Entity: ${entityType}(${entityId}) User: ${userId}`);
  } catch (error) {
    logger.error(`[AUDIT] Failed to save audit log for action: ${action}`, error);
  }
};
