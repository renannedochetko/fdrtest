const API_URL = import.meta.env.VITE_API_URL;

export interface Content {
  id: string;
  title: string;
  body: string;
  imageUrl?: string;
  createdAt: string;
}

export async function fetchContents(): Promise<Content[]> {
  const response = await fetch(`${API_URL}/contents`);

  if (!response.ok) {
    throw new Error("Erro ao buscar conteúdos");
  }

  return response.json();
}
