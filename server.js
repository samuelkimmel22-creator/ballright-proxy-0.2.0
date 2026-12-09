const express=require("express"),cookieSession=require("cookie-session"),path=require("node:path");
const app=express(),PORT=process.env.PORT||3000;
if(!process.env.BALLRIGHT_PASSWORD||!process.env.SESSION_SECRET){console.error("Set BALLRIGHT_PASSWORD and SESSION_SECRET in hosting environment.");process.exit(1);}
app.disable("x-powered-by");app.set("trust proxy",1);app.use(express.json({limit:"10kb"}));
app.use(cookieSession({name:"br_session",keys:[process.env.SESSION_SECRET],httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:7*864e5}));
app.get("/login",(q,s)=>q.session?.ok?s.redirect("/"):s.sendFile(path.join(__dirname,"public/login.html")));
app.post("/api/login",(q,s)=>{if(typeof q.body.password!=="string"||q.body.password!==process.env.BALLRIGHT_PASSWORD)return s.status(401).json({error:"Incorrect password."});q.session={ok:true};s.json({ok:true});});
app.post("/api/logout",(q,s)=>{q.session=null;s.json({ok:true});});
app.use((q,s,n)=>{if(q.path==="/api/login"||q.path==="/login")return n();if(!q.session?.ok)return s.redirect("/login");n();});
app.use(express.static(path.join(__dirname,"public"),{index:"index.html"}));
app.listen(PORT,()=>console.log("BallRight Proxy 2.0 listening on "+PORT));