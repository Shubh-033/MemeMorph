import { Github, Heart, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-primary shadow-glow">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-gradient">MemeMorph</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Create viral memes with our modern, free meme generator. 
              No watermarks, no limits, just pure creativity.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 100+ Popular Meme Templates</li>
              <li>• Advanced Text Editor</li>
              <li>• High-Quality Downloads</li>
              <li>• Mobile & Desktop Responsive</li>
              <li>• Completely Free Forever</li>
            </ul>
          </div>

          {/* Credits */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">About</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                Built with modern web technologies for the best meme creation experience.
              </p>
              <div className="flex items-center gap-2">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 animate-pulse" />
                <span>by developers who love memes</span>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 MemeMorph. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span>Powered by Imgflip API</span>
            <span>•</span>
            <span>Built with React & Fabric.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
};