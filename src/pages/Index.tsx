import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { HeroBanner } from '@/components/HeroBanner';
import { FilterBar } from '@/components/FilterBar';
import { CategoryColumn } from '@/components/CategoryColumn';
import { books, getAllCategories, getBooksByCategory, Category } from '@/data/books';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        book.title.toLowerCase().includes(searchLower) ||
        book.author.toLowerCase().includes(searchLower) ||
        book.description.toLowerCase().includes(searchLower);

      // Category filter
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(book.category);

      // Level filter
      const matchesLevel =
        selectedLevels.length === 0 || selectedLevels.includes(book.readingLevel);

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchQuery, selectedCategories, selectedLevels]);

  const handleCategoryToggle = (category: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleLevelToggle = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSearchQuery('');
  };

  const categoriesToShow =
    selectedCategories.length > 0 ? selectedCategories : getAllCategories();

  return (
    <div className="min-h-screen bg-background">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <HeroBanner />

      <main className="container mx-auto px-4 py-6">
        {/* Filter Bar */}
        <FilterBar
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          selectedLevels={selectedLevels}
          onLevelToggle={handleLevelToggle}
          onClearFilters={handleClearFilters}
          resultsCount={filteredBooks.length}
        />

        {/* Books Grid */}
        <div className="mt-6">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-16">
              <span className="text-6xl mb-4 block">📭</span>
              <h3 className="text-xl font-semibold text-foreground mb-2">No books found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
              {categoriesToShow.map((category) => {
                const categoryBooks = filteredBooks.filter(
                  (book) => book.category === category
                );
                if (categoryBooks.length === 0) return null;
                return (
                  <CategoryColumn
                    key={category}
                    category={category}
                    books={categoryBooks}
                  />
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            📚 BookShelf — Discover your next great read
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
