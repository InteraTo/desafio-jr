# Anotação Técnica do Projeto

## Visão Geral
Este projeto consiste em uma aplicação web no formato SPA voltada para o gerenciamento de animais de estimação de um petshop.
O foco principal da implementação está na solidez do backend, regras de negócio, segurança e controle de acesso, priorizando
qualidade técnica e manutenibilidade.

## Arquitetura
A aplicação foi desenvolvida utilizando Next.js, centralizando frontend e backend no mesmo repositório.
O backend é exposto por meio de API Routes, responsável por autenticação, validações, regras de negócio e controle de permissões.
O frontend atua exclusivamente como camada de apresentação e consumo da API.

Essa abordagem simplifica o deploy, reduz acoplamentos desnecessários e facilita a manutenção em projetos de pequeno e médio porte.

## Backend
O backend foi projetado com foco em:
- Separação clara de responsabilidades
- Validações centralizadas
- Segurança e controle de acesso

A autenticação é baseada em JWT, garantindo que apenas usuários autenticados acessem rotas privadas.
Todas as operações sensíveis (edição e exclusão de animais) passam por validação de permissão no backend,
assegurando que um usuário não possa modificar dados criados por outro.

Tentativas de acesso indevido retornam códigos de erro apropriados (403 ou 404), evitando vazamento de informações.

## Modelagem de Dados
A modelagem segue um relacionamento 1:N entre usuários e animais.
Cada animal possui um identificador único e armazena informações próprias, além dos dados do seu respectivo dono.
O identificador do usuário autenticado é utilizado como referência para controle de autoria e permissões.

## Validações
As validações de entrada e regras de negócio são realizadas no backend utilizando Zod.
O frontend realiza apenas validações de usabilidade, não sendo considerado fonte de confiança.
Essa abordagem garante consistência e segurança independentemente do cliente que consome a API.

## Pesquisa
A funcionalidade de busca permite pesquisar, em uma única requisição, pelo nome do animal ou pelo nome do dono.
Essa lógica é tratada no backend, garantindo resultados consistentes e escaláveis.

## Aparência e Interface
A interface do sistema foi propositalmente mantida simples nesta etapa.
A prioridade do desenvolvimento foi a implementação correta das funcionalidades, regras de negócio,
segurança e estrutura do projeto.

A escolha por uma interface mais enxuta permite:
- Reduzir complexidade inicial
- Facilitar manutenção
- Garantir foco na lógica de domínio

A estrutura visual atual foi pensada para ser facilmente evoluída,
permitindo a adição futura de componentes mais elaborados, melhorias de UX e uso mais extensivo de bibliotecas de UI.

## Boas Práticas
- Uso de TypeScript para tipagem forte
- Commits semânticos e organizados
- Organização de pastas visando escalabilidade
- Backend não depende de validações do frontend

## Limitações Conhecidas
- Testes automatizados não implementados nesta versão
- Paginação e ordenação não implementadas
- Interface visual simples, priorizando funcionalidade

## Possíveis Melhorias
- Implementação de testes de integração
- Paginação e ordenação na listagem de animais
- Evolução da interface com foco em UX
- Melhoria no tratamento de erros e feedbacks visuais
