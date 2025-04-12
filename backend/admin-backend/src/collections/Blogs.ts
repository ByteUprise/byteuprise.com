import { CollectionConfig } from 'payload';

const Blogs: CollectionConfig = {
  slug: 'blogs',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'author', 'publishedDate', 'readTime'],
    group: 'Content',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Blog Title',
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Career Advice', value: 'career-advice' },
        { label: 'Tech Updates', value: 'tech-updates' },
        { label: 'Industry News', value: 'industry-news' },
        { label: 'Development Tips', value: 'development-tips' },
        { label: 'Interviews', value: 'interviews' },
        { label: 'Resume Tips', value: 'resume-tips' },
        { label: 'Data Science', value: 'data-science' },
        { label: 'UX Design', value: 'ux-design' },
        { label: 'DevOps', value: 'devops' },
      ],
      required: true,
      label: 'Category',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'admins',
      required: true,
      label: 'Author',
    },
    {
      name: 'readTime',
      type: 'number',
      required: true,
      label: 'Read Time (minutes)',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Content',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Featured Image',
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
      label: 'Published Date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      label: 'Featured Blog',
      defaultValue: false,
    },
  ],
  timestamps: true,
};

export default Blogs;