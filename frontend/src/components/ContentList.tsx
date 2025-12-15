import { useEffect, useState } from "react";
import { fetchContents } from "../services/api";
import type { Content } from "../services/api";

export default function ContentList() {
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContents()
      .then(setContents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-gray-500">
        Carregando conteúdos...
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      {contents.map((content) => (
        <article
          key={content.id}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          {content.imageUrl && (
            <img
              src={content.imageUrl}
              alt={content.title}
              className="w-full h-64 object-cover"
            />
          )}

          <div className="p-6 space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              {content.title}
            </h2>

            <p className="text-gray-600 leading-relaxed">{content.body}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
