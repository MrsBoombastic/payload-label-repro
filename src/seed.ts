import { getPayload } from 'payload'

import config from './payload.config'

const COUNT = Number(process.env.COUNT || 1500)
const payload = await getPayload({ config })

for (const collection of ['products', 'members', 'users'] as const) {
  await payload.delete({ collection, where: { id: { exists: true } }, overrideAccess: true })
}

await payload.create({
  collection: 'users',
  data: { email: 'dev@payloadcms.com', password: 'test' },
  overrideAccess: true,
})

const ids: (number | string)[] = []
for (let i = 1; i <= COUNT; i++) {
  const member = await payload.create({
    collection: 'members',
    data: { email: `member${String(i).padStart(4, '0')}@example.com` },
    overrideAccess: true,
  })
  ids.push(member.id)
}

await payload.create({
  collection: 'products',
  data: { title: `Product with ${COUNT} members`, members: ids },
  overrideAccess: true,
})

console.log(`Seeded ${COUNT} members. Log in as dev@payloadcms.com / test`)
process.exit(0)
