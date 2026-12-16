
"use client";import {useState} from "react";
export default function Login(){const [pw,setPw]=useState("");const [err,setErr]=useState("");
 async function go(e:any){e.preventDefault();const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw})});if(r.ok)location.href="/";else setErr((await r.json().catch(()=>({}))).error||"Wrong password")}
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:20}}><form onSubmit={go} style={{width:"min(360px,100%)",background:"#171310",border:"1px solid #3a2f22",borderRadius:18,padding:28}}>
 <h1 style={{fontFamily:"Georgia,serif",margin:"0 0 6px"}}>My Spirit Shelf</h1><p style={{opacity:.75}}>Enter your shelf password.</p>
 <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" style={{width:"100%",boxSizing:"border-box",padding:12,borderRadius:10,border:"1px solid #55452e",background:"#0d0b09",color:"#f3ead9"}}/>
 {err&&<p style={{color:"#ff9d8a"}}>{err}</p>}<button style={{width:"100%",marginTop:14,padding:12,borderRadius:10,border:0,background:"#c9973f",color:"#171106",fontWeight:700}}>Open the shelf</button></form></main>}
