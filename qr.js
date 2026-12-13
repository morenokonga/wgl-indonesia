// QR Model 2, version 5-L, byte mode, mask 0, one Reed-Solomon block.
function matrix(url) {
  const bytes = Array.from(new TextEncoder().encode(url));
  if (bytes.length > 106) throw Error("URL too long");
  const bits = [];
  function push(value, count) {
    for (let i=count-1; i>=0; i--) bits.push(value>>i & 1);
  }
  push(4,4); push(bytes.length,8);
  bytes.forEach(b=>push(b,8));
  push(0,4);
  const data=[];
  while(bits.length) data.push(bits.splice(0,8).reduce((a,b)=>a*2+b,0));
  for(let i=0;data.length<108;i++) data.push(i%2?17:236);
  function multiply(a,b){
    let r=0;
    while(b){
      if(b&1) r^=a;
      b>>=1;
      a=(a<<1)^((a&128)?285:0);
    }
    return r;
  }
  let g=[1],root=1;
  for(let i=0;i<26;i++){
    g=[...g,0].map((v,j)=>v^multiply(g[j-1]||0,root));
    root=multiply(root,2);
  }
  const ecc=Array(26).fill(0);
  for(const b of data){
    const lead=b^ecc.shift();
    ecc.push(0);
    for(let i=0;i<26;i++) ecc[i]^=multiply(lead,g[i+1]);
  }
  data.concat(ecc).forEach(b=>push(b,8));
  const m=Array.from({length:37},()=>Array(37).fill(null));
  for(let i=0;i<37;i++) m[6][i]=m[i][6]=1-i%2;
  for(const [x,y] of [[3,3],[33,3],[3,33],[30,30]]){
    const align=x===30,r=align?2:4;
    for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
      const d=Math.max(Math.abs(i),Math.abs(j));
      if(m[y+j]?.[x+i]===undefined) continue;
      m[y+j][x+i]=Number(align?d!==1:d!==2&&d!==4);
    }
  }
  for(let i=0;i<15;i++){
    const b=0x77c4>>i&1;
    m[i<6?i:i<8?i+1:i+22][8]=b;
    m[8][i<8?36-i:i===8?7:14-i]=b;
  }
  m[29][8]=1;
  let up=true,k=0;
  for(let x=36;x>0;x-=2){
    if(x===6)x--;
    for(let row=0;row<37;row++){
      const y=up?36-row:row;
      for(let col=x;col>=x-1;col--)if(m[y][col]===null)
        m[y][col]=(bits[k++]||0)^Number((y+col)%2===0);
    }
    up=!up;
  }
  return m;
}
function drawCode(){
  const canvas=document.querySelector("canvas"),ctx=canvas.getContext("2d");
  const url=new URL("wgl-73p615284b.html",location.href);
  const note=document.querySelector("#note"), download=document.querySelector("#download");
  if(url.protocol!=="https:" || ["localhost","127.0.0.1","[::1]"].includes(url.hostname) || url.href.length>106){
    const img=new Image();
    img.alt="Text QR code for WGL-73P615284B";
    img.style.width="min(90%,340px)";
    img.src=download.href="qr-text.png";
    canvas.replaceWith(img);
    note.textContent="Offline QR · Scan for text only. Open this page on your public HTTPS site to generate a link to the photo report.";
    return;
  }
  const modules=matrix(url.href);
  ctx.fillStyle="white";ctx.fillRect(0,0,900,900);
  ctx.fillStyle="black";
  modules.forEach((row,y)=>row.forEach((dark,x)=>{
    if(dark)ctx.fillRect((x+4)*20,(y+4)*20,20,20);
  }));
  note.textContent="Scan to view the gemstone photo and report.";
  document.querySelector("#target").textContent=url.href;
  download.href=canvas.toDataURL();
}
drawCode();
