const fs=require('fs'),E=e=>[e],I=v=>Array.isArray(v),T=Math.trunc,A=process.env.MAKEFUN_INPUT_DIR||'/input',B=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const tn=v=>{if(v==null)return 0;if(typeof v!='string')return I(v)?v:+v;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?\d*\.?\d+([eE][+-]?\d+)?$/.test(s))return E('#VALUE!');return p?+s/100:+s};
const tt=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':I(v)?v:+v.toPrecision(15)+'';
const tb=v=>{if(v==null)return false;if(typeof v!='string')return I(v)?v:!!v;return{true:1,false:0}[v.toLowerCase()]??E('#VALUE!')};
const ty=v=>v===+v?0:typeof v=='string'?1:2;
const cp=(a,b)=>{let x=ty(a),y=ty(b);if(a==null&&b==null)return 0;if(a==null){a=[0,'',false][y];x=y}if(b==null){b=[0,'',false][x];y=x}if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
let C,V,G,RF;
function PF(q){
let s=q,p=0;RF=[];
const sp=()=>{while(s[p]==' ')p++};
function R(){sp();let m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(p));if(!m)return null;p+=m[0].length;let c=m[1].charCodeAt(0)%32-1,r=+m[2];RF.push(c*1000+r);return[3,c,r,c,r]}
function P(){
let c=s[p];
if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(s.slice(p));if(!m)return[9];p+=m[0].length;return[1,m[1].replace(/""/g,'"')]}
if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return[0,+m[0]]}
if(c=='('){p++;let e=X();if(s[p]==')')p++;return e}
let r=R();
if(r){sp();if(s[p]==':'){p++;let t=R();if(t){let x=[r[1],t[1]].sort((a,b)=>a-b),y=[r[2],t[2]].sort((a,b)=>a-b);for(let q=y[0];q<=y[1];q++)for(let z=x[0];z<=x[1];z++)RF.push(z*1000+q);return[4,x[0],y[0],x[1],y[1]]}}return r}
let a=p;while(p<s.length&&/[A-Za-z]/.test(s[p]))p++;
let w=s.slice(a,p).toUpperCase();
sp();
if(s[p]=='('){p++;let g=[];if(s[p]!=')')for(;;){g.push(X());if(s[p]!=',')break;p++}if(s[p]==')')p++;return[5,w,g]}
if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];
return[9]}
function B(nx,f){let l=nx();for(;;){sp();let o=f();if(!o)return l;let r=nx();l=[6,o,l,r]}}
const S=()=>{sp();return(s[p]=='-'||s[p]=='+')?[7,s[p++],S()]:P()};
const U=()=>{let l=S();while((sp(),s[p]=='%')){p++;l=[8,l]}return l};
const Z=['^','*/','+-','&'].reduce((y,o)=>()=>B(y,()=>o.includes(s[p])?s[p++]:null),U);
const X=()=>B(Z,()=>{let t=s.substr(p,2);if(t=='<='||t=='>='||t=='<>'){p+=2;return t}return'=<>'.includes(s[p])?s[p++]:null});
return X();
}
function cl(k){let v=C[k];if(v==null)return null;if(!v.f)return v;if(k in V)return V[k];if(G[k])return V[k]=E('#CIRC!');return V[k]=ev(v.f)}
function ev(n){if(n[0]<3)return n[1];let t=n[0];
if(t==3)return cl(n[1]*1000+n[2]);
if(t==4||t==9)return E(t==4?'#VALUE!':'#NAME?');
if(t==6)return bn(n[1],n[2],n[3]);
if(t==5)return ca(n[1],n[2]);
if(t==7&&n[1]=='+')return ev(n[2]);
let v=tn(ev(t==7?n[2]:n[1]));
return I(v)?v:t==8?v/100:-v}
function bn(o,a,b){
a=ev(a);if(I(a))return a;
b=ev(b);if(I(b))return b;
if(o=='&')return tt(a)+tt(b);
if('+-*/^'.includes(o)){
a=tn(a);b=tn(b);if(I(a))return a;if(I(b))return b;
let r=o=='/'?b==0?E('#DIV/0!'):a/b:o=='^'?a==0?b==0?E('#NUM!'):b<0?E('#DIV/0!'):0:a**b:o=='+'?a+b:o=='-'?a-b:a*b;
if(I(r))return r;
return isFinite(r)?r:E('#NUM!')}
let k=cp(a,b);
return{'=':k==0,'<>':k!=0,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0}[o]}
const rg=n=>n[0]>2&&n[0]<5?n.slice(1):null;
const cs=b=>{let o=[];for(let r=b[1];r<=b[3];r++)for(let q=b[0];q<=b[2];q++)o.push(cl(q*1000+r));return o};
function lk(v,g,t){let b=-1;for(let i=0;i<g.length;i++){let c=g[i];if(I(c)||typeof c!=typeof v)continue;let k=cp(c,v);if(t==0){if(k==0)return i;continue}if(t==1?k>0:k<0)break;b=i}return b}
function ca(nm,a){
let r=AC[nm];
if(r&&(a.length<(r/10|0)||a.length>r%10))return E('#VALUE!');
const ti=i=>{let v=tn(ev(a[i]));return I(v)?v:T(v)};
let md='SUM AVERAGE MIN MAX COUNT CONCAT'.split(' ').indexOf(nm);
if(md>=0){
if(!a.length)return E('#VALUE!');
let s=0,c=0,mn=0,mx=0,h=false,o='';
for(const x of a){let b=rg(x),vs;
if(b)vs=cs(b);
else{let v=ev(x);vs=md==5?[v]:v==null?md==4?[]:[0]:[tn(v)]}
for(const v of vs){
if(md==5){if(I(v))return v;o+=tt(v)}
else if(md==4){if(typeof v=='number')c++}
else{if(I(v))return v;if(typeof v=='number'){s+=v;c++;mn=!h||v<mn?v:mn;mx=!h||v>mx?v:mx;h=true}}}}
if(md==5)return o;
if(md==4)return c;
if(!isFinite(s))return E('#NUM!');
return md==0?s:md==1?c?s/c:E('#DIV/0!'):md==2?h?mn:0:h?mx:0}
if(nm=='IF'){let c=tb(ev(a[0]));if(I(c))return c;if(c)return ev(a[1]);return a.length>2?ev(a[2]):false}
if(nm=='VLOOKUP'){
let v=ev(a[0]);if(I(v))return v;
if(v==null)return E('#N/A');
let b=rg(a[1]);if(!b)return E('#VALUE!');
let col=ti(2);if(I(col))return col;
let ap=a.length>3?tb(ev(a[3])):true;if(I(ap))return ap;
if(col<1)return E('#VALUE!');
if(col>b[2]-b[0]+1)return E('#REF!');
let i=lk(v,cs([b[0],b[1],b[0],b[3]]),ap?1:0);
if(i<0)return E('#N/A');
return cl((b[0]+col-1)*1000+b[1]+i)}
if(nm=='INDEX'){
let b=rg(a[0]);if(!b)return E('#VALUE!');
let row=ti(1);if(I(row))return row;
let col=a.length>2?ti(2):1;if(I(col))return col;
if(a.length<3&&b[3]==b[1]&&b[2]>b[0]){col=row;row=1}
if(row<1||col<1)return E('#VALUE!');
if(row>b[3]-b[1]+1||col>b[2]-b[0]+1)return E('#REF!');
return cl((b[0]+col-1)*1000+b[1]+row-1)}
if(nm=='MATCH'){
let v=ev(a[0]);if(I(v))return v;
if(v==null)return E('#N/A');
let b=rg(a[1]);if(!b)return E('#VALUE!');
let ty=a.length>2?ti(2):1;if(I(ty))return ty;ty=ty<0?-1:ty>0?1:0;
if(b[3]>b[1]&&b[2]>b[0])return E('#N/A');
let i=lk(v,cs(b),ty);
return i<0?E('#N/A'):i+1}
if(nm=='LEFT'||nm=='RIGHT'){
let t=tt(ev(a[0]));if(I(t))return t;
let n=a.length>1?ti(1):1;if(I(n))return n;
if(n<0)return E('#VALUE!');
return nm=='LEFT'?t.slice(0,n):t.slice(t.length-n)}
if(nm=='LEN'){let t=tt(ev(a[0]));if(I(t))return t;return t.length}
if(nm=='DATE'){
let y=ti(0),m=ti(1),d=ti(2);
for(let z of[y,m,d])if(I(z))return z;
if(y<1900||y>9999)return E('#NUM!');
let s=T(Date.UTC(y,m-1,d)/864e5)+25569;
if(!(s>=61&&s<=2958465))return E('#NUM!');
return s}
if('YEAR MONTH DAY'.includes(nm)){
let s=tn(ev(a[0]));if(I(s))return s;s=T(s);
if(!(s>=61&&s<=2958465))return E('#NUM!');
let dt=new Date((s-25569)*864e5);
return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
return E('#NAME?')}
const fm=v=>v==null?'0':I(v)?v[0]:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
for(let id=1;id<=10;id++){
let i='i'+(id<10?'00':'0')+id;
C={};V={};G={};
let F=[];
for(let ln of fs.readFileSync(A+'/'+i+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
let t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1),k=(ref.charCodeAt(0)-65)*1000+ +ref.slice(1);
if(ct[0]=='='){C[k]={f:PF(ct.slice(1)),r:RF};F.push([k,ref])}
else if(ct[0]=="'")C[k]=ct.slice(1);
else if(ct=='TRUE'||ct=='FALSE')C[k]=ct=='TRUE';
else if(/^-?\d+(\.\d+)?$/.test(ct))C[k]=+ct;
else C[k]=ct}
for(let [k] of F){let s=new Set(C[k].r);for(let x of s){if(x==k){G[k]=1;break}for(let y of C[x]?.r||[])s.add(y)}}
let out='';
for(let [k,ref] of F)out+=ref+'\t'+fm(cl(k))+'\n';
let o=B+'/'+i;
fs.mkdirSync(o,{recursive:true});
fs.writeFileSync(o+'/values.txt',out)}
