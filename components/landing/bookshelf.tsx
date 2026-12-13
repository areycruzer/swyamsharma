import { Bookshelf as BookshelfDisplay } from "@/components/ui/bookshelf";
import { bookshelfConfig } from "@/config/books";
import { projectsConfig } from "@/config/projects";
import type { Book } from "@/config/types";

export function Bookshelf({ books }: { books: Book[] }) {
  const shelf = books.map((book) => {
    const project = projectsConfig.find((p) => p.id === book.id);
    const links = project?.links ?? [];
    const live = links.find((l) => l.kind === "live") ?? links.find((l) => !l.href.includes("github.com")) ?? links[0];
    return {
      ...book,
      cover: { ...book.cover, width: 640, height: 420 },
      preview: book.coverSourceUrl ?? book.cover.src,
      href: book.sourceUrl,
      liveUrl: live?.href,
      tagline: project?.tagline,
    };
  });

  return (
    <section
      className="border-t border-dashed pt-4"
      aria-label={bookshelfConfig.title}
    >
      <BookshelfDisplay
        books={shelf}
        defaultBookId={bookshelfConfig.defaultBookId}
        label={bookshelfConfig.title}
        emptyMessage={bookshelfConfig.empty}
        coverUnavailableMessage={bookshelfConfig.coverUnavailable}
        revealOnScroll
      />
    </section>
  );
}
