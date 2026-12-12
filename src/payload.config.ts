import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { buildConfig } from 'payload'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'repro-secret',
  db: mongooseAdapter({ url: process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017/payload-label-repro' }),
  admin: { user: 'users' },
  collections: [
    { slug: 'users', auth: true, fields: [] },
    {
      slug: 'members',
      admin: { useAsTitle: 'email' },
      fields: [{ name: 'email', type: 'text', required: true }],
    },
    {
      slug: 'products',
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'title', type: 'text' },
        // Open a product with more than ~1000 members: everything after ~996 shows "Untitled - ID: …"
        { name: 'members', type: 'relationship', relationTo: 'members', hasMany: true },
      ],
    },
  ],
})
