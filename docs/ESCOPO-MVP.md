# Escopo funcional — SIGP 0.1

## Objetivo
Dar forma a uma memória operacional da biblioteca: como os serviços funcionam, quais atividades estão em andamento, que dificuldades surgem e como o trabalho pode melhorar.

## Princípios
1. Registrar primeiro a prática real; padronizar depois de compreender o trabalho.
2. Não transformar o sistema em ferramenta de vigilância individual.
3. Não duplicar os registros oficiais mantidos no Pergamum, SEI ou SUAP.
4. Na fase aberta, trabalhar exclusivamente com dados fictícios ou públicos autorizados.
5. Preservar histórico: corrigir e versionar, não apagar evidências relevantes.

## Módulos previstos
- Cadastro e mapeamento: macroprocessos, processos, subprocessos e atividades.
- Documentação: POPs, instruções de trabalho, checklists, fluxogramas e versões.
- Execução: registros de serviços recorrentes, ações e projetos.
- Tarefas: responsáveis por função/equipe, prazos, prioridade e situação.
- Ocorrências: categoria, impacto, providências e vínculo com processo.
- Indicadores: cobertura documental, pendências, ocorrências e tempos pertinentes.
- Melhorias: proposta, avaliação, implementação e verificação.
- Conhecimento: materiais de capacitação, FAQ e orientações.
- Administração: perfis, permissões, auditoria, exportação e retenção.

## MVP implementado nesta entrega
- Painel com indicadores básicos.
- Cadastro de processos por área.
- Cadastro de tarefas e ocorrências.
- API REST inicial no Worker.
- Banco D1 com tabelas para processos, documentos, execuções, tarefas, ocorrências, melhorias e auditoria.
- Dados demonstrativos locais para avaliação visual sem backend.

## Próximas entregas
1. Editor de POPs/instruções, versionamento e aprovação.
2. Execuções de serviços e checklists.
3. Melhorias e indicadores configuráveis.
4. Autenticação Cloudflare Access e papéis internos antes de inserir conteúdo institucional restrito.
5. Armazenamento R2 para anexos autorizados e referências a sistemas oficiais.

## Fora do escopo da fase aberta
- Dados pessoais de usuários da biblioteca.
- Senhas, tokens ou credenciais.
- Cópias de processos administrativos/documentos oficiais.
- Informações operacionais internas não autorizadas para divulgação.
