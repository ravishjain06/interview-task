import { Router } from 'express';
import { createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog } from '../controller/blogController.js';
import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = Router();

router.route('/create').post(isAuthenticated, createBlog);
router.route('/:id').get(isAuthenticated, getBlogById);
router.route('/update/:id').patch(isAuthenticated, updateBlog);
router.route('/delete/:id').delete(isAuthenticated, deleteBlog);
router.route('/get/all/blog').get(isAuthenticated, getAllBlogs);

export default router;
