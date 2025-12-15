import { Router } from "express";
import prisma from "../lib/prisma";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const contents = await prisma.contents.findMany({
      orderBy: {
        created_at: "desc",
      },
    });

    return res.json(contents);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao buscar conteúdos" });
  }
});

export default router;
