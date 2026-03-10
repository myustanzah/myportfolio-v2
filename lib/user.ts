import { prisma } from "@/lib/db";

export const getUserByEmail = async (email: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
      select: {
        name: true,
        emailVerified: true,
      },
    });

    return user;
  } catch {
    return null;
  }
};

export const getUserById = async (id: string) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });

    return user;
  } catch {
    return null;
  }
};

export const createUser = async (email: string, name: string) => {
  try {
    const user = await prisma.user.create({
      data: {
        id: crypto.randomUUID(),
        email,
        name,
      },
    });
    return user;
  } catch {
    return null;
  }
};
