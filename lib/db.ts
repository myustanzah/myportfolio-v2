// // import "server-only";

// // import "dotenv/config";
// // import { PrismaClient } from "@/generated/prisma/client";
// // import { PrismaPg } from "@prisma/adapter-pg";
// // import { env } from "@/env.mjs";

// // // const connectionString = `${process.env.DATABASE_URL}`;
// // const connectionString = env.DATABASE_URL
// // const adapter = new PrismaPg({ connectionString });

// // const globalForPrisma = globalThis as unknown as {
// //   prisma: PrismaClient | undefined;
// // };

// // export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

// // if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// import "server-only";
// import { PrismaClient } from "@/generated/prisma/client";
// import { PrismaPg } from "@prisma/adapter-pg";
// import { env } from "@/env.mjs";

// const globalForPrisma = globalThis as unknown as {
//   prisma: PrismaClient | undefined;
// };

// function createPrismaClient() {
//   const connectionString = env.DATABASE_URL;
//   console.log("=== createPrismaClient called ===");
//   console.log("DATABASE_URL exists:", !!connectionString);
//   if (!connectionString) throw new Error("DATABASE_URL is not defined");
//   const adapter = new PrismaPg({ connectionString });
//   return new PrismaClient({ adapter });
// }

// export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

import "server-only";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}