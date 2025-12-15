import { Request, Response } from "express";
import {
  getAllContents,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
} from "../services/content.service";

export const listContents = (_: Request, res: Response) => {
  res.json(getAllContents());
};

export const getContent = (req: Request, res: Response) => {
  const content = getContentById(req.params.id);
  if (!content) {
    return res.status(404).json({ message: "Conteúdo não encontrado" });
  }
  res.json(content);
};

export const create = (req: Request, res: Response) => {
  const { title, body, imageUrl } = req.body;

  if (!title || !body) {
    return res.status(400).json({ message: "Título e texto são obrigatórios" });
  }

  const content = createContent(title, body, imageUrl);
  res.status(201).json(content);
};

export const update = (req: Request, res: Response) => {
  const updated = updateContent(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ message: "Conteúdo não encontrado" });
  }
  res.json(updated);
};

export const remove = (req: Request, res: Response) => {
  const success = deleteContent(req.params.id);
  if (!success) {
    return res.status(404).json({ message: "Conteúdo não encontrado" });
  }
  res.status(204).send();
};
