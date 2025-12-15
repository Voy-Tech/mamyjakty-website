import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'
import { anyone } from '../access/anyone'

export const LeadMagnets: CollectionConfig = {
  slug: 'lead-magnets',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'accessType', 'updatedAt'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Plik do pobrania (PDF/MP3)',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'accessType',
      type: 'select',
      defaultValue: 'gated',
      options: [
        {
          label: 'Dostępne dla wszystkich',
          value: 'open',
        },
        {
          label: 'Wymagany Newsletter',
          value: 'gated',
        },
      ],
    },
  ],
}
