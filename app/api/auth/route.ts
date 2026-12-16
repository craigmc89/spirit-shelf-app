
import { NextResponse } from "next/server"; import { createHmac } from "crypto";
export const runtime="nodejs";
export async function POST(req:Request){const pw=process.env.SPIRIT_APP_PASSWORD||process.env.WINE_APP_PASSWORD;if(!pw)return NextResponse.json({error:"Password not set on server"},{status:503});
 const {password}=await req.json().catch(()=>({}));if(password!==pw)return NextResponse.json({error:"Wrong password"},{status:401});
 const cookie=createHmac("sha256",pw).update("spirit-shelf-auth-v1").digest("hex");
 const res=NextResponse.json({ok:true});res.cookies.set("ss_auth",cookie,{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*24*365,secure:process.env.NODE_ENV==="production"});return res}
