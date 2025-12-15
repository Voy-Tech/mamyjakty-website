import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'
import { anyone } from '../access/anyone'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'videoUrl',
      type: 'text',
      required: true,
      label: 'YouTube URL',
      admin: {
        description: 'Wklej link do filmu na YouTube, a tytuł i miniaturka pobiorą się automatycznie.',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'thumbnailUrl',
      type: 'text',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, operation }) => {
        if (operation === 'create' || (operation === 'update' && data.videoUrl !== originalDoc.videoUrl)) {
          if (data.videoUrl) {
            try {
              const response = await fetch(`https://noembed.com/embed?url=${data.videoUrl}`)
              const json = await response.json()
              
              if (json.title) {
                data.title = json.title
              }
              if (json.thumbnail_url) {
                data.thumbnailUrl = json.thumbnail_url
              }
            } catch (error) {
              console.error('Error fetching YouTube metadata:', error)
              // We do not block the save, just log error
            }
          }
        }
        return data
      },
    ],
  },
}
