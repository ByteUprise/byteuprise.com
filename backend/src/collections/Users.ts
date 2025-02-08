// import { CollectionConfig } from 'payload';

// export const Users: CollectionConfig = {
//   slug: 'users',
//   auth: true, 
//   labels: {
//     singular: 'User',
//     plural: 'Users',
//   },
//   access: {
//     // Allow everyone to create users (e.g., sign-up)
//     create: () => true,

//     // Allow only authenticated users to read their data
//     read: ({ req: { user } }) => !!user,

//     // Allow only authenticated users to update their own data
//     update: ({ req: { user }, id }) => {
//       return user?.id === id || user?.role === 'admin'; // Self-update or admin
//     },

//     // Allow only admins to delete users
//     delete: ({ req: { user } }) => user?.role === 'admin',
//   },
//   fields: [
//     {
//       name: 'firstName',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'lastName',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'email',
//       type: 'email',
//       unique: true,
//       required: true,
//     },
//     {
//       name: 'role', // User roles: visitor, admin, etc.
//       type: 'select',
//       options: [
//         { label: 'Visitor', value: 'visitor' },
//         { label: 'Admin', value: 'admin' },
//       ],
      //defaultValue: 'visitor',
      //required: true,
    //},
    //{
      //name: 'profilePicture',
      //type: 'upload',
      //relationTo: 'media', // Assuming you have a `media` collection
     // required: false, // Optional
   // },
  //],
 

//};

import { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true, 
  labels: {
    singular: 'User',
    plural: 'Users',
  },
  access: {
    // Allow everyone to create users (e.g., sign-up)
    create: () => true,

    // Allow only authenticated users to read their data
    read: ({ req: { user } }) => !!user,

    // Allow only authenticated users to update their own data
    update: ({ req: { user }, id }) => {
      return user?.id === id || user?.role === 'admin'; // Self-update or admin
    },

    // Allow only admins to delete users
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'firstName',
      type: 'text',
      required: true,
    },
    {
      name: 'lastName',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      unique: true,
      required: true,
    },
    {
      name: 'role', // User roles: visitor, admin, etc.
      type: 'select',
      options: [
        { label: 'Visitor', value: 'visitor' },
        { label: 'Admin', value: 'admin' },
      ],
      defaultValue: 'visitor',
      required: true,
    },
    {
      name: 'profilePicture',
      type: 'upload',
      relationTo: 'media', // Assuming you have a `media` collection
      required: false, // Optional
    },
    {
      name: 'status',  // Tracking active users
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
      defaultValue: 'inactive',
      required: true,
    },
    {
      name: 'createdAt', // Tracking sign-up date
      type: 'date',
      admin: { readOnly: true },
      defaultValue: () => new Date(),
    },
  ],
};

export default Users;
