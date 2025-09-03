import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { MemeSelector } from '@/components/MemeSelector';
import { MemeEditor } from '@/components/MemeEditor';
import { Footer } from '@/components/Footer';
import { MemeTemplate, getRandomMeme } from '@/utils/fetchMemes';
import { toast } from 'sonner';
import { Sparkles, Zap, Image, Download } from 'lucide-react';

const Index = () => {
  const [selectedMeme, setSelectedMeme] = useState<MemeTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleSelectMeme = (meme: MemeTemplate) => {
    setSelectedMeme(meme);
    setIsEditing(true);
  };

  const handleRandomMeme = async () => {
    try {
      const randomMeme = await getRandomMeme();
      if (randomMeme) {
        setSelectedMeme(randomMeme);
        setIsEditing(true);
        toast.success(`Random meme selected: ${randomMeme.name}`);
      }
    } catch (error) {
      toast.error('Failed to get random meme');
    }
  };

  const handleCloseEditor = () => {
    setIsEditing(false);
    setSelectedMeme(null);
  };

  if (isEditing && selectedMeme) {
    return (
      <div className="min-h-screen bg-background">
        <Header onRandomMeme={handleRandomMeme} />
        <main className="py-8">
          <MemeEditor 
            selectedMeme={selectedMeme} 
            onClose={handleCloseEditor}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onRandomMeme={handleRandomMeme} />
      
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="animate-float">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-gradient">
                MemeMorph
              </h1>
              <div className="animate-float" style={{ animationDelay: '0.5s' }}>
                <Zap className="w-8 h-8 text-accent" />
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Create viral memes in seconds with our modern, free meme generator. 
              No watermarks, unlimited downloads, pure creativity.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Image className="w-4 h-4" />
                <span>100+ Templates</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Download className="w-4 h-4" />
                <span>Free Downloads</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="w-4 h-4" />
                <span>No Watermarks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decorations */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Main Content */}
      <main>
        <MemeSelector 
          onSelectMeme={handleSelectMeme} 
          selectedMeme={selectedMeme}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
