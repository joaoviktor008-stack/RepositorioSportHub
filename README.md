# SportHub 🏃🚴

Aplicativo de gerenciamento de desempenho esportivo, treinos e eventos para atletas (focado em acessibilidade, UI moderna e dados cloud). Desenvolvido em Angular + Ionic + Firebase.

## Tecnologias Utilizadas

- Angular 20.x (Standalone Components)
- Ionic Framework 8.x
- Firebase Authentication e Firestore
- Reactive Forms

## Como Configurar (Firebase)

No arquivo `src/environments/environment.ts`, substitua o bloco `firebase` pelas chaves do seu projeto geradas no Console do Firebase. O banco de dados no Firestore deve possuir as coleções `workouts` e `events`. O Firebase Auth deve estar ativado com Email/Senha.

## Requisitos de Ambiente

- **Node.js**: As versões atuais do Angular requerem Node >=20.19. Certifique-se de estar utilizando Node `20.x` ou `22.x`. Caso tenha Node `18.x`, você pode usar ferramentas como `nvm` para instalar a versão 20.

## Comandos de Instalação e Execução

Para iniciar o projeto em sua máquina localmente:

1. **Instalar Dependências**
\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

2. **Rodar Localmente (Web)**
\`\`\`bash
npm start
\`\`\`
*(Se o ionic cli estiver global, você pode testar com `ionic serve`)*

3. **Gerar Versão (Build Web/Capacitor)**
\`\`\`bash
npm run build
\`\`\`

## Estrutura de Diretórios e Onde Foram Criados

Abaixo está o descritivo de onde os arquivos contidos foram criados para satisfazer a estrutura Standalone:
- **/core/models/**: Tipagens `user`, `workout`, `event`.
- **/core/services/**: `auth.service.ts` e `firestore.service.ts` encapsulando as chaves.
- **/core/guards/**: Proteção ao acessar as tabs via `auth.guard.ts`.
- **/pages/**: Cada tela (Login, Register, Dashboard, etc) num modelo "SFC - Single File Component" Standalone, para concisão neste ambiente, em formato injetável no `app.routes.ts`.

## Funcionalidades de Acessibilidade presentes:
- Contraste de cores primárias e secundárias ajustadas (`global.scss`).
- Forms com Aria-Labels (`labelPlacement="stacked"`, `labelPlacement="floating"`).
- Botões responsivos por design Ionic nativo, legíveis.
