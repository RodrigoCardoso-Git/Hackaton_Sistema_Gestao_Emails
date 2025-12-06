import { prisma } from "../../config/prisma.js";

export const UserRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  create(data: any) {
    return prisma.user.create({ data });
  }
};
