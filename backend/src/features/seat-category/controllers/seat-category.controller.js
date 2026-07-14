import * as categoryService from '../services/seat-category.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createCategory = async (req, res, next) => {
  try {
    const { name, description, color, displayOrder } = req.body;
    const category = await categoryService.createCategory(
      { name, description, color, displayOrder }, 
      req.user.userId
    );
    sendSuccess(res, 201, { category });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const result = await categoryService.getCategories(req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    sendSuccess(res, 200, { category });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    // Explicitly allow-list the fields that can be updated
    const { name, description, color, displayOrder, isActive } = req.body;
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (color !== undefined) updateData.color = color;
    if (displayOrder !== undefined) updateData.displayOrder = displayOrder;
    if (isActive !== undefined) updateData.isActive = isActive;

    const category = await categoryService.updateCategory(req.params.id, updateData, req.user.userId);
    sendSuccess(res, 200, { category });
  } catch (error) {
    next(error);
  }
};

export const updateCategoryStatus = async (req, res, next) => {
  try {
    const category = await categoryService.updateCategoryStatus(req.params.id, req.body.isActive, req.user.userId);
    sendSuccess(res, 200, { category });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    await categoryService.deleteCategory(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};
