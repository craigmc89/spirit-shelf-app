
import { NextResponse, type NextRequest } from "next/server";
const COOKIE="ss_auth", MSG="spirit-shelf-auth-v1";
async function expected(pw:string){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),{name:"HMAC",hash:"SHA-256"},false,["sign"]);const s=await crypto.subtle.sign("HMAC",k,new TextEncoder().encode(MSG));return Array.from(new Uint8Array(s)).map(b=>b.toString(16).padStart(2,"0")).join("")}
export async function middleware(req:NextRequest){const pw=process.env.SPIRIT_APP_PASSWORD||process.env.WINE_APP_PASSWORD;const path=req.nextUrl.pathname;
 if(path==="/login"||path.startsWith("/api/auth"))return NextResponse.next();
 if(!pw){if(path.startsWith("/api/"))return NextResponse.json({error:"SPIRIT_APP_PASSWORD is not set"},{status:503});return NextResponse.redirect(new URL("/login?setup=1",req.url))}
 const presented=req.cookies.get(COOKIE)?.value||"";const exp=await expected(pw);
 if(presented!==exp)return path.startsWith("/api/")?NextResponse.json({error:"Unauthorised"},{status:401}):NextResponse.redirect(new URL("/login",req.url));
 return NextResponse.next()}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico).*)"]};
