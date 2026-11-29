// Lulua shared demo data (localStorage 'salonDemo1')
(function(){
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=n=>(Math.round(n*1000)/1000).toFixed(3)+' ر.ع';
const VAT=0.05;
const today=new Date();const iso=d=>d.toISOString().slice(0,10);const TD=iso(today);
const HOURS=['10:00','11:00','12:00','13:00','16:00','17:00','18:00','19:00','20:00','21:00'];
let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const pick=a=>a[Math.floor(rnd()*a.length)];
const DEF={
 branches:[{id:1,name:'الخوير',city:'مسقط',phone:'2400 1001'},{id:2,name:'السيب',city:'مسقط',phone:'2400 1002'},{id:3,name:'صحار',city:'شمال الباطنة',phone:'2600 1003'},{id:4,name:'نزوى',city:'الداخلية',phone:'2500 1004'},{id:5,name:'صلالة',city:'ظفار',phone:'2300 1005'},{id:6,name:'صور',city:'جنوب الشرقية',phone:'2550 1006'}],
 services:[
  {id:1,cat:'الشعر',name:'قص وتسريح',price:8,min:45},{id:2,cat:'الشعر',name:'صبغة كاملة',price:25,min:120},{id:3,cat:'الشعر',name:'هايلايت',price:35,min:150},{id:4,cat:'الشعر',name:'بروتين / كيراتين',price:45,min:180},{id:5,cat:'الشعر',name:'سشوار',price:5,min:30},
  {id:6,cat:'المكياج',name:'مكياج سهرة',price:20,min:60},{id:7,cat:'المكياج',name:'مكياج عروس',price:90,min:150},
  {id:8,cat:'الأظافر',name:'مناكير وبديكير',price:10,min:60},{id:9,cat:'الأظافر',name:'جل أظافر',price:12,min:60},
  {id:10,cat:'البشرة',name:'تنظيف بشرة',price:18,min:60},{id:11,cat:'البشرة',name:'حناء',price:6,min:45},{id:12,cat:'البشرة',name:'رسم حواجب وإزالة شعر',price:4,min:20}],
 staff:[],customers:[],appts:[],invoices:[],expenses:[],nextId:1000
};
const NAMES=['مريم','فاطمة','عائشة','نورة','هدى','سلمى','رقية','أمل','شيماء','زينب','ليلى','منى','سارة','هند','ريم','جميلة','خلود','أسماء'];
const ROLES=['مصففة شعر','خبيرة مكياج','فنية أظافر','أخصائية بشرة'];
function seedData(d){
 let sid=1;d.branches.forEach(b=>{for(let k=0;k<3;k++){d.staff.push({id:sid++,name:NAMES[(b.id*3+k)%NAMES.length]+' '+['البلوشي','الحارثي','الكندي','الشحي','المعمري','الرواحي'][ (b.id+k)%6],branch:b.id,role:ROLES[k%4],salary:[220,260,300][k],comm:[10,12,15][k],phone:'9'+(1000000+b.id*1111+k*37)})}});
 for(let i=0;i<40;i++)d.customers.push({id:i+1,name:pick(['أم','']) +NAMES[i%NAMES.length]+' '+pick(['السالمي','الهنائي','العبري','الوهيبي','الزدجالي','اليحمدي']),phone:'9'+(2100000+i*4513),branch:1+(i%6),visits:0});
 for(let day=-20;day<=2;day++){const dt=new Date(today);dt.setDate(dt.getDate()+day);const ds=iso(dt);
  d.branches.forEach(b=>{const st=d.staff.filter(s=>s.branch===b.id);const n=day===0?5:Math.floor(rnd()*5)+2;const used=new Set();
   for(let j=0;j<n;j++){const s=pick(st),h=pick(HOURS);if(used.has(s.id+h))continue;used.add(s.id+h);const sv=pick(d.services),c=pick(d.customers);
    const a={id:d.nextId++,branch:b.id,staff:s.id,cust:c.id,svc:[sv.id],date:ds,time:h,status:day<0?'مكتمل':(day===0&&j<2?'مكتمل':'مؤكد'),src:pick(['الموقع','هاتف','حضور'])};d.appts.push(a);
    if(a.status==='مكتمل'){const sub=sv.price;const tot=+(sub*(1+VAT)).toFixed(3);const paid=rnd()<.88?tot:+(tot/2).toFixed(3);
     d.invoices.push({id:d.nextId++,no:'INV-'+(5000+d.invoices.length),branch:b.id,cust:c.id,staff:s.id,date:ds,lines:[{svc:sv.id,name:sv.name,price:sv.price,qty:1}],disc:0,sub,vat:+(sub*VAT).toFixed(3),total:tot,pays:[{date:ds,amt:paid,method:pick(['نقد','بطاقة','تحويل بنكي'])}]});c.visits++}}});}
 const EX=[['إيجار',[650,480,420,380,400,350]],['رواتب',null],['مستلزمات ومنتجات',[120,90,80,70,85,60]],['كهرباء وماء',[95,70,65,55,60,50]]];
 d.branches.forEach((b,i)=>EX.forEach(([t,v])=>{const amt=v?v[i]:d.staff.filter(s=>s.branch===b.id).reduce((a,s)=>a+s.salary,0);d.expenses.push({id:d.nextId++,branch:b.id,type:t,amt,date:iso(new Date(today.getFullYear(),today.getMonth(),1)),note:'شهر '+(today.getMonth()+1)})}));
 return d;
}
let D;try{D=JSON.parse(localStorage.getItem('salonDemo1'))}catch(e){}
if(!D||!D.branches)D=seedData(structuredClone(DEF));
const save=()=>{try{localStorage.setItem('salonDemo1',JSON.stringify(D))}catch(e){}};

window.LU={get D(){return D},set D(v){D=v},save,R,esc,TD,iso,HOURS,VAT,
 reload(){try{const x=JSON.parse(localStorage.getItem('salonDemo1'));if(x&&x.branches)D=x}catch(e){}return D},
 bName:id=>D.branches.find(b=>b.id===id)?.name||'',sName:id=>D.staff.find(s=>s.id===id)?.name||'',
 cName:id=>D.customers.find(c=>c.id===id)?.name||'',svc:id=>D.services.find(s=>s.id===id),
 ping(type,data){try{localStorage.setItem('salonPing',JSON.stringify({type,data,t:Date.now()}))}catch(e){}}};
})();
