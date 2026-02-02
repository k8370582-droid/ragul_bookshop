import { Sparkles } from 'lucide-react';

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-12 px-4">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-science/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -left-10 w-32 h-32 bg-literature/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 right-1/4 w-48 h-48 bg-self-dev/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main Title */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary uppercase tracking-wide">
              Discover Your Next Great Read
            </span>
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 animate-fade-in">
            Explore{' '}
            <span className="bg-gradient-to-r from-science via-literature to-technology bg-clip-text text-transparent">
              50 Amazing Books
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in stagger-1">
            From groundbreaking science to timeless literature, curated for curious minds of all ages.
          </p>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in stagger-2">
            {[
              { emoji: '🔬', label: 'Science', color: 'bg-science-light text-science' },
              { emoji: '📖', label: 'Literature', color: 'bg-literature-light text-literature' },
              { emoji: '🏛️', label: 'History', color: 'bg-history-light text-history' },
              { emoji: '💻', label: 'Technology', color: 'bg-technology-light text-technology' },
              { emoji: '🌱', label: 'Self-Dev', color: 'bg-self-dev-light text-self-dev' },
            ].map((cat) => (
              <span
                key={cat.label}
                className={`px-4 py-2 rounded-full font-medium text-sm ${cat.color} transition-transform hover:scale-105`}
              >
                {cat.emoji} {cat.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
