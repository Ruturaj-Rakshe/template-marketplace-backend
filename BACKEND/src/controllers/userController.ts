import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import * as bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";

class UserController {
  public async SignupUser(req: Request, res: Response): Promise<void> {
    try {
      const data = req.body;

      const existingUser = await prisma.user.findUnique({
        where: {
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
        },
      });

      if (existingUser) {
        res.status(400).json({ message: "User already exists" });
        return;
      }

      const saltRounds = 10;

      const hashedPassword = await bcrypt.hash(data.passwordHash, saltRounds);

      const newUser = await prisma.user.create({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          gender: data.gender,
          passwordHash: hashedPassword,
        },
      });

      if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in environment variables");
      }

      const token = jwt.sign(
        {
          userId: newUser.id,
          email: newUser.email,
          gender: newUser.gender,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.cookie("token_name", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 3600000 * 24 * 7,
        sameSite: "lax",
        path: "/",
      })
      const {passwordHash, ...userWithoutPassword} = newUser;
      res.status(201).json({ user: userWithoutPassword, token });

    } catch (error) {
        res.status(500).json({ message: "Error occured while signing up user", error });
    }
  }

  public async LoginUser(req: Request, res: Response): Promise<void> {
    try {
        const data = req.body;

        const user = await prisma.user.findFirst({
            where: { email: data.email }
        })

        if (!user) {
            res.status(400).json({ message: "Invalid email or password" });
            return; // Ensure the function exits after sending the response
        }

        const isPasswordValid = await bcrypt.compare(data.passwordHash, user.passwordHash);

        if(!isPasswordValid){
            res.status(400).json({message: "Invalid email or password"});
        }
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in environment variables");
        }

        const token = jwt.sign(
            {userId: user.id, email: user.email, gender: user.gender},
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        )
        res.cookie("token_name", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 3600000 * 24 * 7,
        sameSite: "lax",
        path: "/",
      })
      const {passwordHash, ...userWithoutPassword} = user;
      res.status(201).json({ user: userWithoutPassword, token });

    } catch (error) {
        res.status(500).json({ message: "Error occured while logging in user", error });
    }
  }

  async LogoutUser(req: Request, res: Response): Promise<void> {
    try {
      res.clearCookie("token_name", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      })
      res.status(200).json({ message: "User logged out successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error occured while logging out user", error });
    }
  }
}

export default new UserController();


