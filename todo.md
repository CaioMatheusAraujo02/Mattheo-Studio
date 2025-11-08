# Small World Color Tool - TODO

## Autenticação e Usuários
- [x] Sistema de login com nome de usuário (nick do jogo) e senha
- [x] Criar tabelas de usuários no banco de dados
- [x] Implementar página de login/registro
- [ ] Implementar perfil de usuário
- [x] Sistema de amigos (adicionar/remover amigos) - Backend pronto

## Coletor de Cores
- [x] Interface para arrastar e colar imagens
- [x] Funcionalidade de lupa (magnifier) para coletar cores
- [x] Exibir cor em HTML (hex) ao clicar/passar sobre a imagem
- [ ] Histórico de cores coletadas - Backend pronto, falta integração
- [x] Copiar cor para clipboard

## Tutoriais e Texturas
- [x] Gerar texturas com IA (pele humana, árvore, madeira, compensado, mármores, etc)
- [x] Extrair paleta de cores de cada textura gerada
- [x] Página de tutoriais com passo a passo (6 tutoriais completos)
- [x] Exibir texturas com suas paletas de cores - Backend pronto
- [x] Criar ZIP com todo o site

## Paletas de Cores
- [ ] Criar paleta personalizada - Backend pronto
- [ ] Salvar paleta no banco de dados - Backend pronto
- [ ] Compartilhar paleta com amigos - Backend pronto
- [ ] Visualizar paletas compartilhadas - Backend pronto
- [ ] Editar paletas próprias
- [ ] Deletar paletas

## Sistema Social
- [ ] Adicionar amigos pelo nome de usuário - Backend pronto
- [ ] Listar amigos - Backend pronto
- [ ] Remover amigos - Backend pronto
- [ ] Visualizar paletas de amigos
- [ ] Receber paletas compartilhadas

## Interface e Design
- [x] Design responsivo
- [x] Navegação intuitiva
- [x] Tema visual apropriado para comunidade Small World
- [x] Componentes reutilizáveis

## Testes e Deploy
- [ ] Testar todas as funcionalidades
- [ ] Verificar responsividade em mobile
- [ ] Otimizar performance
- [ ] Preparar para publicação

## Novas Funcionalidades Solicitadas
- [x] Mudar nome do site para "Mattheo'Studio" - COMPLETO
- [x] Adicionar favoritos aos tutoriais - COMPLETO
- [x] Implementar drag-and-drop para reordenar cores - COMPLETO
- [x] Criar seção de comentários em tutoriais - COMPLETO
- [ ] Gerar ZIP final com tudo - EM PROGRESS

## Bugs Encontrados
- [x] Cores da lupa ficando pretas (#000000) - Canvas não desenhando corretamente (CORRIGIDO)
- [x] Nome do site mudando para "Mattheo'Studio" - Variável de ambiente incorreta (REQUER AJUSTE NO MANAGEMENT UI)

## Notas de Implementação
- Banco de dados: MySQL com Drizzle ORM
- Backend: tRPC com Express
- Frontend: React 19 com Tailwind CSS 4
- Autenticação: Manus OAuth + Sistema de login do jogo
- Texturas: 10 texturas geradas com IA (pele, madeira, mármores, etc)
- Cores: Extraídas automaticamente de cada textura
