const {app,BrowserWindow,ipcMain,Menu,shell}=require('electron'),path=require('path'),{spawn}=require('child_process'),engines={};
ipcMain.handle('explorer',async(_e,url,token)=>{
 const u=new URL(url);if(u.hostname!=='explorer.lichess.org')return{status:0,json:null};
 try{const r=await fetch(u,{headers:{Authorization:'Bearer '+token}});return{status:r.status,json:r.ok?await r.json():null}}catch(e){return{status:0,json:null}}});
ipcMain.handle('chesscom',async(_e,p)=>{if(typeof p!=='string'||!p.startsWith('/pub/player/'))return{status:0,json:null};try{const r=await fetch((process.env.CHESSCOM_API||'https://api.chess.com')+p,{headers:{'User-Agent':'ChessOpeningTrainer/1.0'}});return{status:r.status,json:r.ok?await r.json():null}}catch(e){return{status:0,json:null}}});
ipcMain.on('sf:start',(e,id,prof)=>{const cp=spawn(process.execPath,[path.join(__dirname,'engine',prof==='lite'?'stockfish-19-lite-single.js':'stockfish-19.js')],{env:{...process.env,ELECTRON_RUN_AS_NODE:'1'},stdio:['pipe','pipe','ignore']});let buf='';
 cp.stdout.on('data',d=>{buf+=d;const ls=buf.split('\n');buf=ls.pop();ls.forEach(l=>{if(!e.sender.isDestroyed())e.sender.send('sf:line',id,l.trim())})});cp.stdin.on('error',()=>{});engines[id]=cp});
ipcMain.on('sf:send',(e,id,c)=>{const p=engines[id];if(p&&p.stdin.writable)p.stdin.write(c+'\n')});
ipcMain.on('sf:stop',(e,id)=>{const p=engines[id];if(p){p.kill();delete engines[id]}});
app.on('will-quit',()=>Object.values(engines).forEach(p=>p.kill()));
function create(){const w=new BrowserWindow({width:1240,height:900,minWidth:760,minHeight:620,backgroundColor:'#312e2b',title:'Chess Opening Trainer',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js'),spellcheck:false,contextIsolation:true,nodeIntegration:false}});
 w.webContents.setWindowOpenHandler(({url})=>{if(/^https:/.test(url))shell.openExternal(url);return{action:'deny'}});w.loadFile('index.html')}
app.whenReady().then(()=>{if(process.platform!=='darwin')Menu.setApplicationMenu(null);create();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)create()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
