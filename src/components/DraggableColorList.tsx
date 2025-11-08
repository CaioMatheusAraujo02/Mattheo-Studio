import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Trash2, GripVertical } from "lucide-react";
import { toast } from "sonner";

interface Color {
  id: number;
  hexColor: string;
  colorName?: string;
  order: number;
}

interface DraggableColorListProps {
  colors: Color[];
  onReorder: (colors: Color[]) => void;
  onRemove: (colorId: number) => void;
  editable?: boolean;
}

export default function DraggableColorList({
  colors,
  onReorder,
  onRemove,
  editable = true,
}: DraggableColorListProps) {
  const [draggedItem, setDraggedItem] = useState<number | null>(null);
  const [orderedColors, setOrderedColors] = useState(colors);

  const handleDragStart = (index: number) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const newColors = [...orderedColors];
    const draggedColor = newColors[draggedItem];
    newColors.splice(draggedItem, 1);
    newColors.splice(index, 0, draggedColor);

    setOrderedColors(newColors);
    setDraggedItem(index);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    onReorder(orderedColors);
  };

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success(`Cor ${color} copiada!`);
  };

  if (orderedColors.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Nenhuma cor adicionada ainda</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {orderedColors.map((color, index) => (
        <div
          key={color.id}
          draggable={editable}
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragEnd={handleDragEnd}
          className={`flex items-center gap-3 p-3 rounded-lg border ${
            editable ? "cursor-move hover:bg-gray-50" : ""
          } ${draggedItem === index ? "opacity-50 bg-gray-100" : ""}`}
        >
          {editable && (
            <GripVertical className="w-5 h-5 text-gray-400 flex-shrink-0" />
          )}

          <div
            className="w-12 h-12 rounded-md border-2 border-gray-300 flex-shrink-0"
            style={{ backgroundColor: color.hexColor }}
            title={color.colorName || color.hexColor}
          />

          <div className="flex-grow min-w-0">
            <p className="font-mono font-semibold text-sm">{color.hexColor}</p>
            {color.colorName && (
              <p className="text-xs text-gray-600 truncate">{color.colorName}</p>
            )}
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <Button
              onClick={() => copyColor(color.hexColor)}
              size="sm"
              variant="outline"
              className="w-9 h-9 p-0"
              title="Copiar cor"
            >
              <Copy className="w-4 h-4" />
            </Button>
            {editable && (
              <Button
                onClick={() => onRemove(color.id)}
                size="sm"
                variant="outline"
                className="w-9 h-9 p-0 text-red-600 hover:text-red-700"
                title="Remover cor"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
