PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS areas (
  id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, description TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS processes (
  id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, title TEXT NOT NULL, area_id TEXT REFERENCES areas(id),
  level TEXT NOT NULL DEFAULT 'processo', parent_id TEXT REFERENCES processes(id),
  objective TEXT NOT NULL DEFAULT '', scope TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
  owner TEXT NOT NULL DEFAULT '', participants TEXT NOT NULL DEFAULT '', frequency TEXT NOT NULL DEFAULT '',
  criticality TEXT NOT NULL DEFAULT 'media', status TEXT NOT NULL DEFAULT 'identificado',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_processes_area ON processes(area_id);
CREATE INDEX IF NOT EXISTS idx_processes_parent ON processes(parent_id);
CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY, process_id TEXT NOT NULL REFERENCES processes(id) ON DELETE CASCADE,
  code TEXT NOT NULL, title TEXT NOT NULL, kind TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'rascunho',
  version TEXT NOT NULL DEFAULT '1.0', external_url TEXT NOT NULL DEFAULT '', content TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS executions (
  id TEXT PRIMARY KEY, process_id TEXT NOT NULL REFERENCES processes(id),
  code TEXT NOT NULL UNIQUE, title TEXT NOT NULL, started_at TEXT NOT NULL,
  finished_at TEXT, responsible TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'em andamento',
  result TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY, process_id TEXT REFERENCES processes(id), execution_id TEXT REFERENCES executions(id),
  title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', responsible TEXT NOT NULL DEFAULT '',
  due_date TEXT, priority TEXT NOT NULL DEFAULT 'media', status TEXT NOT NULL DEFAULT 'pendente',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS occurrences (
  id TEXT PRIMARY KEY, process_id TEXT REFERENCES processes(id), execution_id TEXT REFERENCES executions(id),
  code TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'operacional', impact TEXT NOT NULL DEFAULT 'baixo',
  status TEXT NOT NULL DEFAULT 'aberta', action_taken TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, resolved_at TEXT
);
CREATE TABLE IF NOT EXISTS improvements (
  id TEXT PRIMARY KEY, process_id TEXT REFERENCES processes(id), occurrence_id TEXT REFERENCES occurrences(id),
  code TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'proposta', expected_result TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS audit_log (
  id TEXT PRIMARY KEY, entity_type TEXT NOT NULL, entity_id TEXT NOT NULL, action TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '', actor TEXT NOT NULL DEFAULT 'ambiente de testes',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO areas(id,name,description) VALUES
 ('area-atendimento','Atendimento ao público','Orientação, circulação e serviços aos usuários'),
 ('area-acervo','Gestão do acervo','Seleção, aquisição, tratamento, organização e preservação'),
 ('area-cultural','Ações culturais e educativas','Projetos, eventos, mediação e formação'),
 ('area-administrativa','Gestão administrativa','Planejamento, recursos, infraestrutura e rotinas internas'),
 ('area-digital','Recursos digitais e comunicação','Sistemas, serviços digitais e divulgação');