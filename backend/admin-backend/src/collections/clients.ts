// collections/Clients.ts
import { CollectionConfig } from 'payload';

const Clients: CollectionConfig = {
  slug: 'clients',
  auth: true,
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
};

export default Clients;