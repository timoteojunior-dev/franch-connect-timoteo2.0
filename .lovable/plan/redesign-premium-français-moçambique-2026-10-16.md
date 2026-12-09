# Redesign Premium — Français+ Moçambique

## Resumo

Elevar a experiência visual e interativa da plataforma ao nível de produtos como Duolingo, Notion e Linear, mantendo a identidade Vibrant Mosaic Fusion. O trabalho foca-se em polir o que já existe e preparar visualmente as secções futuras.

## O que muda agora

### 1. Design system premium (styles.css)

- Glassmorphism utilities (glass cards with backdrop-blur)
- Soft shadow tokens (elevated, floating)
- Smooth transitions and hover micro-interactions on all cards
- Animated gradient accent bar
- Better typography scale

### 2. Shell / Navbar inteligente

- Sticky header with backdrop-blur on scroll
- Active route indicator with animated underline
- Mobile bottom nav with active dot indicator
- Subtle entrance animation on page load

### 3. Home page premium

- Animated hero text (fade-in staggered)
- Shortcut cards with hover lift + glow effect
- Counters section (alunos, exercícios, palavras) with animated numbers
- Smoother visual hierarchy

### 4. Dashboard (Painel) melhorado

- Glassmorphism stat cards
- Circular progress ring for XP/level
- Mission cards with check animation
- Streak flame icon animated
- Better grid layout

### 5. Páginas de conteúdo polidas

- Percurso (aprender): lesson cards with progress dots, connected path visual
- Gramática: topic cards with level color coding
- Vocabulário: card flip micro-interaction on hover
- Praticar: tabbed interface (Leitura / Listening / Speaking / Escrita)
- Exames: resource cards with category badges

### 6. Novas secções "Em breve" na home e nav

- Professeur IA (chatbot placeholder)
- Culture française (gastronomia, cinema, música)
- Communauté (fórum, ranking)
- Blog
- Certificados
- Área Premium

### 7. Auth page polish

- Subtle floating shapes animation
- Input focus glow effects

## O que fica para fases futuras (estrutura preparada)

- IA integrada (Fase 3)
- Speaking / correção de pronúncia (Fase 3)
- Sistema completo de gamificação: medalhas, moedas, ranking (Fase 2-3)
- Comunidade / fórum / mensagens (Fase 4)
- Blog / marketplace / área do professor (Fase 4)
- PWA / app mobile (Fase 4)
- Modo imersão em francês (Fase 3)

## Detalhes técnicos

- All visual changes use semantic CSS tokens in `src/styles.css`
- Animations via CSS `@keyframes` and Tailwind utilities (no heavy JS animation libs)
- New utilities: `glass`, `card-hover`, `fade-in`, `slide-up`
- No new dependencies needed
- All pages keep light/dark mode support via existing token system
- Shell changes apply globally; page-specific polish in each route file
