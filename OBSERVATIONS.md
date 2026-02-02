# Observações do Projeto

## Processo de Desenvolvimento
O desenvolvimento seguiu uma abordagem incremental,
priorizando inicialmente as funcionalidades principais, regras de negócio,
segurança e controle de acesso.
Essa estratégia foi adotada com base em experiências anteriores
no desenvolvimento de sistemas completos,
onde uma base sólida facilita a evolução contínua do produto.

## Experiência Prévia
A abordagem adotada neste projeto é resultado de experiências anteriores
em projetos similares, como o desenvolvimento de sistemas de gestão
para clínicas, nos quais a priorização de regras de negócio,
segurança e estabilidade se mostrou fundamental para o sucesso do sistema.

Essas experiências influenciaram diretamente as decisões técnicas,
principalmente na separação clara entre frontend e backend
e na centralização das regras críticas no servidor.

## Uso Consciente de IA
Ferramentas de IA foram utilizadas como apoio durante o desenvolvimento,
principalmente o Claude Code, para revisão de código,
sugestões de melhorias e esclarecimento de dúvidas técnicas.

## Organização e Versionamento
O versionamento foi realizado com commits pequenos,
descritivos e semânticos, facilitando o entendimento do histórico do projeto.
Branches foram utilizadas para organizar o fluxo de desenvolvimento
e reduzir riscos durante a implementação.

## Docker e Ambiente de Desenvolvimento
O projeto utiliza Docker Compose para padronizar o ambiente de desenvolvimento,
incluindo a aplicação e o banco de dados PostgreSQL.

A utilização do Docker tem como objetivos:
- Simplificar a execução do projeto
- Evitar problemas de configuração de ambiente
- Garantir consistência entre diferentes ambientes de desenvolvimento

Essa abordagem facilita tanto o processo de avaliação
quanto a colaboração futura.

## Pontos de Atenção
- O backend é tratado como a única fonte de verdade do sistema.
- Todas as validações e regras de permissão são aplicadas no backend.
- O frontend não possui lógica sensível de autorização.
- Respostas de erro foram pensadas para não expor informações sensíveis.

## Considerações sobre a Interface
A interface do sistema foi mantida propositalmente simples nesta etapa.
A prioridade esteve na entrega correta das funcionalidades,
na estabilidade do sistema e na clareza dos fluxos principais.

Essa decisão permite que o frontend evolua de forma incremental,
com melhorias visuais e de experiência do usuário,
sem impacto nas regras de negócio já estabelecidas.

## Evoluções Futuras
Com mais tempo, o projeto poderia evoluir nos seguintes pontos:
- Implementação de testes automatizados
- Refinamento da experiência do usuário
- Paginação, ordenação e otimizações de performance
- Uso mais extensivo de bibliotecas de componentes

## Considerações Finais
O projeto foi desenvolvido buscando equilíbrio entre qualidade técnica,
clareza de código e aderência aos requisitos propostos,
aplicando aprendizados de experiências anteriores
e mantendo abertura para evolução contínua.
