import { useState, useEffect } from 'react';
import { Search, Loader2, Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MemeTemplate, fetchMemeTemplates } from '@/utils/fetchMemes';
import { toast } from 'sonner';

interface MemeSelectorProps {
  onSelectMeme: (meme: MemeTemplate) => void;
  selectedMeme?: MemeTemplate | null;
}

export const MemeSelector: React.FC<MemeSelectorProps> = ({ 
  onSelectMeme, 
  selectedMeme 
}) => {
  const [memes, setMemes] = useState<MemeTemplate[]>([]);
  const [filteredMemes, setFilteredMemes] = useState<MemeTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadMemes();
  }, []);

  useEffect(() => {
    // Filter memes based on search term
    if (searchTerm.trim()) {
      const filtered = memes.filter(meme =>
        meme.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMemes(filtered);
    } else {
      setFilteredMemes(memes);
    }
  }, [searchTerm, memes]);

  const loadMemes = async () => {
    try {
      setLoading(true);
      const memesData = await fetchMemeTemplates();
      setMemes(memesData);
      setFilteredMemes(memesData);
      toast.success(`Loaded ${memesData.length} meme templates!`);
    } catch (error) {
      console.error('Error loading memes:', error);
      toast.error('Failed to load memes. Using fallback templates.');
    } finally {
      setLoading(false);
    }
  };

  const handleMemeSelect = (meme: MemeTemplate) => {
    onSelectMeme(meme);
    toast.success(`Selected: ${meme.name}`);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="animate-pulse-glow">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground">Loading Memes...</h3>
          <p className="text-muted-foreground">Fetching viral templates</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="text"
            placeholder="Search meme templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card border-border/50 focus:border-primary/50 transition-all duration-300"
          />
        </div>
        {searchTerm && (
          <p className="text-center text-sm text-muted-foreground mt-2">
            Found {filteredMemes.length} memes matching "{searchTerm}"
          </p>
        )}
      </div>

      {/* Memes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredMemes.map((meme) => (
          <div
            key={meme.id}
            onClick={() => handleMemeSelect(meme)}
            className={`meme-card group relative ${
              selectedMeme?.id === meme.id 
                ? 'ring-2 ring-primary shadow-glow' 
                : ''
            }`}
          >
            {/* Selected Indicator */}
            {selectedMeme?.id === meme.id && (
              <div className="absolute -top-2 -right-2 z-10">
                <div className="bg-primary text-primary-foreground rounded-full p-1 shadow-glow animate-bounce-subtle">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
            )}

            {/* Meme Image */}
            <div className="aspect-square overflow-hidden rounded-lg bg-muted">
              <img
                src={meme.url}
                alt={meme.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  // Fallback for broken images
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23f3f4f6"/><text x="100" y="100" text-anchor="middle" dy=".3em" fill="%236b7280">Meme</text></svg>';
                }}
              />
            </div>

            {/* Meme Info */}
            <div className="mt-3">
              <h3 className="font-medium text-sm text-card-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300">
                {meme.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {meme.box_count} text {meme.box_count === 1 ? 'box' : 'boxes'}
              </p>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <div className="bg-primary text-primary-foreground px-3 py-1 rounded-lg text-sm font-medium">
                Create Meme
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredMemes.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold">No memes found</h3>
            <p className="text-sm">Try a different search term</p>
          </div>
        </div>
      )}
    </div>
  );
};