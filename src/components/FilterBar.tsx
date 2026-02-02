import { Category, categoryInfo } from '@/data/books';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  selectedCategories: Category[];
  onCategoryToggle: (category: Category) => void;
  selectedLevels: string[];
  onLevelToggle: (level: string) => void;
  onClearFilters: () => void;
  resultsCount: number;
}

const levels = [
  { id: 'beginner', label: 'Beginner', class: 'badge-beginner' },
  { id: 'intermediate', label: 'Intermediate', class: 'badge-intermediate' },
  { id: 'advanced', label: 'Advanced', class: 'badge-advanced' },
];

export function FilterBar({
  selectedCategories,
  onCategoryToggle,
  selectedLevels,
  onLevelToggle,
  onClearFilters,
  resultsCount,
}: FilterBarProps) {
  const hasActiveFilters = selectedCategories.length > 0 || selectedLevels.length > 0;

  return (
    <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-border">
      <div className="flex flex-wrap items-center gap-4">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Categories:</span>
          {(Object.keys(categoryInfo) as Category[]).map((category) => {
            const info = categoryInfo[category];
            const isSelected = selectedCategories.includes(category);
            return (
              <button
                key={category}
                onClick={() => onCategoryToggle(category)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                  isSelected
                    ? `bg-category-${category} text-category-${category} border-2 border-category-${category}`
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                <span className="mr-1">{info.icon}</span>
                {info.name}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-8 bg-border" />

        {/* Reading Levels */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Level:</span>
          {levels.map((level) => {
            const isSelected = selectedLevels.includes(level.id);
            return (
              <button
                key={level.id}
                onClick={() => onLevelToggle(level.id)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                  isSelected ? level.class : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {level.label}
              </button>
            );
          })}
        </div>

        {/* Clear & Count */}
        <div className="flex items-center gap-3 ml-auto">
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              Clear filters
            </Button>
          )}
          <span className="text-sm text-muted-foreground">
            {resultsCount} {resultsCount === 1 ? 'book' : 'books'}
          </span>
        </div>
      </div>
    </div>
  );
}
