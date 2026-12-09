/* v489: 小6国語・既存単元別の学習ガイド。既存教材・保存処理は変更しない。 */
(()=>{'use strict';if(window.ponoGuide489)return;window.ponoGuide489=true;
const data={
'文章の構成と展開をとらえる':['段落の役割を見分ける','最初・中・最後の段落が何を伝えるか考えよう。','接続語や話題の変化を探そう。','問題提起・具体例・結論に分けて整理しよう。'],
'要旨と筆者の主張をとらえる':['文章全体の中心をつかむ','具体例と筆者の考えを区別しよう。','繰り返される言葉と結論を探そう。','筆者は何を大切だと考えているか、一文にまとめよう。'],
'主張と根拠を吟味する':['意見を支える根拠を見つける','主張と理由を別々に探そう。','なぜ・例えば、の前後を読もう。','その根拠が本当に主張を支えているか考えよう。'],
'複数の文章・資料を関連づける':['資料を比べて読む','それぞれの資料が示すことを整理しよう。','共通点と相違点を探そう。','文章の主張をどの資料が支えるか説明しよう。'],
'情報の信頼性と活用':['情報の確かさを考える','誰がいつ発表した情報か確かめよう。','事実と意見を分けよう。','別の資料と照らし合わせよう。'],
'根拠を明確にして書く':['理由が伝わる文章を書く','自分の考えを一文で書こう。','理由や具体例を選ぼう。','考え・理由・まとめの順に書こう。'],
'話し合いで考えを深める':['意見を比べて考える','相手の意見と理由を聞こう。','自分との共通点や違いを整理しよう。','理由を添えて自分の考えを伝えよう。'],
'古文・漢文・ことばの文化':['昔の言葉と表現に親しむ','声に出して言葉の響きを確かめよう。','現代語の説明と比べよう。','表現から情景や考えを想像しよう。'],
'漢字クエスト':['漢字の読みと意味をつかむ','漢字を使う言葉を考えよう。','部品や読みを手がかりにしよう。','文の中で意味が合うか確かめよう。']};
const css=document.createElement('style');css.textContent='.p489-guide{margin:6px 0 14px;padding:10px;border:1px solid #b9d4cb;border-radius:12px;background:#f4faf7;color:#203c35}.p489-guide summary{cursor:pointer;font-weight:700;padding:8px}.p489-guide p{margin:8px 0;line-height:1.6}.p489-guide button{display:block;margin:8px 0;padding:9px;border:1px solid #759b8e;border-radius:8px;background:white;color:#203c35;width:100%;text-align:left}';document.head.append(css);
function render(){const st=window.ponoNav480?.status?.();if(st?.grade!==6||st.subject!=='国語'||st.view!=='units'||window.ponoRoles476?.role?.()!=='child')return;const panel=document.querySelector('.p487-unit-picker');if(!panel)return;for(const b of panel.querySelectorAll('.p487-unit-button')){if(b.nextElementSibling?.classList.contains('p489-guide'))continue;const name=b.lastElementChild?.textContent?.trim();const d=data[name];if(!d)continue;const box=document.createElement('details');box.className='p489-guide';const sum=document.createElement('summary');sum.textContent='この単元の学び方・ヒント';box.append(sum);const p=document.createElement('p');p.textContent='目標：'+d[0];box.append(p);let step=0;const next=document.createElement('button');next.type='button';next.textContent='考え方を見る';next.onclick=()=>{if(step>=3)return;const line=document.createElement('p');line.textContent=['考え方：','ヒント1：','ヒント2：'][step]+d[++step];box.insertBefore(line,next);next.textContent=step===3?'すべて表示しました':'次のヒントを見る';next.disabled=step===3};box.append(next);b.insertAdjacentElement('afterend',box)}}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})}new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();})();
