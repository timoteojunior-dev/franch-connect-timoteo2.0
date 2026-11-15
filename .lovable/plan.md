# Painéis French Connect com base na referência

## Objetivo
Evoluir a aplicação existente para uma experiência de aprendizagem com navegação lateral em desktop e menu móvel, preservando autenticação, conteúdo, identidade e tema atual.

## Entrega
- Criar uma estrutura reutilizável para os painéis, com topo de pesquisa, perfil e ações existentes; adaptar a sidebar e os conteúdos ao perfil autenticado.
- Melhorar o painel do estudante com o progresso real já guardado, missão, próximos passos e atalhos para as aulas existentes.
- Disponibilizar um painel de professor apenas para contas aprovadas e um painel administrativo protegido exclusivamente para Super Administrador, sem contornar as permissões do banco.
- Apresentar funcionalidades sem dados ou implementação como indisponíveis/em preparação; não inventar rankings, notificações, horas de estudo, pagamentos ou métricas.
- Manter layouts utilizáveis em telemóvel, tablet e desktop, os temas atuais e os fluxos de navegação/autenticação.

## Verificação
Verificar acessos por perfil, destinos dos atalhos, estado vazio e dados reais, tema claro/escuro, navegação móvel e ausência de overflow horizontal; executar os testes aplicáveis e conferir o resultado da compilação.

## Nota de continuidade
A interface será integrada na aplicação TanStack existente. Não será criada uma página `index.html` independente, pois isso duplicaria a plataforma e deixaria de usar autenticação, rotas e dados já configurados.
