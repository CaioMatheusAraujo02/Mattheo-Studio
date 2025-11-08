import { drizzle } from "drizzle-orm/mysql2";
import { tutorialTextures, textureColors } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

const texturesData = {
  "fabric_linen": {
    "filename": "fabric_linen.jpg",
    "colors": [
      "#cdcac5",
      "#cecbc6",
      "#d0cec9",
      "#cfccc7",
      "#cbc8c2",
      "#d5d3cf",
      "#cbc7c1",
      "#c9c5bf"
    ],
    "description": "Textura de tecido linho com tons naturais e neutros"
  },
  "granite": {
    "filename": "granite.jpg",
    "colors": [
      "#c6c8c9",
      "#c8c9c9",
      "#adaead",
      "#cacac8",
      "#c1c3c3",
      "#c6c6c4",
      "#c1c2c0",
      "#babcbd"
    ],
    "description": "Textura de granito com padrão de pontos minerais"
  },
  "grass": {
    "filename": "grass.jpg",
    "colors": [
      "#96924d",
      "#939649",
      "#a09f54",
      "#9ca155",
      "#a8a45e",
      "#8d9045",
      "#b5b37a",
      "#a4a859"
    ],
    "description": "Textura de grama natural com tons verdes e marrons"
  },
  "human_skin": {
    "filename": "human_skin.jpg",
    "colors": [
      "#ac7a60",
      "#af7c62",
      "#ae7c62",
      "#ae7e64",
      "#bb8e75",
      "#a66f56",
      "#ac7b62",
      "#ad7c62"
    ],
    "description": "Textura de pele humana com tons naturais"
  },
  "marble_black": {
    "filename": "marble_black.jpg",
    "colors": [
      "#141414",
      "#131313",
      "#121212",
      "#151515",
      "#161616",
      "#171717",
      "#111111",
      "#181818"
    ],
    "description": "Mármore preto com veios brancos elegantes"
  },
  "marble_white": {
    "filename": "marble_white.jpg",
    "colors": [
      "#dedede",
      "#dfdfdf",
      "#e0e0e0",
      "#e1e1e1",
      "#dddddd",
      "#e2e2e2",
      "#e3e3e3",
      "#dcdcdc"
    ],
    "description": "Mármore branco com veios cinzas sutis"
  },
  "plywood": {
    "filename": "plywood.jpg",
    "colors": [
      "#e5d2b4",
      "#e2ceaf",
      "#e1ccac",
      "#e1cbaa",
      "#e3cfb0",
      "#d8b893",
      "#e4d1b2",
      "#e0c9a8"
    ],
    "description": "Compensado com camadas visíveis e tons quentes"
  },
  "rust_metal": {
    "filename": "rust_metal.jpg",
    "colors": [
      "#5c3c34",
      "#342523",
      "#3e2a27",
      "#5f3e38",
      "#59413f",
      "#432e2d",
      "#634a44",
      "#432c26"
    ],
    "description": "Metal enferrujado com tons avermelhados e marrons"
  },
  "tree_bark": {
    "filename": "tree_bark.jpg",
    "colors": [
      "#3e3a37",
      "#292622",
      "#282420",
      "#595450",
      "#322e29",
      "#4b433e",
      "#171410",
      "#3e3a36"
    ],
    "description": "Casca de árvore com padrões naturais e rachaduras"
  },
  "wood_oak": {
    "filename": "wood_oak.jpg",
    "colors": [
      "#895427",
      "#8a5528",
      "#8b5629",
      "#875226",
      "#855125",
      "#824e23",
      "#8d582a",
      "#885326"
    ],
    "description": "Madeira carvalho polida com tons quentes e veios"
  }
};

async function seed() {
  try {
    console.log("Iniciando população do banco de dados com texturas...");
    
    for (const [key, data] of Object.entries(texturesData)) {
      console.log(`Inserindo textura: ${key}`);
      
      const result = await db.insert(tutorialTextures).values({
        name: key,
        filename: data.filename,
        description: data.description,
        category: "material"
      });
      
      const textureId = result.insertId;
      
      for (let i = 0; i < data.colors.length; i++) {
        await db.insert(textureColors).values({
          textureId: textureId,
          hexColor: data.colors[i],
          order: i
        });
      }
    }
    
    console.log("✓ Texturas inseridas com sucesso!");
  } catch (error) {
    console.error("Erro ao inserir texturas:", error);
    process.exit(1);
  }
}

seed();
