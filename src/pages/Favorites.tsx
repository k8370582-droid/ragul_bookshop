import { useState } from 'react';
import { Header } from '@/components/Header';
import { BookCard } from '@/components/BookCard';
import { books } from '@/data/books';
import { useFavorites } from '@/hooks/useFavorites';
import { useAuth } from '@/hooks/useAuth';
import { Heart, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthModal } from '@/components/AuthModal';
import { Skeleton } from '@/components/ui/skeleton';

const Favorites = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { favorites, loading } = useFavorites();
  const { user } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const favoriteBooks = books.filter((book) => {
    const isFav = favorites.includes(book.id);
    if (!isFav) return false;

    // Apply search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase();
      return (
        book.title.toLowerCase().includes(searchLower) ||
        book.author.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        
        <div className="container mx-auto px-4 py-16 text-center">
          <Heart className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Save Your Favorite Books
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Sign in to save books to your favorites and access them from any device.
          </p>
          <Button onClick={() => setAuthModalOpen(true)} size="lg">
            <LogIn className="w-5 h-5 mr-2" />
            Sign In to Continue
          </Button>
        </div>

        <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Heart className="w-8 h-8 text-destructive fill-destructive" />
            My Favorites
          </h1>
          <p className="text-muted-foreground">
            {favoriteBooks.length} {favoriteBooks.length === 1 ? 'book' : 'books'} saved
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : favoriteBooks.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">💫</span>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? 'No matches found' : 'No favorites yet'}
            </h3>
            <p className="text-muted-foreground">
              {searchQuery
                ? 'Try a different search term'
                : 'Click the heart icon on any book to save it here'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {favoriteBooks.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
