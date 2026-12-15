interface Env { DB: D1Database; ASSETS: Fetcher; APP_ENV: string }
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const id = () => crypto.randomUUID();
const code = (prefix: string) => `${prefix}-${new Date().getFullYear()}-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
async function body(req: Request) { return await req.json() as Record<string, unknown>; }
export default {
 async fetch(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url), path = url.pathname;
  if (!path.startsWith("/api/")) return env.ASSETS.fetch(request);
  if (request.method === "OPTIONS") return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,PATCH,DELETE,OPTIONS", "access-control-allow-headers": "content-type" } });
  try {
   if (path === "/api/health") return json({ ok: true, environment: env.APP_ENV || "unknown", database: !!env.DB });
   if (path === "/api/dashboard" && request.method === "GET") {
    const [processes, tasks, occurrences, documents] = await Promise.all([
     env.DB.prepare("SELECT status, COUNT(*) total FROM processes GROUP BY status").all(),
     env.DB.prepare("SELECT status, COUNT(*) total FROM tasks GROUP BY status").all(),
     env.DB.prepare("SELECT status, COUNT(*) total FROM occurrences GROUP BY status").all(),
     env.DB.prepare("SELECT status, COUNT(*) total FROM documents GROUP BY status").all()
    ]);
    return json({ processes: processes.results, tasks: tasks.results, occurrences: occurrences.results, documents: documents.results });
   }
   if (path === "/api/areas" && request.method === "GET") return json((await env.DB.prepare("SELECT * FROM areas ORDER BY name").all()).results);
   if (path === "/api/processes" && request.method === "GET") return json((await env.DB.prepare("SELECT p.*, a.name area_name FROM processes p LEFT JOIN areas a ON a.id=p.area_id ORDER BY p.updated_at DESC").all()).results);
   if (path === "/api/processes" && request.method === "POST") {
    const b = await body(request), processId = id();
    if (!b.title || !b.area_id) return json({ error: "Informe o nome e a área do processo." }, 400);
    await env.DB.prepare("INSERT INTO processes(id,code,title,area_id,level,objective,scope,description,owner,frequency,criticality,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
     .bind(processId, code("PROC"), b.title, b.area_id, b.level || "processo", b.objective || "", b.scope || "", b.description || "", b.owner || "", b.frequency || "", b.criticality || "media", b.status || "identificado").run();
    await env.DB.prepare("INSERT INTO audit_log(id,entity_type,entity_id,action,summary) VALUES(?,?,?,?,?)").bind(id(),"process",processId,"create",`Processo criado: ${b.title}`).run();
    return json({ id: processId }, 201);
   }
   const processMatch = path.match(/^\/api\/processes\/([^/]+)$/);
   if (processMatch && request.method === "PATCH") {
    const b = await body(request);
    await env.DB.prepare("UPDATE processes SET title=COALESCE(?,title), objective=COALESCE(?,objective), scope=COALESCE(?,scope), description=COALESCE(?,description), owner=COALESCE(?,owner), frequency=COALESCE(?,frequency), criticality=COALESCE(?,criticality), status=COALESCE(?,status), updated_at=CURRENT_TIMESTAMP WHERE id=?")
     .bind(b.title ?? null,b.objective ?? null,b.scope ?? null,b.description ?? null,b.owner ?? null,b.frequency ?? null,b.criticality ?? null,b.status ?? null,processMatch[1]).run();
    return json({ ok: true });
   }
   if (path === "/api/tasks" && request.method === "GET") return json((await env.DB.prepare("SELECT t.*,p.title process_title FROM tasks t LEFT JOIN processes p ON p.id=t.process_id ORDER BY CASE t.status WHEN 'pendente' THEN 0 ELSE 1 END, t.due_date").all()).results);
   if (path === "/api/tasks" && request.method === "POST") {
    const b = await body(request); if (!b.title) return json({ error: "Informe o título da tarefa." },400);
    const taskId=id(); await env.DB.prepare("INSERT INTO tasks(id,process_id,title,description,responsible,due_date,priority) VALUES(?,?,?,?,?,?,?)").bind(taskId,b.process_id||null,b.title,b.description||"",b.responsible||"",b.due_date||null,b.priority||"media").run();
    return json({id:taskId},201);
   }
   const taskMatch=path.match(/^\/api\/tasks\/([^/]+)$/);
   if(taskMatch && request.method==="PATCH"){const b=await body(request);await env.DB.prepare("UPDATE tasks SET status=COALESCE(?,status),responsible=COALESCE(?,responsible),due_date=COALESCE(?,due_date) WHERE id=?").bind(b.status??null,b.responsible??null,b.due_date??null,taskMatch[1]).run();return json({ok:true});}
   if(path==="/api/occurrences" && request.method==="GET") return json((await env.DB.prepare("SELECT o.*,p.title process_title FROM occurrences o LEFT JOIN processes p ON p.id=o.process_id ORDER BY o.created_at DESC").all()).results);
   if(path==="/api/occurrences" && request.method==="POST"){const b=await body(request);if(!b.title)return json({error:"Informe o título da ocorrência."},400);const occurrenceId=id();await env.DB.prepare("INSERT INTO occurrences(id,process_id,code,title,description,category,impact) VALUES(?,?,?,?,?,?,?)").bind(occurrenceId,b.process_id||null,code("OCOR"),b.title,b.description||"",b.category||"operacional",b.impact||"baixo").run();return json({id:occurrenceId},201);}
   return json({ error: "Rota não encontrada." },404);
  } catch (error) { return json({ error: "Falha ao processar a solicitação.", detail: error instanceof Error ? error.message : String(error) },500); }
 }
};