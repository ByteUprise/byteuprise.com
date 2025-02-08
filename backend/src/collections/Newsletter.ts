import { CollectionConfig } from "payload";

const News: CollectionConfig = {
  slug: "newsletter",
  labels: { singular: "News", plural: "News" },
  admin: { useAsTitle: "title" },
  access: { read: () => true },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "content",
      type: "richText",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "subscriptionCount",
      type: "number",
      defaultValue: 0,
      admin: { readOnly: true },
    },
  ],
};

export default News;
