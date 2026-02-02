import { Book, categoryInfo, Category } from '@/data/books';
import { Heart, ExternalLink } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface BookCardProps {
  book: Book;
  index: number;
}

const categoryGlowClass: Record<Category, string> = {
  science: 'card-glow-science',
  literature: 'card-glow-literature',
  history: 'card-glow-history',
  technology: 'card-glow-technology',
  'self-dev': 'card-glow-self-dev',
};

const categoryBorderClass: Record<Category, string> = {
  science: 'border-category-science',
  literature: 'border-category-literature',
  history: 'border-category-history',
  technology: 'border-category-technology',
  'self-dev': 'border-category-self-dev',
};

const levelBadgeClass: Record<string, string> = {
  beginner: 'badge-beginner',
  intermediate: 'badge-intermediate',
  advanced: 'badge-advanced',
};

export function BookCard({ book, index }: BookCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { user } = useAuth();
  const isFav = isFavorite(book.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(book.id);
  };

  return (
    <div
      className={cn(
        "group relative bg-card rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 animate-slide-up opacity-0 border-2 border-transparent hover:border-opacity-50",
        categoryGlowClass[book.category],
        categoryBorderClass[book.category]
      )}
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
    >
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full transition-all duration-200",
            isFav
              ? "bg-destructive text-destructive-foreground"
              : "bg-card/80 text-muted-foreground hover:bg-card hover:text-destructive"
          )}
          title={user ? (isFav ? "Remove from favorites" : "Add to favorites") : "Login to save favorites"}
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-transform",
              isFav && "fill-current animate-pulse-heart"
            )}
          />
        </button>

        {/* Reading Level Badge */}
        <span
          className={cn(
            "absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs font-medium capitalize",
            levelBadgeClass[book.readingLevel]
          )}
        >
          {book.readingLevel}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {book.description}
        </p>

        {/* External Link */}
        <a
          href={book.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-1 text-sm font-medium transition-colors",
            `text-category-${book.category}`,
            "hover:underline"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          View on Amazon
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
