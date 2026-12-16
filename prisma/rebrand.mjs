// Rebrand teks di database dari "Fakultas Crypto" ke "GarapWeb3".
// Jalankan di jaringan Neon: npm run db:rebrand
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const replacements = [
  ['Fakultas Crypto', 'GarapWeb3'],
  ['FAKULTAS CRYPTO', 'GARAPWEB3'],
  ['fakultas crypto', 'garapweb3'],
];

function rebrand(value) {
  if (typeof value !== 'string') return value;
  let next = value;
  for (const [from, to] of replacements) {
    next = next.split(from).join(to);
  }
  return next;
}

let projectCount = 0;
let stepCount = 0;
let newsCount = 0;

try {
  const projects = await prisma.project.findMany();
  for (const project of projects) {
    const data = {};
    for (const key of ['name', 'shortDesc', 'description', 'rewardNote']) {
      const next = rebrand(project[key]);
      if (next !== project[key]) data[key] = next;
    }
    if (Object.keys(data).length > 0) {
      await prisma.project.update({ where: { id: project.id }, data });
      projectCount += 1;
    }
  }

  const steps = await prisma.step.findMany();
  for (const step of steps) {
    const data = {};
    for (const key of ['title', 'description']) {
      const next = rebrand(step[key]);
      if (next !== step[key]) data[key] = next;
    }
    if (Object.keys(data).length > 0) {
      await prisma.step.update({ where: { id: step.id }, data });
      stepCount += 1;
    }
  }

  const news = await prisma.newsArticle.findMany();
  for (const article of news) {
    const data = {};
    for (const key of ['title', 'excerpt', 'content']) {
      const next = rebrand(article[key]);
      if (next !== article[key]) data[key] = next;
    }
    if (Object.keys(data).length > 0) {
      await prisma.newsArticle.update({ where: { id: article.id }, data });
      newsCount += 1;
    }
  }

  console.log(`Rebrand DB done: ${projectCount} projects, ${stepCount} steps, ${newsCount} news`);
} catch (error) {
  console.error('Rebrand DB failed:', error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
