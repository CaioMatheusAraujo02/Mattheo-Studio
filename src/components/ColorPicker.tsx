import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface ColorPickerProps {
  onColorPicked?: (color: string) => void;
}

export default function ColorPicker({ onColorPicked }: ColorPickerProps) {
  const [image, setImage] = useState<string | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImage(event.target?.result as string);
          setColors([]);
        };
        reader.readAsDataURL(file);
      } else {
        toast.error("Por favor, selecione uma imagem válida");
      }
    }
  };

  const handleImagePaste = (e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const file = items[i].getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              setImage(event.target?.result as string);
              setColors([]);
            };
            reader.readAsDataURL(file);
          }
        }
      }
    }
  };

  useEffect(() => {
    window.addEventListener("paste", handleImagePaste);
    return () => window.removeEventListener("paste", handleImagePaste);
  }, []);

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("").toUpperCase();
  };

  const getColorAtPosition = (x: number, y: number): string | null => {
    if (!imageRef.current || !canvasRef.current) return null;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;

    const rect = imageRef.current.getBoundingClientRect();
    const scaleX = imageRef.current.naturalWidth / rect.width;
    const scaleY = imageRef.current.naturalHeight / rect.height;

    const imageX = Math.floor((x - rect.left) * scaleX);
    const imageY = Math.floor((y - rect.top) * scaleY);

    // Validar se está dentro dos limites
    if (imageX < 0 || imageY < 0 || imageX >= canvas.width || imageY >= canvas.height) {
      return null;
    }

    try {
      const imageData = ctx.getImageData(imageX, imageY, 1, 1);
      const data = imageData.data;
      return rgbToHex(data[0], data[1], data[2]);
    } catch (error) {
      console.error("Erro ao extrair cor:", error);
      return null;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!image) return;

    const x = e.clientX;
    const y = e.clientY;
    setCursorPos({ x, y });

    const color = getColorAtPosition(x, y);
    if (color) {
      setHoveredColor(color);
    }
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!hoveredColor) return;

    setColors([...colors, hoveredColor]);
    onColorPicked?.(hoveredColor);
    toast.success(`Cor ${hoveredColor} adicionada!`);
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0);
    }
  };

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success(`Cor ${color} copiada!`);
  };

  const removeColor = (index: number) => {
    setColors(colors.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setColors([]);
    setImage(null);
    setHoveredColor(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 border-2 border-dashed border-blue-300">
        <div
          onDrop={handleImageDrop}
          onDragOver={(e) => e.preventDefault()}
          className="text-center space-y-4"
        >
          {!image ? (
            <>
              <div className="text-4xl">📸</div>
              <h3 className="text-lg font-semibold">Arraste uma imagem aqui</h3>
              <p className="text-gray-600">ou cole uma imagem (Ctrl+V)</p>
              <p className="text-sm text-gray-500">Formatos suportados: PNG, JPG, GIF</p>
            </>
          ) : (
            <div className="space-y-4">
              <div className="relative inline-block">
                <img
                  ref={imageRef}
                  src={image}
                  alt="Imagem para coleta de cores"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setShowMagnifier(true)}
                  onMouseLeave={() => setShowMagnifier(false)}
                  onClick={handleImageClick}
                  onLoad={handleImageLoad}
                  className="max-h-96 rounded-lg cursor-crosshair shadow-lg"
                />
                <canvas ref={canvasRef} style={{ display: "none" }} />

                {showMagnifier && hoveredColor && (
                  <div
                    className="absolute w-16 h-16 border-4 border-white rounded-full shadow-lg pointer-events-none flex items-center justify-center"
                    style={{
                      left: `${cursorPos.x - 32}px`,
                      top: `${cursorPos.y - 32}px`,
                      backgroundColor: hoveredColor,
                      boxShadow: "0 0 0 2px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.3)",
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-lg">
                      {hoveredColor}
                    </div>
                  </div>
                )}
              </div>

              {hoveredColor && (
                <div className="text-center">
                  <p className="text-sm text-gray-600">Cor sob o cursor:</p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div
                      className="w-12 h-12 rounded-lg border-2 border-gray-300 shadow-md"
                      style={{ backgroundColor: hoveredColor }}
                    />
                    <span className="font-mono font-bold text-lg">{hoveredColor}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Clique na imagem para adicionar esta cor</p>
                </div>
              )}

              <Button onClick={clearAll} variant="outline" className="w-full">
                Carregar outra imagem
              </Button>
            </div>
          )}
        </div>
      </div>

      {colors.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">Cores Coletadas ({colors.length})</h3>
            <Button
              onClick={() => setColors([])}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Limpar
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {colors.map((color, index) => (
              <div
                key={index}
                className="space-y-2 p-3 rounded-lg border border-gray-200 hover:shadow-md transition"
              >
                <div
                  className="w-full h-20 rounded-md border-2 border-gray-300 cursor-pointer hover:border-gray-500 shadow-sm"
                  style={{ backgroundColor: color }}
                  onClick={() => copyColor(color)}
                />
                <p className="text-xs font-mono text-center select-all font-semibold">{color}</p>
                <div className="flex gap-1">
                  <Button
                    onClick={() => copyColor(color)}
                    size="sm"
                    variant="outline"
                    className="flex-1"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button
                    onClick={() => removeColor(index)}
                    size="sm"
                    variant="outline"
                    className="flex-1 text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
