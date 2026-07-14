import * as categoryRepo from '../repositories/seat-category.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const createCategory = async (data, adminId) => {
  // 1. Enforce global uniqueness on name
  const existingCategory = await categoryRepo.findCategoryByName(data.name);
  if (existingCategory) {
    throw new AppError(
      `A seat category named "${data.name}" already exists.`,
      409,
      ERROR_CODES.DUPLICATE_CATEGORY_NAME
    );
  }

  // 2. Auto-assign displayOrder if omitted
  if (data.displayOrder === undefined || data.displayOrder === null) {
    const maxOrder = await categoryRepo.findMaxDisplayOrder();
    data.displayOrder = maxOrder > 0 || maxOrder === 0 ? maxOrder + 1 : 1;
  }

  const newCategory = await categoryRepo.createCategory(data);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_CATEGORY_CREATED',
    entityType: 'SeatCategory',
    entityId: newCategory.id,
    details: { name: newCategory.name, displayOrder: newCategory.displayOrder }
  });

  return newCategory;
};

export const updateCategory = async (id, data, adminId) => {
  const existingCategory = await categoryRepo.findCategoryById(id);
  if (!existingCategory) {
    throw new AppError('Category not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // 1. Re-check name uniqueness if updated
  if (data.name && data.name !== existingCategory.name) {
    const duplicate = await categoryRepo.findCategoryByName(data.name);
    if (duplicate && duplicate.id !== id) {
      throw new AppError(
        `A seat category named "${data.name}" already exists.`,
        409,
        ERROR_CODES.DUPLICATE_CATEGORY_NAME
      );
    }
  }

  const updatedCategory = await categoryRepo.updateCategory(id, data);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_CATEGORY_UPDATED',
    entityType: 'SeatCategory',
    entityId: id,
    details: { updatedFields: Object.keys(data) }
  });

  return updatedCategory;
};

export const updateCategoryStatus = async (id, isActive, adminId) => {
  const existingCategory = await categoryRepo.findCategoryById(id);
  if (!existingCategory) {
    throw new AppError('Category not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // Future Rule Documented: Cannot be deactivated if assigned to Seats.
  // TODO: Verify against seats table once implemented.

  const updatedCategory = await categoryRepo.updateCategory(id, { isActive });

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_CATEGORY_STATUS_CHANGED',
    entityType: 'SeatCategory',
    entityId: id,
    details: { isActive }
  });

  return updatedCategory;
};

export const deleteCategory = async (id, adminId) => {
  const existingCategory = await categoryRepo.findCategoryById(id);
  if (!existingCategory) {
    throw new AppError('Category not found or already deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // Future Rule Documented: Block deletion if Seats or ShowPricings exist.
  // TODO: Check dependencies before deletion.

  await categoryRepo.softDeleteCategory(id);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_CATEGORY_DELETED',
    entityType: 'SeatCategory',
    entityId: id,
    details: { name: existingCategory.name }
  });
};

export const getCategoryById = async (id) => {
  const category = await categoryRepo.findCategoryById(id);
  if (!category) {
    throw new AppError('Category not found', 404, ERROR_CODES.NOT_FOUND);
  }
  return category;
};

export const getCategories = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  // Default limit to 10, max limit to 100
  let limit = parseInt(query.limit, 10) || 10;
  if (limit > 100) limit = 100;
  
  const skip = (page - 1) * limit;

  const where = {};

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } }
    ];
  }

  if (query.isActive !== undefined) {
    where.isActive = query.isActive === 'true';
  }

  const allowedSortFields = ['name', 'displayOrder', 'createdAt', 'updatedAt'];
  let sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'displayOrder';
  const sortOrder = query.sortOrder === 'desc' ? 'desc' : 'asc';

  const orderBy = { [sortBy]: sortOrder };

  const { categories, total } = await categoryRepo.findCategories(where, skip, limit, orderBy);

  return {
    data: categories,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};
