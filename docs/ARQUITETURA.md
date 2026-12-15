# Arquitetura inicial

## Visão geral
O mesmo Cloudflare Worker entrega a aplicação SPA compilada pelo Vite e atende a API sob o prefixo `/api`. O binding D1 é a persistência relacional. R2 será adicionado quando houver necessidade aprovada de anexos.

```text
Navegador
   |
   v
Cloudflare Worker
   |-- / e assets --> React SPA (dist/)
   |-- /api/* -----> API REST
                         |
                         v
                      D1 (SQLite)
```

## Decisões
- Frontend e API na mesma origem para simplificar CORS e implantação.
- D1 guarda metadados e registros estruturados; anexos binários não devem ser armazenados no banco.
- Referências a Pergamum, SEI e SUAP substituem cópias de dados e documentos que já têm sistema oficial.
- O identificador interno é UUID; códigos legíveis são gerados para consulta humana.
- A migração inicial cria tabelas para processos, documentos, execuções, tarefas, ocorrências, melhorias e auditoria.

## Segurança por fase
**Protótipo:** endpoints abertos e dados fictícios apenas. Não cadastrar informações institucionais internas nem dados pessoais.

**Antes de produção:** proteger o Worker com Cloudflare Access; validar identidade também na API; mapear e-mails autorizados para papéis internos; aplicar autorização por operação/área; registrar ator nos logs; restringir anexos; configurar backups e retenção. O Access é uma camada de perímetro, não substitui autorização interna.

## Ambientes
Manter banco D1, configuração e credenciais separados para teste e produção. Não apontar o protótipo público para o banco de produção.

## Publicação
O repositório contém a configuração de Worker Static Assets. A implantação depende da criação do banco D1 na conta Cloudflare autorizada e do preenchimento do ID real em `wrangler.toml`. Nenhum recurso Cloudflare ou domínio foi criado nesta etapa.