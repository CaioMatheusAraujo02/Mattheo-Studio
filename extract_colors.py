import os
import json
from PIL import Image
from collections import Counter

def extract_dominant_colors(image_path, num_colors=8):
    """Extrai as cores dominantes de uma imagem"""
    try:
        img = Image.open(image_path)
        # Redimensionar para acelerar o processamento
        img = img.resize((100, 100))
        img = img.convert('RGB')
        
        # Obter todos os pixels
        pixels = list(img.getdata())
        
        # Contar frequência de cores
        color_counts = Counter(pixels)
        
        # Obter as cores mais comuns
        dominant_colors = color_counts.most_common(num_colors)
        
        # Converter para hex
        hex_colors = []
        for color, count in dominant_colors:
            r, g, b = color
            hex_color = f"#{r:02x}{g:02x}{b:02x}"
            hex_colors.append(hex_color)
        
        return hex_colors
    except Exception as e:
        print(f"Erro ao processar {image_path}: {e}")
        return []

def main():
    textures_dir = "/home/ubuntu/smallworld_color_tool/client/public/textures"
    output_file = "/home/ubuntu/smallworld_color_tool/textures_data.json"
    
    textures_data = {}
    
    # Processar cada textura
    for filename in sorted(os.listdir(textures_dir)):
        if filename.endswith(('.jpg', '.png')):
            filepath = os.path.join(textures_dir, filename)
            texture_name = os.path.splitext(filename)[0]
            
            print(f"Processando {filename}...")
            colors = extract_dominant_colors(filepath)
            
            textures_data[texture_name] = {
                "filename": filename,
                "colors": colors,
                "description": f"Textura de {texture_name.replace('_', ' ')}"
            }
    
    # Salvar em JSON
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(textures_data, f, indent=2, ensure_ascii=False)
    
    print(f"\nDados salvos em {output_file}")
    print(json.dumps(textures_data, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
