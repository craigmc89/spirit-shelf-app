
import { sql } from "@vercel/postgres";
const ROW_ID="main"; const MAX=50*1024*1024;
export type Envelope={savedAt?:number;bottles:unknown[];log?:unknown[];wishlist?:unknown[]};
export function configured(){return Boolean(process.env.POSTGRES_URL||process.env.POSTGRES_URL_NON_POOLING)}
async function ensure(){await sql`CREATE TABLE IF NOT EXISTS spirit_state (id TEXT PRIMARY KEY, data JSONB, updated_at TIMESTAMPTZ DEFAULT now())`}
export async function getState():Promise<Envelope|null>{if(!configured())throw new Error("DATABASE_NOT_CONFIGURED");await ensure();const r=await sql`SELECT data FROM spirit_state WHERE id=${ROW_ID}`;return r.rows[0]?.data??null}
export async function putState(body:Envelope){if(!configured())throw new Error("DATABASE_NOT_CONFIGURED");if(JSON.stringify(body).length>MAX)throw new Error("STATE_TOO_LARGE");await ensure();await sql`INSERT INTO spirit_state(id,data,updated_at) VALUES(${ROW_ID},${JSON.stringify(body)}::jsonb,now()) ON CONFLICT(id) DO UPDATE SET data=EXCLUDED.data,updated_at=now()`}
export function valid(b:any):b is Envelope{return b&&typeof b==="object"&&Array.isArray(b.bottles)&&b.bottles.every((x:any)=>x&&typeof x.name==="string")}
