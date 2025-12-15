import { Content } from "../types/Content";
import { randomUUID } from "crypto";

const contents: Content[] = [];

export const getAllContents = (): Content[] => {
  return contents;
};

export const getContentById = (id: string): Content | undefined => {
  return contents.find((content) => content.id === id);
};

export const createContent = (
  title: string,
  body: string,
  imageUrl?: string
): Content => {
  const newContent: Content = {
    id: randomUUID(),
    title,
    body,
    imageUrl,
    createdAt: new Date(),
  };

  contents.push(newContent);
  return newContent;
};

export const updateContent = (
  id: string,
  data: Partial<Omit<Content, "id" | "createdAt">>
): Content | null => {
  const index = contents.findIndex((content) => content.id === id);
  if (index === -1) return null;

  contents[index] = {
    ...contents[index],
    ...data,
  };

  return contents[index];
};

export const deleteContent = (id: string): boolean => {
  const index = contents.findIndex((content) => content.id === id);
  if (index === -1) return false;

  contents.splice(index, 1);
  return true;
};
