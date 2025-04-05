// collections/Blogs.ts
import { CollectionConfig } from 'payload'; // Using 'payload' instead of 'payload/types' as a fallback

const Blogs: CollectionConfig = {
  slug: 'blogs',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedDate', 'author'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'All', value: 'all' },
        { label: 'Career Advice', value: 'career-advice' },
        { label: 'Tech Updates', value: 'tech-updates' },
        { label: 'Industry News', value: 'industry-news' },
        { label: 'Development Tips', value: 'development-tips' },
        { label: 'Resume Tips', value: 'resume-tips' },
      ],
      defaultValue: 'all',
      required: true,
      label: 'Category',
    },
    {
      name: 'featuredImage',
      type: 'text', // Changed to text for image URL instead of upload
      required: true,
      label: 'Featured Image URL',
    },
    {
      name: 'readTime',
      type: 'number',
      required: true,
      label: 'Read Time (minutes)',
      min: 1,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Content',
    },
    {
      name: 'author',
      type: 'text', // Changed to text for author name instead of relationship
      required: true,
      label: 'Author',
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
      label: 'Published Date',
      defaultValue: new Date().toISOString(),
    },
  ],
};

export default Blogs;