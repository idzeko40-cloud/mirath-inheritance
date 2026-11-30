// Deterministic classical Sunni fara'id model. No language model is used at runtime.
export const VERSION = '2.0.0';
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
export class F {
 constructor(n=0,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Zero denominator');if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(b){b=f(b);return new F(this.n*b.d+b.n*this.d,this.d*b.d)} sub(b){b=f(b);return new F(this.n*b.d-b.n*this.d,this.d*b.d)} mul(b){b=f(b);return new F(this.n*b.n,this.d*b.d)} div(b){b=f(b);return new F(this.n*b.d,this.d*b.n)} cmp(b){b=f(b);const n=this.n*b.d-b.n*this.d;return n<0n?-1:n>0n?1:0} toString(){return this.d===1n?`${this.n}`:`${this.n}/${this.d}`} valueOf(){return Number(this.n)/Number(this.d)} toJSON(){return this.toString()}
}
export const f=(n,d)=>n instanceof F?n:new F(n,d);
const sum=xs=>xs.reduce((a,b)=>a.add(b),f(0));const max=(...xs)=>xs.reduce((a,b)=>a.cmp(b)>0?a:b);const min=(a,b)=>a.cmp(b)<0?a:b;
export const SCHOOLS=['Hanafi','Maliki',"Shafi‘i",'Hanbali'];
export const HEIRS=[
 ['husband','Husband','Spouse','Surviving husband of a female deceased.',1],['wives','Wives','Spouse','Eligible surviving wives share one collective spouse entitlement.',4],
 ['sons','Sons','Descendants','Direct sons. A surviving son excludes more remote male-line descendants.',99],['daughters','Daughters','Descendants','Direct daughters. With sons, they receive residue in a 2:1 male-to-female ratio.',99],
 ['grandsons','Son’s sons','Descendants','Grandsons through a son only, all at this generation.',99],['granddaughters','Son’s daughters','Descendants','Granddaughters through a son only, all at this generation.',99],
 ['father','Father','Ascendants','Biological father with an established inheriting relationship.',1],['mother','Mother','Ascendants','Biological mother. Two or more siblings can reduce her share even when the father blocks them.',1],
 ['grandfather','Father’s father','Ascendants','Paternal grandfather. His interaction with siblings differs by school.',1],['maternalGrandmother','Mother’s mother','Ascendants','Immediate maternal grandmother; excluded by the mother.',1],['paternalGrandmother','Father’s mother','Ascendants','Immediate paternal grandmother; her position with the father differs by school.',1],
 ['fullBrothers','Full brothers','Siblings','Share both parents with the deceased.',99],['fullSisters','Full sisters','Siblings','Share both parents with the deceased.',99],['paternalBrothers','Paternal half-brothers','Siblings','Share the father only.',99],['paternalSisters','Paternal half-sisters','Siblings','Share the father only.',99],['maternalBrothers','Maternal half-brothers','Siblings','Share the mother only; their collective fixed share is divided equally by head.',99],['maternalSisters','Maternal half-sisters','Siblings','Share the mother only; male and female maternal siblings receive equal shares.',99],
 ['fullNephews','Full brother’s sons','Further agnates','Sons of full brothers, at the same degree.',99],['paternalNephews','Paternal half-brother’s sons','Further agnates','Sons of paternal half-brothers, at the same degree.',99],['fullUncles','Father’s full brothers','Further agnates','Full paternal uncles of the deceased.',99],['paternalUncles','Father’s paternal half-brothers','Further agnates','Paternal half-uncles through the father.',99],['fullCousins','Full paternal uncle’s sons','Further agnates','Sons of the father’s full brothers.',99],['paternalCousins','Paternal half-uncle’s sons','Further agnates','Sons of the father’s paternal half-brothers.',99]
,
 ['greatGrandfather','Father’s father’s father','Remote relatives','Great-grandfather in the male line. Acts as the grandfather only when neither the father nor the grandfather survives.',1],
 ['greatGrandsons','Son’s son’s sons','Remote relatives','Great-grandsons through sons only. Calculated as grandsons when they are the nearest male-line descendants.',99],
 ['greatGranddaughters','Son’s son’s daughters','Remote relatives','Great-granddaughters through sons only. Calculated as son’s daughters when they are the nearest male-line descendants.',99],
 ['maternalGreatGrandmother','Mother’s mother’s mother','Remote relatives','Grandmother of the deceased’s mother. School rules decide whether and when she inherits.',1],
 ['paternalGreatGrandmother','Father’s mother’s mother','Remote relatives','Mother of the father’s mother. School rules decide whether and when she inherits.',1],
 ['grandfathersMother','Father’s father’s mother','Remote relatives','The paternal grandfather’s mother. Maliki does not count her; the other schools do.',1],
 ['maternalGrandfather','Mother’s father','Remote relatives','A distant relative (dhawu al-arham), not a sharer. He inherits only when no sharer or residuary takes the estate, and only where the school and surplus setting allow it.',1]
].map(([id,label,group,help,limit])=>({id,label,group,help,limit}));
export const GRAN_IDS=['maternalGrandmother','paternalGrandmother','maternalGreatGrandmother','paternalGreatGrandmother','grandfathersMother'];
export const REMOTE_MAPPED=['greatGrandfather','greatGrandsons','greatGranddaughters','maternalGrandfather'];
export const FLAGS=[
 ['pregnancy','An unborn potential heir','Turns on the pregnancy scenario calculator: shares are computed for each possible outcome, heirs receive the smallest amount that is certain, and the rest is held until birth.'],['missing','A missing person or uncertain survival','Turns on the missing-heir calculator: heirs receive the lesser of the alive and dead outcomes and the difference is held. A court decides when a missing person is presumed dead.'],['simultaneous','Deaths in the same incident / successive estates','Adds the rule for deaths with unknown order: the co-deceased do not inherit from each other. Leave the co-deceased out of each estate’s heir list.'],['eligibility','Disputed eligibility, lineage, religion, homicide, or marriage','Impediments and legal relationships differ by facts and school; counts must not silently include or remove disputed heirs.'],['divorce','Divorce, deathbed divorce, or an unsettled marriage','Marital status and waiting periods can affect inheritance.'],['remote','Relatives exist beyond those modelled','Modelled: great-grandfather, great-grandchildren through sons, great-grandmothers, and the listed agnates. Not modelled: great-great ancestors or descendants, nephews beyond the first generation, and mixed-generation descendants with an unresolved scholarly dispute.'],['kindred','Distant kindred through female links exist','Check this only for distant kindred the calculator cannot model: aunts, uncles, great-grandchildren through daughters, more remote kindred. Daughters’ children, sons’ daughters’ children, brothers’ daughters, sisters’ single children and the maternal grandfather are modelled in the distant kindred panel.'],['statute','A statutory inheritance rule or obligatory bequest applies','National law, representation, and wasiyyah wajibah may change the estate before classical shares.'],['ownership','Estate ownership, debts, taxes, or gifts are disputed','Joint property, trusts, pensions, insurance, deathbed gifts, and encumbrances need ownership review.'],['bequestHeir','The will benefits an inheriting heir or relies on consent','Consent-dependent bequests require validation after death and cannot be assumed from a checkbox.'],['other','Another exceptional entitlement or legal status applies','Includes wala, ambiguous sex affecting entitlement, and facts outside the enumerated model.']
].map(([id,label,help])=>({id,label,help}));
export function emptyHeirs(){return Object.fromEntries(HEIRS.map(x=>[x.id,0]))}
export function calculateCore(input){
 const school=input.school??'Hanafi', policy=input.surplus??'classical', hanafiGF=school==='Hanafi'&&input.hanafiGrandfather!=='sahibayn', h={...emptyHeirs(),...input.heirs};const errors=[],review=[],notes=[],steps=[],rows=[];
 if(!SCHOOLS.includes(school))errors.push('Choose one of the four supported schools.');
 if(!['classical','later-radd','later-radd-arham'].includes(policy))errors.push('Choose a recognized surplus policy.');
 for(const x of HEIRS)if(!Number.isInteger(h[x.id])||h[x.id]<0||h[x.id]>x.limit)errors.push(`${x.label}: enter a whole number from 0 to ${x.limit}.`);
 if(!['male','female'].includes(input.sex))errors.push('Select the deceased’s sex for spouse validation.');
 if(input.sex==='male'&&h.husband)errors.push('A male deceased cannot have a husband in this classical model.');
 if(input.sex==='female'&&h.wives)errors.push('A female deceased cannot have wives in this classical model.');
 for(const flag of FLAGS)if(input.flags?.[flag.id])review.push(`${flag.label}: ${flag.help}`);
 const malikiFamily=school==='Maliki'&&h.husband&&h.grandfather&&!h.father&&!h.sons&&!h.daughters&&!h.grandsons&&!h.granddaughters&&(h.mother||h.maternalGrandmother||h.paternalGrandmother)&&h.maternalBrothers+h.maternalSisters>=2&&h.fullBrothers+h.paternalBrothers>0;
 if(malikiFamily&&(h.fullBrothers+h.paternalBrothers+h.fullSisters+h.paternalSisters!==1||(!h.mother&&h.maternalGrandmother&&h.paternalGrandmother)))review.push('This broader Maliki Malikiyya configuration requires review. This release calculates the verified single-brother case with a mother or one eligible grandmother; broader sibling or grandmother combinations are withheld.');
 if(!Object.values(h).some(Boolean)&&!input.__arhamOnly)review.push('No listed heirs. Establish all possible relatives and other entitlements before any treasury allocation.');
 if(errors.length||review.length)return {status:errors.length?'invalid':'review',school,errors,review,notes,steps,rows};
 let specialCase=null,originalSpecialTotal=null;
 const eligible={...h},blocked={};
 const block=(ids,reason)=>ids.forEach(id=>{if(eligible[id]){eligible[id]=0;blocked[id]=reason}});
 const assign=(id,share,reason,source='q411',type='Fixed share')=>{if(!h[id])return;let row=rows.find(r=>r.id===id);if(row){row.share=row.share.add(share);row.reason+=' '+reason;row.type=type;}else rows.push({id,label:HEIRS.find(x=>x.id===id)?.label??id,count:h[id],share:f(share),base:f(share),reason,source,type});};
 const siblingIds=['fullBrothers','fullSisters','paternalBrothers','paternalSisters'];const maternalIds=['maternalBrothers','maternalSisters'];const agnates=['fullNephews','paternalNephews','fullUncles','paternalUncles','fullCousins','paternalCousins'];
 const descendants=h.sons+h.daughters+h.grandsons+h.granddaughters>0,maleDesc=h.sons+h.grandsons>0,femaleDesc=h.daughters+h.granddaughters>0,siblingCount=[...siblingIds,...maternalIds].reduce((n,id)=>n+h[id],0);
 if(h.sons)block(['grandsons','granddaughters'],'Excluded by a surviving son.');
 if(h.father)block(['grandfather',...siblingIds,...maternalIds,...agnates],'Excluded by the father.');
 if(maleDesc)block([...siblingIds,...maternalIds,...agnates],'Excluded by a male descendant through the male line.');
 if(descendants||h.grandfather)block(maternalIds,'Maternal siblings are excluded by an inheriting descendant or male ascendant.');
 if(h.mother)block(GRAN_IDS,'Excluded by the mother.');
 for(const [id,why] of Object.entries(input.__blocks??{}))block([id],why);
 if(h.father&&school!=='Hanbali')block(['paternalGrandmother'],'The father excludes his mother in this school.');
 if(eligible.grandfather){block(agnates,'Excluded by the paternal grandfather.');if(hanafiGF)block(siblingIds,'The Hanafi grandfather excludes full and paternal siblings (Abu Hanifa).');}
 if(h.daughters>=2&&!eligible.grandsons)block(['granddaughters'],'Two or more daughters complete two-thirds; no son’s son makes these granddaughters residuaries.');
 if(h.husband)assign('husband',f(1,descendants?4:2),descendants?'One-quarter because an inheriting descendant survives.':'One-half because no inheriting descendant survives.','q412');
 if(h.wives)assign('wives',f(1,descendants?8:4),`The wives share ${descendants?'one-eighth with':'one-quarter without'} an inheriting descendant; divided equally among ${h.wives}.`,'q412');
 const spouse=sum(rows.map(r=>r.share));
 if(h.mother){const umari=!descendants&&siblingCount<2&&h.father&&(h.husband||h.wives);assign('mother',descendants||siblingCount>=2?f(1,6):umari?f(1).sub(spouse).div(3):f(1,3),descendants?'One-sixth with inheriting descendants.':siblingCount>=2?'One-sixth because at least two siblings survive, including siblings blocked by a closer heir.':umari?'ʿUmariyyatayn: one-third of the residue after the spouse, because both parents survive.':'One-third of the estate.','q411');if(umari)notes.push('ʿUmariyyatayn: the mother takes one-third of the remainder after the spouse.');}
 const grannies=GRAN_IDS.filter(id=>eligible[id]);for(const id of grannies)assign(id,f(1,6*grannies.length),`Eligible immediate grandmothers share one-sixth equally.${id==='paternalGrandmother'&&h.father?' Hanbali position: she inherits alongside her son, the father.':''}`,'grandmothers');
 const resid=[];const res=(id,weight=1)=>{if(eligible[id])resid.push({id,weight:eligible[id]*weight});};
 if(h.sons){res('sons',2);res('daughters');}else{if(h.daughters)assign('daughters',h.daughters===1?f(1,2):f(2,3),h.daughters===1?'One daughter without a son: one-half.':'Two or more daughters without a son: two-thirds collectively.');if(eligible.grandsons){res('grandsons',2);res('granddaughters');}else if(eligible.granddaughters)assign('granddaughters',h.daughters===1?f(1,6):h.granddaughters===1?f(1,2):f(2,3),h.daughters===1?'One-sixth completes two-thirds with one daughter.':'Son’s daughters take the female-descendant fixed share in the absence of nearer descendants.','daughterCompletion');}
 const asc=eligible.father?'father':eligible.grandfather?'grandfather':null;
 const gfSharing=asc==='grandfather'&&!hanafiGF&&!maleDesc&&siblingIds.some(id=>eligible[id]);
 if(asc&&!gfSharing){if(descendants)assign(asc,f(1,6),'One-sixth with inheriting descendants.','ascendants');if(!maleDesc)res(asc);}
 const mCount=eligible.maternalBrothers+eligible.maternalSisters;
 if(mCount)for(const id of maternalIds)if(eligible[id])assign(id,(mCount===1?f(1,6):f(1,3)).mul(f(eligible[id],mCount)),'Maternal siblings share equally, regardless of sex; one takes one-sixth and two or more share one-third.','q412');
 const mushtaraka=h.husband&&h.mother+h.maternalGrandmother+h.paternalGrandmother>0&&mCount>=2&&eligible.fullBrothers&&!descendants&&!asc;
 if(mushtaraka&&['Maliki',"Shafi‘i"].includes(school)){
  specialCase='Mushtaraka';
  const n=mCount+eligible.fullBrothers+eligible.fullSisters;
  for(const id of maternalIds){const r=rows.find(x=>x.id===id);if(r){r.share=f(eligible[id],3*n);r.reason='Mushtaraka: maternal and full siblings share the maternal third equally by head.';r.source='mushtaraka';r.type='Shared third';}}
  for(const id of ['fullBrothers','fullSisters'])if(eligible[id])assign(id,f(eligible[id],3*n),'Mushtaraka: full siblings join the maternal third equally by head.','mushtaraka','Shared third');
  block(['paternalBrothers','paternalSisters',...agnates],'Excluded by full brothers.');notes.push('Al-Mushtaraka: Maliki and Shafi‘i share the maternal third with full siblings, equally by head.');
 }else if(gfSharing){
  const akd=h.husband&&h.mother&&siblingCount===1&&(eligible.fullSisters===1||eligible.paternalSisters===1)&&!descendants;
  if(akd){specialCase='Akdariyya';originalSpecialTotal=f(3,2);steps.push({title:'Apply the Akdariyya exception',text:'Nominal shares: husband 1/2, mother 1/3, grandfather 1/6, sister 1/2; total 9/6. ʿAwl changes these to 3/9, 2/9, 1/9, 3/9. The grandfather and sister combine 4/9 and divide it 2:1, producing 8/27 and 4/27.'});rows.length=0;assign('husband',f(9,27),'Akdariyya: husband receives 9 of 27.','akdariyya','Special case');assign('mother',f(6,27),'Akdariyya: mother receives 6 of 27.','akdariyya','Special case');assign('grandfather',f(8,27),'Akdariyya: grandfather and sister combine their adjusted shares, then divide 2:1.','akdariyya','Special case');assign(eligible.fullSisters?'fullSisters':'paternalSisters',f(4,27),'Akdariyya: sister receives 4 of 27 after recombination.','akdariyya','Special case');for(const row of rows)row.base=row.id==='mother'?f(1,3):row.id==='grandfather'?f(1,6):f(1,2);notes.push('Al-Akdariyya: special denominator of 27; the ordinary grandfather algorithm is not used.');}
  else {
   const total=sum(rows.map(r=>r.share)),rem=max(f(0),f(1).sub(total));
   const weights=2*(eligible.fullBrothers+eligible.paternalBrothers)+eligible.fullSisters+eligible.paternalSisters;
   const sharing=rem.mul(f(2,weights+2)),third=rem.div(3),sixth=f(1,6);
   const malikiyya=school==='Maliki'&&h.husband&&(h.mother||grannies.length>0)&&h.maternalBrothers+h.maternalSisters>=2&&!descendants&&(eligible.fullBrothers+eligible.paternalBrothers>0)&&!eligible.fullSisters&&!eligible.paternalSisters;
   if(malikiyya)specialCase='Malikiyya';
   const gf=malikiyya?rem:total.cmp(0)===0?max(sharing,f(1,3)):max(sharing,third,sixth);
   assign('grandfather',gf,malikiyya?'Malikiyya / analogous case: grandfather receives the remainder; brothers receive no remainder.':`Most favorable grandfather entitlement: sharing ${sharing}, one-third of remainder ${third}${total.cmp(0)>0?`, or one-sixth of estate ${sixth}`:''}.`,'grandfather','Grandfather option');
   const pool=max(f(0),rem.sub(gf));
   const shareGroup=(ids,amount)=>{const w=ids.reduce((n,id)=>n+eligible[id]*(id.endsWith('Brothers')?2:1),0);for(const id of ids)if(eligible[id])assign(id,w?amount.mul(f(eligible[id]*(id.endsWith('Brothers')?2:1),w)):f(0),'Remainder after the grandfather, with two units per brother and one per sister.','grandfather','Residue');};
   if(eligible.fullBrothers){shareGroup(['fullBrothers','fullSisters'],pool);block(['paternalBrothers','paternalSisters'],'Counted against the grandfather in muʿadda, then excluded by full brothers.');}
   else if(eligible.fullSisters){const fullPool=femaleDesc?pool:min(pool,eligible.fullSisters===1?f(1,2):f(2,3));assign('fullSisters',fullPool,'Full sisters receive the available sibling pool up to their fixed entitlement; with female descendants they take the pool as residue.','grandfather','Muʿadda / residue');if(femaleDesc)block(['paternalBrothers','paternalSisters'],'Excluded by full sisters as residuaries with female descendants.');else shareGroup(['paternalBrothers','paternalSisters'],pool.sub(fullPool));}
   else shareGroup(['paternalBrothers','paternalSisters'],pool);
   notes.push(malikiyya?'Maliki-specific Malikiyya / analogous case applied.':'Grandfather sharing: full and paternal siblings are counted for the grandfather’s option; full kinship then has priority (muʿadda).');
  }
 }else {
  if(eligible.fullBrothers){res('fullBrothers',2);res('fullSisters');block(['paternalBrothers','paternalSisters',...agnates],'Excluded by full brothers.');}
  else if(eligible.fullSisters){if(femaleDesc){res('fullSisters');block(['paternalBrothers','paternalSisters',...agnates],'Excluded by full sisters who become residuaries with female descendants.');}else assign('fullSisters',eligible.fullSisters===1?f(1,2):f(2,3),'Full sisters without a full brother or inheriting descendant receive one-half singly, two-thirds collectively.','q4176');}
  if(eligible.paternalBrothers){res('paternalBrothers',2);res('paternalSisters');block(agnates,'Excluded by paternal half-brothers.');}
  else if(eligible.paternalSisters){if(femaleDesc){res('paternalSisters');block(agnates,'Excluded by paternal half-sisters as residuaries with female descendants.');}else if(eligible.fullSisters>=2)block(['paternalSisters'],'Two or more full sisters complete two-thirds; no paternal brother makes paternal sisters residuaries.');else assign('paternalSisters',eligible.fullSisters===1?f(1,6):eligible.paternalSisters===1?f(1,2):f(2,3),eligible.fullSisters===1?'One-sixth completes two-thirds with one full sister.':'Paternal sisters receive their fixed share in the absence of full siblings.','q4176');}
  if(!resid.length){const nearest=agnates.find(id=>eligible[id]);if(nearest){res(nearest);block(agnates.filter(id=>id!==nearest),'Excluded by the nearer or stronger agnatic class.');}}
 }
 const before=sum(rows.map(r=>r.share));steps.push({title:'Establish entitlements',text:`Fixed and special entitlements total ${before} of the distributable estate.`});
 let adjustment=specialCase??'None',reserved=f(0);
 if(before.cmp(1)>0){adjustment='ʿAwl';for(const r of rows){r.base=r.share;r.share=r.share.div(before);r.type+=' · ʿawl';}steps.push({title:'Apply proportional reduction (ʿawl)',text:`Claims total ${before}; divide every entitlement by ${before} so the adjusted shares total exactly 1.`});}
 else if(before.cmp(1)<0){const remainder=f(1).sub(before);if(resid.length){const w=resid.reduce((n,r)=>n+r.weight,0);for(const r of resid)assign(r.id,remainder.mul(f(r.weight,w)),`Receives residue from ${remainder} after fixed shares; ${r.weight} of ${w} group weight units.`,'residue',rows.some(x=>x.id===r.id)?'Fixed + residue':'Residue');steps.push({title:'Distribute the residue',text:`${remainder} is distributed to the highest-priority eligible residuary class.`});}
  else {const blood=rows.filter(r=>!['husband','wives'].includes(r.id)&&r.share.cmp(0)>0),bloodSum=sum(blood.map(r=>r.share));const radd=['Hanafi','Hanbali'].includes(school)||policy!=='classical';
   if(radd&&bloodSum.cmp(0)>0){adjustment='Radd';for(const r of blood){r.base=r.share;r.share=r.share.add(remainder.mul(r.share.div(bloodSum)));r.type+=' · radd';}steps.push({title:'Return the surplus (radd)',text:`${remainder} returns proportionally to eligible blood relatives. Spouses keep their fixed share.`});}
   else if(school==='Hanafi'&&policy!=='classical'&&!input.__arhamPending&&rows.some(r=>['husband','wives'].includes(r.id))){const sp=rows.filter(r=>['husband','wives'].includes(r.id)),spSum=sum(sp.map(r=>r.share));adjustment='Radd to spouse';for(const r of sp){r.base=r.share;r.share=r.share.add(remainder.mul(r.share.div(spSum)));r.type+=' · radd to spouse';r.source='raddSpouse';}notes.push('Later Hanafi position: with no blood relative, no distant kindred and no residuary, the surplus returns to the surviving spouse instead of the treasury. The classical Hanafi text sends it to bayt al-māl; the later fatwa (Qunya, al-Ashbah, Ibn ʿĀbidīn) says to return it to the spouse because the treasury is not administered properly in our times.');steps.push({title:'Return the surplus to the spouse (later Hanafi position)',text:`${remainder} returns to the surviving spouse in proportion to the spouse’s share because no other claimant exists.`});}
   else {reserved=remainder;const why=school==='Hanafi'?'Classical Hanafi position: with no blood fixed-share heir, no distant kindred and no residuary, the surplus is for the treasury (bayt al-māl); spouses take no radd. Choose “Later radd” to apply the later Hanafi fatwa that returns it to the spouse.':school==='Hanbali'?'Hanbali position: spouses receive no radd. The surplus goes to distant kindred if any survive, then to the treasury (bayt al-māl).':'Classical Maliki/Shafi‘i position: the surplus is designated for bayt al-māl. Any later-school alternative needs scholarly and local confirmation; this app does not return a surplus to a spouse for these schools because no source for that was found.';notes.push(why);steps.push({title:'Identify the balance',text:`${remainder} is designated for the treasury (or for distant kindred if they are eligible); it is not silently added to the spouse.`});}
  }
 }
 for(const r of resid)if(!rows.some(x=>x.id===r.id))assign(r.id,f(0),'Eligible residuary, but fixed or adjusted shares exhaust the estate.','residue','No remainder');
 for(const x of HEIRS)if(h[x.id]&&!rows.some(r=>r.id===x.id))rows.push({id:x.id,label:x.label,count:h[x.id],share:f(0),base:f(0),reason:blocked[x.id]??'No residue remains after higher-priority entitlements.',source:'blocking',type:blocked[x.id]?'Excluded':'No remainder'});
 for(const r of rows)r.each=r.share.div(r.count);
 rows.sort((a,b)=>HEIRS.findIndex(x=>x.id===a.id)-HEIRS.findIndex(x=>x.id===b.id));
 const total=sum(rows.map(r=>r.share)).add(reserved);if(total.cmp(1)!==0)throw Error(`Conservation failure: ${total}`);
 steps.unshift({title:'Resolve the family',text:`${school} rules; ${Object.keys(blocked).length} listed heir classes excluded. All entered relatives are shown, including zero entitlements.`});steps.push({title:'Check conservation',text:`Heir shares ${sum(rows.map(r=>r.share))} + designated/reserved balance ${reserved} = 1 exactly.`});
 return {status:'calculated',school,policy,errors,review,notes,steps,rows,adjustment,reserved,total,before:originalSpecialTotal??before};
}
export const CURRENCIES={USD:2,GBP:2,EUR:2,AED:2,SAR:2,PKR:2,INR:2,BDT:2,MYR:2,IDR:2,CAD:2,AUD:2,JPY:0,KWD:3,BHD:3};
export function parseMoney(value,digits=2){const s=String(value??'').trim();if(!new RegExp(`^\\d{1,15}${digits?'(?:\\.\\d{1,'+digits+'})?':''}$`).test(s))throw Error(`Enter a non-negative amount with at most ${digits} decimal places (no commas).`);const [a,b='']=s.split('.');return BigInt(a)*10n**BigInt(digits)+BigInt((b+'0'.repeat(digits)).slice(0,digits)||'0');}
export function estate(input){const errors=[];let a={};const digits=CURRENCIES[input.currency];if(digits===undefined)return{errors:['Choose a supported currency.']};for(const k of ['assets','funeral','debts','taxes','bequest'])try{a[k]=parseMoney(input[k],digits)}catch(e){errors.push(`${k}: ${e.message}`)}if(errors.length)return{errors};const after=a.assets-a.funeral-a.debts-a.taxes;if(after<0n)errors.push('Funeral expenses, debts, and entered liabilities exceed the estate. Resolve the insolvent estate before inheritance distribution.');if(a.bequest*3n>after&&after>=0n)errors.push('The entered bequest exceeds one-third after expenses and liabilities. Consent-dependent excess requires individual review; the app does not silently cap it.');return {...a,digits,after,limit:after>0n?after/3n:0n,net:after-a.bequest,errors};}
export function money(amount,currency='USD'){const digits=CURRENCIES[currency]??2;const n=BigInt(amount),neg=n<0n,abs=neg?-n:n,s=abs.toString().padStart(digits+1,'0'),whole=digits?s.slice(0,-digits):s;return `${currency} ${neg?'-':''}${whole.replace(/\B(?=(\d{3})+(?!\d))/g,',')}${digits?'.'+s.slice(-digits):''}`;}
// Largest remainder allocation across individual heirs (not just class totals).
export function allocate(result,net){if(result.status!=='calculated'||net<0n)return[];const people=[];for(const r of result.rows)if(r.share.cmp(0)>0)for(let i=0;i<r.count;i++)people.push({id:r.id,index:i+1,share:r.each,label:r.label});if(result.reserved.cmp(0)>0)people.push({id:'balance',index:1,share:result.reserved,label:result.reservedLabel??'Designated / reserved balance'});for(const p of people){const n=net*p.share.n;p.amount=n/p.share.d;p.rem=new F(n%p.share.d,p.share.d);}let extra=net-people.reduce((n,p)=>n+p.amount,0n);const rank=[...people].sort((a,b)=>b.rem.cmp(a.rem));for(let i=0;extra>0n;i++,extra--)rank[i].amount++;return people;}

// ===================== Version 2: extended cases =====================
// Everything below wraps the version 1 core (calculateCore). Remote heirs are mapped onto
// the core model only where every school treats them identically; every other combination
// is either computed under an explicitly sourced school rule or withheld with a reason.
export const ARHAM_RELS=[['daughter','Deceased daughter'],['sonsDaughter','Deceased son’s daughter'],['fullBrother','Deceased full brother (his daughters only)'],['paternalBrother','Deceased paternal half-brother (his daughters only)'],['fullSister','Deceased full sister'],['paternalSister','Deceased paternal half-sister'],['maternalSister','Deceased maternal half-sister']];
export const PREGNANCY_RELATIONS=[['child','The deceased’s own unborn child'],['sonsChild','An unborn child of the deceased’s son (grandchild)'],['fullSibling','An unborn full brother or sister'],['paternalSibling','An unborn paternal half-brother or half-sister'],['maternalSibling','An unborn maternal half-brother or half-sister']];
const PREG_IDS={child:['sons','daughters'],sonsChild:['grandsons','granddaughters'],fullSibling:['fullBrothers','fullSisters'],paternalSibling:['paternalBrothers','paternalSisters'],maternalSibling:['maternalBrothers','maternalSisters']};
export const PREGNANCY_DEFAULT_MAX={Hanafi:1,Maliki:4,"Shafi‘i":4,Hanbali:4};
const SUB={daughter:'daughters',sonsDaughter:'granddaughters',fullBrother:'fullBrothers',paternalBrother:'paternalBrothers',fullSister:'fullSisters',paternalSister:'paternalSisters',maternalSister:'maternalSisters'};
const REL_NAME=Object.fromEntries(ARHAM_RELS.map(([k,v])=>[k,v.replace('Deceased ','').replace(/ \(.*\)/,'')]));
const label=id=>HEIRS.find(x=>x.id===id)?.label??id;
const zeroRow=(id,reason,count=1,source='blocking')=>({id,label:label(id),count,share:f(0),base:f(0),each:f(0),reason,source,type:'Excluded'});
export function emptyArham(){return{method:'default',lines:[]}}

function grandmotherRules(h,school){
 const blocks={},review=[],{maternalGrandmother:mm,paternalGrandmother:fm,maternalGreatGrandmother:mmm,paternalGreatGrandmother:fmm,grandfathersMother:ffm}=h;
 if(!(mmm||fmm||ffm)||h.mother)return{blocks,review};
 const B=(id,why)=>{blocks[id]=why};
 if(ffm){
  if(school==='Maliki')B('grandfathersMother','Maliki counts only the mother’s mother and the father’s mother, each with her own mothers through women. The father’s father’s mother does not inherit (Ibn Abī Zayd, Risāla 39.19).');
  else if(h.grandfather){if(school==='Hanbali')review.push('The father’s father’s mother with the grandfather, her son, under Hanbali rules: the Hanbali rule that a grandmother inherits with her son is sourced only for the father’s mother, so this case is withheld.');else B('grandfathersMother','Excluded by her son, the grandfather, through whom she is related (a relative related through an heir is blocked by that heir).');}
  else if(h.father)review.push('The father’s father’s mother while the father survives: no source was found on whether the father blocks her. Scholar review needed.');
 }
 if(fmm&&h.father&&school!=='Hanbali')review.push('The father’s mother’s mother while the father survives: no source was found on whether she is blocked when the father blocks his own mother. Scholar review needed.');
 if(mm){B('maternalGreatGrandmother','Excluded by the nearer grandmother on her own line, the mother’s mother.');B('paternalGreatGrandmother','Excluded by the nearer maternal grandmother (all schools agree a nearer maternal grandmother excludes a remoter paternal one).');B('grandfathersMother','Excluded by the nearer maternal grandmother (all schools agree).');}
 if(fm){
  B('paternalGreatGrandmother','Excluded by the nearer grandmother on her own line, the father’s mother.');
  if(mmm){if(school==='Hanbali')B('maternalGreatGrandmother','Hanbali: a nearer grandmother excludes a remoter one from either side.');else if(school==='Hanafi')review.push('A nearer father’s mother together with the remoter mother’s mother’s mother: the Hanafi position was not sourced. The Maliki/Shafi‘i position (she is not excluded) and the Hanbali position (she is excluded) differ.');}
  if(ffm&&school!=='Maliki'){if(school==='Hanbali')B('grandfathersMother','Hanbali: the nearer father’s mother excludes the remoter father’s father’s mother.');else review.push('The father’s mother together with the father’s father’s mother: the '+school+' position was not sourced.');}
 }
 return{blocks,review};
}

function arhamEligible(school,policy){return school==='Hanafi'||school==='Hanbali'||policy==='later-radd-arham';}

function arhamDistribute({school,method,lines,mgf,amount,hanafiGrandfather}){
 const review=[],notes=[],rows=[],cites=new Set();
 const persons=lines.reduce((n,l)=>n+l.sons+l.daughters,0)+mgf;
 const need=(cond,msg)=>{if(cond)review.push(msg)};
 for(const [i,l] of lines.entries())need(['fullSister','paternalSister','maternalSister'].includes(l.rel)&&l.sons+l.daughters>1,`Line ${i+1} (children of a sister): how a sister’s share divides among several of her children was not found in a source. Enter one child per sister line or have a scholar review it.`);
 const lineName=(l,i)=>`${REL_NAME[l.rel].toLowerCase()} ${i+1}`;
 const addLine=(l,i,total,why,source)=>{
  const units=['daughter','sonsDaughter'].includes(l.rel)?[['m',l.sons,2],['f',l.daughters,1]]:[['m',l.sons,1],['f',l.daughters,1]];
  const w=units.reduce((n,[,c,k])=>n+c*k,0);
  for(const [sx,c,k] of units)if(c>0){const share=total.mul(f(c*k,w));rows.push({id:`arham-${i}-${sx}`,label:`${sx==='m'?'Sons':'Daughters'} of ${lineName(l,i)}`,count:c,share,base:share,each:share.div(c),reason:`${why}${c>0&&w>c*k?' Within the line, males take twice the share of females.':''}`,source,type:'Distant kindred'});}
 };
 let m=method==='default'?(school==='Hanafi'?'qarabah':'tanzil'):method;
 if(school!=='Hanafi'&&m!=='tanzil'){notes.push('Only the tanzil method is available outside the Hanafi school here; it was used.');m='tanzil';}
 if(m==='tanzil'){
  const sub={};for(const l of lines)sub[SUB[l.rel]]=(sub[SUB[l.rel]]??0)+1;if(mgf)sub.mother=1;
  const r=calculateCore({school,surplus:'later-radd',sex:'male',hanafiGrandfather,heirs:sub});
  if(r.status!=='calculated'||r.reserved.cmp(0)>0)review.push('The tanzil substitute case (each relative takes the place of the heir through whom he or she is related) needs scholarly review: '+[...(r.errors??[]),...(r.review??[])].join(' ')||'it leaves an unallocated balance.');
  else{
   const idx={};
   for(const [i,l] of lines.entries()){const sid=SUB[l.rel],row=r.rows.find(x=>x.id===sid);addLine(l,i,amount.mul(row.each),`Ahl al-tanzil: takes the place of the deceased ${REL_NAME[l.rel].toLowerCase()} and receives what that heir would have received (${row.each} of the distributable estate).`,'tanzil');}
   if(mgf){const row=r.rows.find(x=>x.id==='mother'),share=amount.mul(row.each);rows.push({id:'maternalGrandfather',label:label('maternalGrandfather'),count:1,share,base:share,each:share,reason:'Ahl al-tanzil: takes the place of the mother, through whom he is related.',source:'tanzil',type:'Distant kindred'});}
   cites.add('tanzil');notes.push('Distant kindred by tanzil: each relative stands in the place of the heir he or she is related through.');
  }
 }else if(m==='qarabah'){
  const c1=lines.map((l,i)=>({l,i})).filter(x=>['daughter','sonsDaughter'].includes(x.l.rel)),c3=lines.map((l,i)=>({l,i})).filter(x=>!['daughter','sonsDaughter'].includes(x.l.rel));
  if(c1.length){
   const deg=x=>x.l.rel==='daughter'?1:2,min=Math.min(...c1.map(deg)),top=c1.filter(x=>deg(x)===min);
   if(top.length>1)review.push('Several lines of the first Hanafi class (children of daughters or of a son’s daughters) stand at the same degree. Abu Yusuf and Muhammad differ on how to divide among them and that difference was not sourced here. Tanzil is available as the alternative method.');
   else{addLine(top[0].l,top[0].i,amount,'First Hanafi class (descendants through a female): the nearest in degree is preferred (al-Sirājiyya, fasl on the first class).','sirajiyyaArham');cites.add('sirajiyyaArham');
    for(const x of c1)if(x!==top[0])rows.push({...zeroRow(`arham-${x.i}-x`,'Excluded by a relative of the same class who is nearer in degree.',x.l.sons+x.l.daughters),label:`Children of ${lineName(x.l,x.i)}`});
    for(const x of c3)rows.push({...zeroRow(`arham-${x.i}-x`,'Excluded by the first Hanafi class.',x.l.sons+x.l.daughters),label:`Children of ${lineName(x.l,x.i)}`});
    if(mgf)rows.push({...zeroRow('maternalGrandfather','Excluded by the first Hanafi class (descendants come first).'),count:1});
   }
  }else if(mgf&&!c3.length){rows.push({id:'maternalGrandfather',label:label('maternalGrandfather'),count:1,share:amount,base:amount,each:amount,reason:'Second Hanafi class (distant ascendants): the maternal grandfather is the only surviving relative and takes the balance.',source:'sirajiyyaArham',type:'Distant kindred'});cites.add('sirajiyyaArham');}
  else if(!mgf&&c3.length&&persons===1){const x=c3[0];addLine(x.l,x.i,amount,'Third Hanafi class (children of siblings): the only surviving relative takes the balance.','sirajiyyaArham');cites.add('sirajiyyaArham');}
  else review.push('Hanafi distant kindred of the second and third classes (maternal grandfather together with siblings’ children, or several children of siblings) were not sourced here. Tanzil is available as the alternative method; otherwise a scholar must rule.');
 }else if(m==='rahim'){
  for(const [i,l] of lines.entries()){for(const [sx,c] of [['m',l.sons],['f',l.daughters]])if(c>0){const share=amount.mul(f(c,persons));rows.push({id:`arham-${i}-${sx}`,label:`${sx==='m'?'Sons':'Daughters'} of ${lineName(l,i)}`,count:c,share,base:share,each:share.div(c),reason:'Ahl al-raḥim as described in the cited summary: all distant kindred share equally by head.',source:'rahimMethod',type:'Distant kindred'});}}
  if(mgf)rows.push({id:'maternalGrandfather',label:label('maternalGrandfather'),count:1,share:amount.mul(f(1,persons)),base:amount.mul(f(1,persons)),each:amount.mul(f(1,persons)),reason:'Ahl al-raḥim: equal share by head.',source:'rahimMethod',type:'Distant kindred'});
  cites.add('rahimMethod');
 }
 return{rows,review,notes,cites:[...cites]};
}

function calcExtended(input){
 const school=input.school??'Hanafi',policy=input.surplus??'classical';
 const h={...emptyHeirs(),...input.heirs},ar={...emptyArham(),...(input.arham??{})};
 const flags={...(input.flags??{})};for(const k of ['pregnancy','missing','simultaneous'])delete flags[k];
 const bad=HEIRS.some(x=>!Number.isInteger(h[x.id])||h[x.id]<0||h[x.id]>x.limit);
 const pre={errors:[],review:[]};
 if(!['classical','later-radd','later-radd-arham'].includes(policy))pre.errors.push('Choose a recognized surplus policy.');
 if(!['abu-hanifa','sahibayn',undefined].includes(input.hanafiGrandfather))pre.errors.push('Choose a recognized Hanafi grandfather position.');
 if(!['default','tanzil','qarabah','rahim'].includes(ar.method))pre.errors.push('Choose a recognized distant kindred method.');
 const lines=Array.isArray(ar.lines)?ar.lines:[];
 if(lines.length>12)pre.errors.push('At most 12 distant kindred lines are supported.');
 for(const [i,l] of lines.entries()){if(!SUB[l?.rel])pre.errors.push(`Distant kindred line ${i+1}: choose a relationship.`);else{for(const k of ['sons','daughters'])if(!Number.isInteger(l[k])||l[k]<0||l[k]>30)pre.errors.push(`Distant kindred line ${i+1}: enter whole numbers from 0 to 30.`);if(Number.isInteger(l.sons)&&Number.isInteger(l.daughters)&&l.sons+l.daughters===0)pre.errors.push(`Distant kindred line ${i+1}: enter at least one child.`);if(['fullBrother','paternalBrother'].includes(l.rel)&&l.sons>0)pre.errors.push(`Distant kindred line ${i+1}: a brother’s sons are residuaries (use the nephew categories). Only his daughters belong here.`);}}
 const clean=lines.every(l=>SUB[l?.rel]&&Number.isInteger(l.sons)&&Number.isInteger(l.daughters));
 const core={...input,heirs:{...h},flags,surplus:policy==='classical'?'classical':'later-radd'};
 for(const id of REMOTE_MAPPED)core.heirs[id]=0;
 const extra=[],relabel={},grandPlan=grandmotherRules(h,school);
 // great-grandfather
 if(h.greatGrandfather){if(h.father||h.grandfather)extra.push(zeroRow('greatGrandfather',h.father?'Excluded by the father.':'Excluded by the nearer paternal grandfather.'));else{core.heirs.grandfather=1;relabel.grandfather={id:'greatGrandfather',label:label('greatGrandfather')+' (acts as the grandfather)',note:'No father or grandfather survives, so the great-grandfather takes the grandfather’s place in every school.'};}}
 // great-grandchildren through sons
 const gg=h.greatGrandsons+h.greatGranddaughters;
 if(gg){
  if(h.sons||h.grandsons){for(const id of ['greatGrandsons','greatGranddaughters'])if(h[id])extra.push(zeroRow(id,h.sons?'Excluded by a surviving son.':'Excluded by a surviving son’s son (a nearer male-line descendant).',h[id]));}
  else if(h.granddaughters)pre.review.push('Son’s daughters together with great-grandchildren through sons: how a lower-generation relative affects a higher-generation female (the “blessed brother” question) differs between jurists, and the completing one-sixth for a lower generation depends on it. This mixed-generation case is withheld for scholarly review.');
  else{core.heirs.grandsons=h.greatGrandsons;core.heirs.granddaughters=h.greatGranddaughters;relabel.grandsons={id:'greatGrandsons',label:label('greatGrandsons')};relabel.granddaughters={id:'greatGranddaughters',label:label('greatGranddaughters')};}
 }
 const arhamPresent=h.maternalGrandfather>0||(clean&&lines.length>0);
 const eligible=arhamEligible(school,policy);
 core.__blocks=grandPlan.blocks;core.__arhamPending=arhamPresent&&eligible;core.__arhamOnly=arhamPresent&&!Object.entries(core.heirs).some(([k,v])=>v>0&&!REMOTE_MAPPED.includes(k));
 if(bad||pre.errors.length){const r=calculateCore({...input,heirs:bad?h:{...emptyHeirs()},flags:{}});const errors=[...pre.errors,...(bad?r.errors:[])];return{status:'invalid',school,errors,review:[],notes:[],steps:[],rows:[]};}
 if(pre.review.length||grandPlan.review.length)return{status:'review',school,errors:[],review:[...pre.review,...grandPlan.review],notes:[],steps:[],rows:[]};
 const r=calculateCore(core);
 if(r.status!=='calculated'){if(arhamPresent&&core.__arhamOnly&&r.status==='review'&&r.review.length===0){}return r;}
 // relabel mapped rows
 for(const row of r.rows){const m=relabel[row.id];if(m){row.id=m.id;row.label=m.label;row.reason=(m.note?m.note+' ':'')+row.reason;}}
 for(const id of Object.keys(grandPlan.blocks)){}
 r.rows.push(...extra);
 r.policy=policy;r.sources=new Set();
 if(h.maternalGreatGrandmother||h.paternalGreatGrandmother||h.grandfathersMother){r.sources.add('grandmotherLines');r.sources.add('grandmotherSummary');if(school==='Maliki')r.sources.add('risalaGrandmothers');}
 if(h.greatGrandfather||(school==='Hanafi'&&input.hanafiGrandfather==='sahibayn'))r.sources.add('grandmotherSummary');
 if(r.adjustment==='Radd to spouse')r.sources.add('raddSpouse');
 // distant kindred
 if(arhamPresent){
  const noBlood=!r.rows.some(x=>!['husband','wives'].includes(x.id)&&x.share.cmp(0)>0);
  const lineRowsCount=l=>l.sons+l.daughters;
  const allLineRows=(why)=>lines.map((l,i)=>({...zeroRow(`arham-${i}-x`,why,lineRowsCount(l)),label:`Children of ${REL_NAME[l.rel].toLowerCase()} ${i+1}`}));
  if(r.reserved.cmp(0)>0&&noBlood&&eligible){
   const d=arhamDistribute({school,method:ar.method,lines:clean?lines:[],mgf:h.maternalGrandfather,amount:r.reserved,hanafiGrandfather:input.hanafiGrandfather});
   if(d.review.length)return{status:'review',school,errors:[],review:d.review,notes:[],steps:[],rows:[]};
   r.notes=r.notes.filter(n=>!/^(Classical Hanafi position|Hanbali position|Classical Maliki)/.test(n));r.steps=r.steps.filter(x=>x.title!=='Identify the balance');r.rows.push(...d.rows);r.reserved=f(0);r.adjustment='Distant kindred';r.notes.push(...d.notes);r.notes.push('Distant kindred inherit only because no sharer (other than a spouse) and no residuary survives; a spouse keeps the fixed share.');r.steps.push({title:'Distribute the balance to distant kindred',text:'No residuary and no blood fixed-share heir survives, so the balance after any spouse goes to the distant kindred under the selected method.'});for(const c of d.cites)r.sources.add(c);r.sources.add('arhamOrder');
  }else{
   const why=!eligible?(school==='Maliki'||school==='Shafi‘i'?'Classical Maliki and Shafi‘i rules do not make distant kindred heirs; the balance goes to the treasury. Choose “Later radd and distant kindred” for the later position.':''):'A sharer, residuary or radd heir takes the estate before distant kindred.';
   if(h.maternalGrandfather)r.rows.push(zeroRow('maternalGrandfather',why));
   r.rows.push(...allLineRows(why));r.notes.push(why);r.sources.add('arhamOrder');
  }
 }
 r.rows.sort((a,b)=>{const ia=HEIRS.findIndex(x=>x.id===a.id),ib=HEIRS.findIndex(x=>x.id===b.id);return(ia<0?999:ia)-(ib<0?999:ib)});
 const total=r.rows.reduce((n,x)=>n.add(x.share),f(0)).add(r.reserved);if(total.cmp(1)!==0)throw Error(`Conservation failure: ${total}`);
 r.total=total;
 if(school==='Hanafi'&&input.hanafiGrandfather==='sahibayn')r.notes.push('Hanafi grandfather: Abu Yusuf and Muhammad’s position (the grandfather shares with siblings as in the other schools) is applied instead of Abu Hanifa’s exclusion. The Zayd-method details such as muʿadda and Akdariyya are assumed to carry over unchanged.');
 return r;
}

export function scenarioPlan(input){
 const school=input.school??'Hanafi',h={...emptyHeirs(),...input.heirs},flags=input.flags??{};
 const pp=input.pregnancy??{},preg=flags.pregnancy?{relation:pp.relation??'child',max:(pp.max===''||pp.max==null)?PREGNANCY_DEFAULT_MAX[school]:pp.max}:null;
 const mp=input.missing??{},miss=flags.missing?{heir:mp.heir??'sons',count:mp.count??1}:null;
 const errors=[];
 if(preg){if(!PREG_IDS[preg.relation])errors.push('Choose who the unborn child would be.');if(!Number.isInteger(preg.max)||preg.max<1||preg.max>4)errors.push('Choose how many children to allow for (1 to 4).');}
 if(miss){if(!HEIRS.some(x=>x.id===miss.heir)||!(h[miss.heir]>0))errors.push('The missing person must be one of the heirs entered. Enter that heir category first.');else if(!Number.isInteger(miss.count)||miss.count<1||miss.count>h[miss.heir])errors.push('The number of missing persons cannot exceed the number entered for that heir category.');}
 return{preg,miss,errors};
}

export function calculate(input){
 const plan=scenarioPlan(input);
 const notesAdd=[];
 if(input.flags?.simultaneous)notesAdd.push('Deaths with unknown order: the Hanafi, Maliki, Shafi‘i and Hanbali schools all hold that those who died together do not inherit from one another; each estate passes to the heirs who were alive, leaving the co-deceased out. Make sure the other person who died is not entered as an heir here, and run the second estate separately.');
 if(plan.errors.length)return{status:'invalid',school:input.school,errors:plan.errors,review:[],notes:[],steps:[],rows:[]};
 if(!plan.preg&&!plan.miss){const r=calcExtended(input);if(r.notes)r.notes.push(...notesAdd);if(r.sources)r.simultaneous=notesAdd.length>0;if(r.status==='calculated'&&notesAdd.length)r.sources.add('drowning');return r;}
 const school=input.school??'Hanafi',base={...emptyHeirs(),...input.heirs};
 const variants=[];
 const pregOpts=plan.preg?(()=>{const o=[],[mid,fid]=PREG_IDS[plan.preg.relation];for(let m=0;m<=plan.preg.max;m++)for(let fm=0;m+fm<=plan.preg.max;fm++)o.push({m,f:fm,mid,fid});return o})():[{m:0,f:0}];
 const missOpts=plan.miss?[0,plan.miss.count]:[0];
 for(const p of pregOpts)for(const k of missOpts){const hv={...base};if(plan.preg){hv[p.mid]+=p.m;hv[p.fid]+=p.f;}if(k)hv[plan.miss.heir]-=k;variants.push({p,k,hv});}
 const results=[];
 for(const v of variants){const r=calcExtended({...input,heirs:v.hv});if(r.status!=='calculated')return{status:r.status==='invalid'?'invalid':'review',school,errors:r.errors??[],review:['One of the scenarios that must be computed could not be calculated, so no safe release amount exists: '+[...(r.errors??[]),...(r.review??[])].join(' ')],notes:[],steps:[],rows:[]};results.push(r);}
 const ids=HEIRS.map(x=>x.id).filter(id=>base[id]>0);
 const rowsOut=[],tableMin={},sourceSet=new Set(['fetusHeld']);
 const eachIn=(r,id,mapped)=>{const row=r.rows.find(x=>x.id===id);return row?row.each:f(0)};
 let release=f(0);
 for(const id of ids){
  const present=base[id]-(plan.miss&&plan.miss.heir===id?plan.miss.count:0);
  let min=null,max=f(0);
  results.forEach((r,vi)=>{const e=eachIn(r,id);if(min===null||e.cmp(min)<0)min=e;if(e.cmp(max)>0)max=e;});
  const share=min.mul(present);release=release.add(share);
  rowsOut.push({id,label:label(id),count:present,share,base:share,each:present?min:f(0),reason:`Released now: the smallest amount this heir receives in any of the ${results.length} possible outcomes (largest possible: ${max}). The difference is held.`,source:'fetusHeld',type:share.cmp(0)>0?'Minimum certain share':'Nothing certain',max});
 }
 const hold=f(1).sub(release);
 let fetusMax=f(0);
 if(plan.preg)variants.forEach((v,i)=>{const r=results[i];const sh=eachIn(r,v.p.mid).mul(v.p.m).add(eachIn(r,v.p.fid).mul(v.p.f));if(sh.cmp(fetusMax)>0)fetusMax=sh;});
 const notes=[...notesAdd];
 if(plan.preg)notes.push(`Pregnancy: outcomes with 0 to ${plan.preg.max} child${plan.preg.max>1?'ren':''} of any sex were computed (${results.length} scenarios in total). The unborn child could take up to ${fetusMax} of the estate. The child inherits only if born alive within the maximum gestation period, which this app does not compute. The reserved count follows the school text found: Hanafi, a single son’s share; Maliki and Shafi‘i, four; the Hanbali count was not sourced, so 4 is used as a cautious default. Change it above if a scholar advises otherwise.`);
 if(plan.miss)notes.push(`Missing heir: each present heir receives the lesser of the “missing person alive” and “missing person dead” outcomes; the difference is held until his or her status is established or a judge rules on death. This is the position reported as the fatwa in the four schools (Ibn Ḥanbal, Abu Yusuf, the Shafi‘i school). The waiting period is a judicial decision and is not computed.`);
 notes.push(`${hold} of the net estate is held back. Release it, or redistribute it by re-running this case with the facts known, once the birth or the missing person’s status is settled.`);
 const res={status:'calculated',school,policy:input.surplus??'classical',errors:[],review:[],notes,steps:[{title:'Compute every possible outcome',text:`${results.length} scenario${results.length>1?'s were':' was'} calculated with the ordinary rules of ${school}.`},{title:'Release only what is certain',text:`Each present heir receives the smallest entitlement across all scenarios (total ${release}); ${hold} is held.`}],rows:rowsOut,adjustment:plan.preg&&plan.miss?'Pregnancy and missing heir':plan.preg?'Reserve for pregnancy':'Reserve for missing heir',reserved:hold,reservedLabel:plan.preg?'Held for the unborn child / uncertain outcomes':'Held for the missing heir / uncertain outcomes',total:f(1),before:f(1),scenario:{count:results.length,fetusMax,release,hold,preg:plan.preg,miss:plan.miss},sources:sourceSet};
 if(plan.miss)sourceSet.add('missingHeir');if(plan.preg)sourceSet.add('fetusHeld');
 const total=rowsOut.reduce((n,x)=>n.add(x.share),f(0)).add(hold);if(total.cmp(1)!==0)throw Error(`Conservation failure: ${total}`);
 return res;
                                                           }
