import { Response, NextFunction } from 'express';
import Blog from '../models/Blog.js';
import AppError from '../utils/AppError.js';
import { AuthRequest } from '../middleware/authMiddleware.js';

export const createBlog = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {

    try {
        const { title, content, tags } = req.body;
        
        if (!title || !content) {
            return next(new AppError('Title and content are required', 400));
        }

        const blog = await Blog.create({
            title,
            content,
            tags: tags || '',
            author: req.userId,
        });

        res.status(201).json({
            statusCode: 201,
            message: 'Blog post created successfully',
            blog,
        });
    } catch (error) {
        next(error);
    }
};

export const getBlogById = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return next(new AppError('Blog post not found', 404));
        }

        res.status(200).json({
            statusCode: 200,
            message: 'Blog post fetched successfully',
            blog,
        });
    } catch (error) {
        next(error);
    }
};

export const updateBlog = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return next(new AppError('Blog post not found', 404));
        }

        if (String(blog.author) !== String(req.userId)) {
            return next(new AppError('You are not authorized to update this post', 403));
        }

        const { title, content, tags } = req.body;

        if (title) blog.title = title;
        if (content) blog.content = content;
        if (tags !== undefined) blog.tags = tags;

        await blog.save();

        res.status(200).json({
            statusCode: 200,
            message: 'Blog post updated successfully',
            blog,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteBlog = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return next(new AppError('Blog post not found', 404));
        }

        if (String(blog.author) !== String(req.userId)) {
            return next(new AppError('You are not authorized to delete this post', 403));
        }

        await blog.deleteOne();

        res.status(200).json({
            statusCode: 200,
            message: 'Blog post deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};

export const getAllBlogs = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        
        const limit = parseInt(req.query.limit as string) || 10;
       
        const search = req.query.search as string;

        const filter = search ? { title: { $regex: search, $options: 'i' } } : {};
       
        const total = await Blog.countDocuments(filter);
       
        const blogs = await Blog.find(filter)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        res.status(200).json({
            statusCode: 200,
            message: 'Blog posts fetched successfully',
            total,
            page,
            totalPages: Math.ceil(total / limit),
            blogs,
        });
    } catch (error) {
        next(error);
    }
};