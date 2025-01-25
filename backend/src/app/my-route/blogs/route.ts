import { NextApiRequest, NextApiResponse } from 'next';
import payload from 'payload';
import { CollectionSlug } from 'payload'; // Import Payload's internal CollectionSlug

// Create a new blog post
export const createBlog = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const blog = await payload.create({
      collection: 'blogs' as CollectionSlug, // Explicitly cast 'blogs' to Payload's CollectionSlug type
      data: req.body,
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Error creating blog post' });
  }
};

// Get all blog posts
export const getBlogs = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const blogs = await payload.find({
      collection: 'blogs' as CollectionSlug, // Explicitly cast 'blogs' to Payload's CollectionSlug type
    });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching blog posts' });
  }
};

// Update a blog post by ID
export const updateBlog = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const blog = await payload.update({
      collection: 'blogs' as CollectionSlug, // Explicitly cast 'blogs' to Payload's CollectionSlug type
      id: req.query.id as string,
      data: req.body,
    });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Error updating blog post' });
  }
};

// Delete a blog post by ID
export const deleteBlog = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const blog = await payload.delete({
      collection: 'blogs' as CollectionSlug, // Explicitly cast 'blogs' to Payload's CollectionSlug type
      id: req.query.id as string,
    });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Error deleting blog post' });
  }
};
