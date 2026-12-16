// Cek sisa teks brand lama di database.
// Jalankan: npm run db:check-brand
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const needles = ['Fakultas Crypto', 'FAKULTAS CRYPTO', 'fakultas crypto'];
const hits = [];

function check(label, value) {
  if (typeof value !== 'string') return;
  for (const needle of needles) {
    if (value.includes(needle)) {
      hits.push(`${label} (${needle})`);
      break;
    }
  }
}

try {
  const projects = await prisma.project.findMany({
    select: { slug: true, name: true, shortDesc: true, description: true, rewardNote: true },
  });
  for (const project of projects) {
    check(`project:${project.slug}.name`, project.name);
    check(`project:${project.slug}.shortDesc`, project.shortDesc);
    check(`project:${project.slug}.description`, project.description);
    check(`project:${project.slug}.rewardNote`, project.rewardNote);
  }

  const steps = await prisma.step.findMany({
    select: { title: true, description: true },
  });
  for (const step of steps) {
    check('step.title', step.title);
    check('step.description', step.description);
  }

  const news = await prisma.newsArticle.findMany({
    select: { slug: true, title: true, excerpt: true, content: true },
  });
  for (const article of news) {
    check(`news:${article.slug}.title`, article.title);
    check(`news:${article.slug}.excerpt`, article.excerpt);
    check(`news:${article.slug}.content`, article.content);
  }

  if (hits.length > 0) {
    console.error(`Brand lama ditemukan di DB (${hits.length} tempat). Jalankan: npm run db:rebrand`);
    for (const hit of hits.slice(0, 20)) console.error(`- ${hit}`);
    process.exitCode = 1;
  } else {
    console.log('OK: tidak ada brand lama di database');
  }
} catch (error) {
  console.error('Brand check failed:', (error && error.message) || error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
