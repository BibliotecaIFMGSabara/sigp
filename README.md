# SIGP — Sistema Integrado de Gestão de Processos

Aplicação web para documentar processos, acompanhar tarefas, registrar ocorrências e preservar o conhecimento institucional da Biblioteca do IFMG Campus Sabará.

> **Protótipo aberto de validação.** Não inserir dados pessoais, informações internas restritas, credenciais ou documentos oficiais. Utilize somente dados fictícios ou previamente autorizados.

## Stack
- React + TypeScript + Vite
- Cloudflare Workers (API e hospedagem de assets estáticos)
- Cloudflare D1 (SQLite gerenciado)
- Cloudflare R2 previsto para anexos em etapa posterior

## Executar localmente
```bash
npm install
npm run dev
```
A interface possui dados demonstrativos se a API não estiver disponível. Para testar persistência local, configure o D1 local pelo Wrangler e execute as migrations.

## Preparar Cloudflare
1. Crie um banco D1 chamado `sigp-biblioteca`.
2. Atualize `database_id` em `wrangler.toml`.
3. Execute `npx wrangler d1 migrations apply sigp-biblioteca --local`.
4. Para o banco remoto, execute `npx wrangler d1 migrations apply sigp-biblioteca --remote`.
5. Faça login no Wrangler e publique com `npm run deploy`.

Não publique o protótipo com dados reais. Antes de qualquer uso operacional, implementar autenticação, autorização por perfil, proteção de API, trilha de auditoria completa, backups e política institucional de retenção.

## Módulos desta primeira entrega
- Visão geral e indicadores básicos
- Cadastro e consulta de processos
- Cadastro de tarefas
- Registro de ocorrências
- Estrutura inicial do banco para documentos, execuções, melhorias e auditoria

## Sistemas oficiais
Pergamum, SEI e SUAP continuam sendo os sistemas oficiais para suas respectivas operações e documentos. O SIGP deve manter referências e instruções, evitando duplicar dados oficiais.

## Estrutura
- `src/`: interface React
- `worker/`: API Cloudflare Worker
- `migrations/`: estrutura SQL do D1
- `docs/`: especificações e decisões do projeto

## Estado
Versão 0.1.0 — base funcional para validação de navegação e primeiros registros fictícios.