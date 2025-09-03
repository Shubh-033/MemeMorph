import { useEffect, useRef, useState } from 'react';
import { Canvas as FabricCanvas, IText, Image as FabricImage } from 'fabric';
import { 
  Type, 
  Download, 
  Palette, 
  Plus, 
  Minus, 
  Bold, 
  Italic,
  RotateCcw,
  Trash2,
  Move,
  MousePointer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { MemeTemplate } from '@/utils/fetchMemes';
import { downloadCanvasDirectly } from '@/utils/downloadMeme';
import { toast } from 'sonner';

interface MemeEditorProps {
  selectedMeme: MemeTemplate;
  onClose: () => void;
}

export const MemeEditor: React.FC<MemeEditorProps> = ({ selectedMeme, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeText, setActiveText] = useState<IText | null>(null);
  const [textValue, setTextValue] = useState('');
  const [fontSize, setFontSize] = useState(40);
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [isBold, setIsBold] = useState(true);
  const [isItalic, setIsItalic] = useState(false);
  const [tool, setTool] = useState<'select' | 'text'>('select');

  useEffect(() => {
    if (!canvasRef.current) return;

    // Initialize Fabric Canvas
    const canvas = new FabricCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
    });

    // Load the meme image
    FabricImage.fromURL(selectedMeme.url, {
      crossOrigin: 'anonymous',
    }).then((img) => {
      // Scale image to fit canvas
      const scaleX = canvas.width! / img.width!;
      const scaleY = canvas.height! / img.height!;
      const scale = Math.min(scaleX, scaleY);
      
      img.scale(scale);
      img.set({
        left: (canvas.width! - img.getScaledWidth()) / 2,
        top: (canvas.height! - img.getScaledHeight()) / 2,
        selectable: false,
        evented: false,
      });
      
      canvas.add(img);
      canvas.sendObjectToBack(img);
    }).catch((error) => {
      console.error('Error loading meme image:', error);
      toast.error('Failed to load meme image');
    });

    // Handle text selection
    canvas.on('selection:created', (e) => {
      const selected = e.selected?.[0];
      if (selected && selected.type === 'i-text') {
        setActiveText(selected as IText);
        setTextValue((selected as IText).text || '');
        setFontSize((selected as IText).fontSize || 40);
        setTextColor((selected as IText).fill as string || '#FFFFFF');
        setStrokeColor((selected as IText).stroke as string || '#000000');
        setStrokeWidth((selected as IText).strokeWidth || 2);
        setIsBold((selected as IText).fontWeight === 'bold');
        setIsItalic((selected as IText).fontStyle === 'italic');
      }
    });

    canvas.on('selection:updated', (e) => {
      const selected = e.selected?.[0];
      if (selected && selected.type === 'i-text') {
        setActiveText(selected as IText);
        setTextValue((selected as IText).text || '');
        setFontSize((selected as IText).fontSize || 40);
        setTextColor((selected as IText).fill as string || '#FFFFFF');
        setStrokeColor((selected as IText).stroke as string || '#000000');
        setStrokeWidth((selected as IText).strokeWidth || 2);
        setIsBold((selected as IText).fontWeight === 'bold');
        setIsItalic((selected as IText).fontStyle === 'italic');
      }
    });

    canvas.on('selection:cleared', () => {
      setActiveText(null);
    });

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, [selectedMeme]);

  const addText = () => {
    if (!fabricCanvas) return;

    const text = new IText('Add your text here', {
      left: fabricCanvas.width! / 2,
      top: 100,
      fontFamily: 'Impact, Arial Black, sans-serif',
      fontSize: fontSize,
      fill: textColor,
      stroke: strokeColor,
      strokeWidth: strokeWidth,
      fontWeight: isBold ? 'bold' : 'normal',
      fontStyle: isItalic ? 'italic' : 'normal',
      textAlign: 'center',
      originX: 'center',
      originY: 'center',
    });

    fabricCanvas.add(text);
    fabricCanvas.setActiveObject(text);
    setActiveText(text);
    setTextValue(text.text || '');
    toast.success('Text added! Click and drag to position it.');
  };

  const updateActiveText = () => {
    if (!activeText) return;

    activeText.set({
      text: textValue,
      fontSize: fontSize,
      fill: textColor,
      stroke: strokeColor,
      strokeWidth: strokeWidth,
      fontWeight: isBold ? 'bold' : 'normal',
      fontStyle: isItalic ? 'italic' : 'normal',
    });

    fabricCanvas?.renderAll();
  };

  useEffect(() => {
    updateActiveText();
  }, [textValue, fontSize, textColor, strokeColor, strokeWidth, isBold, isItalic]);

  const deleteSelectedText = () => {
    if (!activeText || !fabricCanvas) return;
    
    fabricCanvas.remove(activeText);
    setActiveText(null);
    setTextValue('');
    toast.success('Text deleted');
  };

  const resetCanvas = () => {
    if (!fabricCanvas) return;
    
    // Remove all text objects but keep the background image
    const objects = fabricCanvas.getObjects();
    objects.forEach(obj => {
      if (obj.type === 'i-text') {
        fabricCanvas.remove(obj);
      }
    });
    
    setActiveText(null);
    setTextValue('');
    toast.success('Canvas reset');
  };

  const downloadMeme = () => {
    if (!fabricCanvas || !canvasRef.current) return;

    try {
      // Deselect all objects before export
      fabricCanvas.discardActiveObject();
      fabricCanvas.renderAll();

      downloadCanvasDirectly(canvasRef.current, `meme-${Date.now()}`, 'png');
      toast.success('Meme downloaded successfully!');
    } catch (error) {
      console.error('Error downloading meme:', error);
      toast.error('Failed to download meme. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gradient">Edit Meme</h2>
          <p className="text-muted-foreground">{selectedMeme.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            onClick={downloadMeme} 
            className="gradient-button flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download
          </Button>
          <Button 
            variant="outline" 
            onClick={onClose}
            className="transition-all duration-300 hover:scale-105"
          >
            Back to Gallery
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Canvas */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6">
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="border border-border/30 rounded-lg shadow-medium max-w-full"
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          {/* Tool Selection */}
          <div className="glass-card p-4">
            <Label className="text-sm font-semibold mb-3 block">Tools</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={tool === 'select' ? 'default' : 'outline'}
                onClick={() => setTool('select')}
                className="flex items-center gap-2"
              >
                <MousePointer className="w-4 h-4" />
                Select
              </Button>
              <Button
                onClick={addText}
                className="accent-button flex items-center gap-2"
              >
                <Type className="w-4 h-4" />
                Add Text
              </Button>
            </div>
          </div>

          {/* Text Properties */}
          {activeText && (
            <div className="glass-card p-4 space-y-4">
              <Label className="text-sm font-semibold">Text Properties</Label>
              
              {/* Text Content */}
              <div>
                <Label className="text-xs text-muted-foreground">Content</Label>
                <Input
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="Enter your text..."
                  className="mt-1"
                />
              </div>

              {/* Font Size */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Font Size: {fontSize}px
                </Label>
                <Slider
                  value={[fontSize]}
                  onValueChange={(value) => setFontSize(value[0])}
                  min={12}
                  max={120}
                  step={2}
                  className="mt-2"
                />
              </div>

              {/* Colors */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground">Text Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="w-8 h-8 rounded border border-border cursor-pointer"
                    />
                    <Input
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Outline Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      value={strokeColor}
                      onChange={(e) => setStrokeColor(e.target.value)}
                      className="w-8 h-8 rounded border border-border cursor-pointer"
                    />
                    <Input
                      value={strokeColor}
                      onChange={(e) => setStrokeColor(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Stroke Width */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Outline Width: {strokeWidth}px
                </Label>
                <Slider
                  value={[strokeWidth]}
                  onValueChange={(value) => setStrokeWidth(value[0])}
                  min={0}
                  max={10}
                  step={1}
                  className="mt-2"
                />
              </div>

              {/* Style Options */}
              <div className="flex gap-2">
                <Button
                  variant={isBold ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setIsBold(!isBold)}
                  className="flex-1"
                >
                  <Bold className="w-4 h-4" />
                </Button>
                <Button
                  variant={isItalic ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setIsItalic(!isItalic)}
                  className="flex-1"
                >
                  <Italic className="w-4 h-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={deleteSelectedText}
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Canvas Actions */}
          <div className="glass-card p-4">
            <Label className="text-sm font-semibold mb-3 block">Canvas</Label>
            <div className="space-y-2">
              <Button
                variant="outline"
                onClick={resetCanvas}
                className="w-full flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Canvas
              </Button>
            </div>
          </div>

          {/* Instructions */}
          <div className="glass-card p-4">
            <Label className="text-sm font-semibold mb-2 block">Tips</Label>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Click "Add Text" to create new text</li>
              <li>• Select text to edit properties</li>
              <li>• Drag text to reposition</li>
              <li>• Use corners to resize text</li>
              <li>• Download when you're happy!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
