import { UserRepository } from "../repositories/UserRepository.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { createToken } from "../utils/jwt.js";

export const AuthService = {
  async register(data: any) {
    const userExists = await UserRepository.findByEmail(data.email);

    if (userExists) throw new Error("Email já cadastrado");

    const hashed = await hashPassword(data.password);

    const user = await UserRepository.create({
      name: data.name,
      email: data.email,
      password_hash: hashed
    });

    return user;
  },

  async login(email: string, password: string) {
    const user = await UserRepository.findByEmail(email);

    if (!user) throw new Error("Credenciais inválidas");

    const match = await comparePassword(password, user.password_hash);

    if (!match) throw new Error("Credenciais inválidas");

    const token = createToken({
      id: user.id,
      email: user.email
    });

    return { user, token };
  }
};
