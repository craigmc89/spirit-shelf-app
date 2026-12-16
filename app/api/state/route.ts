
import { NextResponse } from "next/server";
import { getState, putState, valid } from "../../../lib/db";
export const runtime="nodejs"; export const dynamic="force-dynamic";
const H={"Cache-Control":"no-store"};
export async function GET(){try{const s=await getState();return NextResponse.json(s??{bottles:null},{headers:H})}catch(e:any){return NextResponse.json({error:e.message==="DATABASE_NOT_CONFIGURED"?"Database not set up yet — connect Vercel Postgres (see README)":"Could not load shelf"},{status:e.message==="DATABASE_NOT_CONFIGURED"?503:500,headers:H})}}
export async function PUT(req:Request){let body:any;try{body=await req.json()}catch{return NextResponse.json({error:"Bad request"},{status:400})}
 if(!valid(body))return NextResponse.json({error:"Envelope must have bottles array"},{status:400});
 try{if(typeof body.savedAt==="number"){const ex=await getState().catch(()=>null);const stored=ex&&typeof ex.savedAt==="number"?ex.savedAt:0;if(stored&&body.savedAt<stored)return NextResponse.json({error:"Stale snapshot",storedAt:stored},{status:409})}
 await putState(body);return NextResponse.json({ok:true,savedAt:body.savedAt??Date.now()})}catch(e:any){return NextResponse.json({error:e.message},{status:e.message==="DATABASE_NOT_CONFIGURED"?503:500})}}
