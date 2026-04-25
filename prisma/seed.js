const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const username = "admin";
  const password = "password123";
  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { username },
    update: { passwordHash },
    create: {
      username,
      passwordHash,
    },
  });

  console.log(`Admin user created/updated: ${user.username}`);
  console.log(`Password: ${password}`);

  // Seed some initial transcripts
  const initialTranscripts = [
    "Welcome to the Burtz Admin Dashboard. This is your first sample transcript generated during setup.",
    "The Gemini 1.5 Flash model provides fast and accurate audio-to-text conversion for your production needs.",
    "This dashboard is designed to be minimal, modern, and high-performance, using Next.js 14 server components."
  ];

  console.log("Seeding sample transcripts...");
  for (const text of initialTranscripts) {
    await prisma.transcript.create({
      data: {
        text,
        userId: user.id,
      }
    });
  }
  console.log("Done seeding transcripts.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
