import { Book, categoryInfo, Category } from '@/data/books';
import { BookCard } from './BookCard';
import { cn } from '@/lib/utils';

interface CategoryColumnProps {
  category: Category;
  books: Book[];
}

const categoryBgClass: Record<Category, string> = {
  science: 'bg-category-science',
  literature: 'bg-category-literature',
  history: 'bg-category-history',
  technology: 'bg-category-technology',
  'self-dev': 'bg-category-self-dev',
};

const categoryTextClass: Record<Category, string> = {
  science: 'text-category-science',
  literature: 'text-category-literature',
  history: 'text-category-history',
  technology: 'text-category-technology',
  'self-dev': 'text-category-self-dev',
};

export function CategoryColumn({ category, books }: CategoryColumnProps) {
  const info = categoryInfo[category];

  return (
    <div className={cn("flex-1 min-w-[280px] max-w-[320px] rounded-2xl p-4", categoryBgClass[category])}>
      {/* Category Header */}
      <div className="flex items-center gap-2 mb-4 animate-bounce-subtle">
        <span className="text-2xl">{info.icon}</span>
        <h2 className={cn("text-lg font-bold", categoryTextClass[category])}>
          {info.name}
        </h2>
        <span className="ml-auto bg-card/80 text-foreground text-xs font-medium px-2 py-1 rounded-full">
          {books.length}
        </span>
      </div>

      {/* Books Grid */}
      <div className="space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto custom-scrollbar pr-1">
        {books.map((book, index) => (
          <BookCard key={book.id} book={book} index={index} />
        ))}
      </div>
    </div>
  );
}
