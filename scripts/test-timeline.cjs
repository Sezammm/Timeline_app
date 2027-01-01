const {strict:a}=require('node:assert'),html=require('node:fs').readFileSync(__dirname+'/../src/index.html','utf8'),els={};
let buttons=[],opens=0,window={addEventListener(){}},setInterval=()=>{},localStorage={getItem(){},setItem(){}};
const document={querySelector:k=>k==='dialog[open]'?null:els[k]??={style:{setProperty(){}},scrollIntoView(){},querySelectorAll(){return []},showModal(){opens++},close(){}},querySelectorAll:k=>k!=='[data-event]'?[]:buttons=[...(els['#list'].innerHTML+els['#extra'].innerHTML).matchAll(/<button data-event="(\d+)" data-host="(\w+)"([^>]*)>/g)].map(x=>({classList:{toggle(){}},scrollIntoView(){},dataset:{event:x[1],host:x[2],step:x[3].match(/data-step="(\d)"/)?.[1]},querySelector:()=>({textContent:'test'})}))}
eval(html.split('<script>')[1].split('</script>')[0]+`
for(const [d,zip,deb,clean] of [['2026-12-31','12:05','14:15','02:37'],['2027-07-01','13:05','15:15','03:37'],['2027-03-13','12:05','14:15','03:37'],['2027-11-06','13:05','15:15','02:37']]){
 for(z=0;z<4;z++){
 const D=Date.parse(d+'T00:00:00Z');
 draw(D+1025*MIN);a.equal(buttons.length,18);a.equal($('#count').textContent,'Сейчас по плану');
 a.equal(time(1025,false),[zip,'01:05','13:05','17:05'][z]);a.equal(time(1155,false),[deb,'03:15','15:15','19:15'][z]);
 a.equal(time(1897),[clean,'15:37','03:37','07:37'][z]+'<sup>+1</sup>');
 a.equal(time(1455).includes('sup'),[false,true,false,true][z]);
 a.equal(plan(D+1898*MIN).next,840);a.equal(plan(D+1897*MIN).next,1897);
 a.equal(plan(D+1026*MIN).next,1080);a.equal(plan(D+1026*MIN).left,54);
 a.equal(plan(D+1440*MIN).day,D);
 for(const b of buttons){let old=opens;b.onclick();a.equal(opens,old+1);if(b.dataset.step)a.equal($('tbody').innerHTML.match(/<tr>/g).length,5);else{a($('#launch').innerHTML.includes('Компьютер'));a(!$('#launch').innerHTML.includes('undefined'));a($('#body').textContent.length>20)}}
 $('#show').onclick();$('#help').onclick();
 }}
a(cards(975,'Win7').includes('KISerror'));a(!cards(975,'Win7').includes('Archive'));a(cards(1020,'Vultr').includes('kis-release-v2.py'));a(cards(1025,'Win7').includes('KIS-Watch-v4.ps1'));
for(let t=0;t<3;t++){const s=catalogData(t);a(!s.includes('undefined'));a.equal(s.split('<article').length-1,[12,5,10][t])}
a(catalogData(2).includes('Тестовый прогон'));a(!catalogData(2).includes('.py</h3>'));
console.log('PASS UTC, DST, year boundary, 27 cards, '+opens+' dialog calls (simulated DOM)');
(async()=>{let input={select(){},focus(){}},status={},box={querySelector:k=>k==='input'?input:status},written;Object.defineProperty(globalThis,'navigator',{value:{clipboard:{writeText:async v=>written=v}},configurable:true});for(const v of ['/home/exampleuser/kis-update.py','D:/ExampleData/'.replaceAll('/',String.fromCharCode(92))]){await copyValue(v,box);a.equal(written,v);a.equal(input.hidden,true)};navigator.clipboard.writeText=()=>Promise.reject();await copyValue('xyz',box);a(!input.hidden);a(status.textContent.includes('Ctrl+C')); console.log('Copy fallback OK')})()`)
