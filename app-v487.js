/* Pono Learning Quest v487 — select grade-6 units on the subject screen.
   Navigation only: keeps all existing lesson, scoring and record code untouched. */
(()=>{'use strict';
if(window.ponoDirectUnits487)return;
const subjectData={
 '算数':['対称な図形','文字と式','分数のかけ算','分数のわり算','比','拡大図と縮図','円の面積','比例と反比例','角柱と円柱の体積','データの調べ方'],
 '国語':['文章の構成と展開をとらえる','要旨と筆者の主張をとらえる','主張と根拠を吟味する','複数の文章・資料を関連づける','情報の信頼性と活用','根拠を明確にして書く','話し合いで考えを深める','古文・漢文・ことばの文化','漢字クエスト'],
 '理科':['物の燃え方と空気','動物のからだのはたらき','植物のからだのはたらき','生き物どうしのかかわり','月の形と太陽','大地のつくり','変わり続ける大地','てこのはたらき','電気と私たちのくらし','水溶液の性質とはたらき','地球に生きる'],
 '社会':['ともに生きる暮らしと政治','日本の歴史','世界の中の日本'],
 '英語':['This is me!','Welcome to Japan.','What time do you get up?','My Summer Vacation','We live together.','Save the animals.','My Best Memory','My Future, My Dream']
};
let queued=false;
const escText=s=>String(s).trim().replace(/\s+/g,'');
function go(subject,title){
  const old=window.ponoLegacy484;
  if(!old||typeof old.enter!=='function')return window.alert('以前の教材への接続を確認できません。');
  old.enter(subject);
  if(subject==='算数'&&typeof mathTextbookOpen249==='function'){
    mathTextbookOpen249(6,title);
    window.scrollTo(0,0);
    return;
  }
  if(subject==='国語'&&typeof japaneseTextbookOpen249==='function'){
    japaneseTextbookOpen249(6,title);
    window.scrollTo(0,0);
    return;
  }
  if(subject==='理科'&&typeof startTextbookUnit==='function'){
    startTextbookUnit('理科',6,title,'');
    window.scrollTo(0,0);
    return;
  }
  if(subject==='英語'&&typeof engData292==='function'&&engData292(6,title)&&typeof engHome292==='function'){
    engHome292(6,title);
    window.scrollTo(0,0);
    return;
  }
  // The social studies historical course has its own rich three-section menu.
  // Click the original section entry, preserving the later subunit navigation.
  const root=document.getElementById('app');
  const candidates=Array.from(root?.querySelectorAll('button,.unit-pick')||[]);
  const found=candidates.find(b=>{
    const t=escText(b.textContent);
    return t===escText(title)||new RegExp('^[1-9０-９]+[.．。・、]\\s*').test(t)&&t.includes(escText(title));
  });
  if(found){found.click();window.scrollTo(0,0)}
  // Otherwise the original subject's unit list stays available to tap.
}
function render(){
 const status=window.ponoNav480?.status?.();
 if(!status||status.grade!==6||status.view!=='units'||!subjectData[status.subject])return;
 if(window.ponoRoles476?.role?.()!=='child')return;
 const container=document.querySelector('.v480-hub .v480-inner');
 if(!container||container.querySelector('.p487-unit-picker'))return;
 const panel=document.createElement('section');panel.className='p487-unit-picker';
 const title=document.createElement('h2');title.textContent='📚 単元を選ぼう';
 const tip=document.createElement('p');tip.textContent='学びたい単元を押すと、以前の詳しい教材に進みます。';
 const list=document.createElement('div');list.className='p487-unit-list';
 subjectData[status.subject].forEach((name,i)=>{
   const btn=document.createElement('button');btn.type='button';btn.className='p487-unit-button';
   const no=document.createElement('span');no.className='p487-index';no.textContent=String(i+1);
   const txt=document.createElement('span');txt.textContent=name;
   btn.append(no,txt);
   btn.addEventListener('click',()=>go(status.subject,name));list.append(btn);
 });
 panel.append(title,tip,list);
 const old=container.querySelector('.p484-course-restore');
 if(old)old.insertAdjacentElement('beforebegin',panel);
 else container.querySelector('header')?.insertAdjacentElement('afterend',panel);
}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})}
const observer=new MutationObserver(schedule);
observer.observe(document.body,{subtree:true,childList:true});
window.ponoDirectUnits487={version:487,open:go};
schedule();
})();
