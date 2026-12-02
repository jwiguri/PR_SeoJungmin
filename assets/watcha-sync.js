(() => {
 'use strict';
 const profile='https://pedia.watcha.com/ko/users/36lvX0080BvXd';
 const canonical=id=>String(id||'').replace(/^watcha-/,'');
 function plan(current,input,now=Date.now()) {
  if(!input||input.profile!==profile||!Array.isArray(input.items))throw Error('이 프로필의 JSON 파일이 아닙니다. 양식의 profile과 items를 확인하세요.');
  const stamp=input.exportedAt||input.importedAt,time=Date.parse(stamp),previous=Date.parse(current.exportedAt||current.importedAt);
  if(typeof stamp!=='string'||!/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(stamp)||!Number.isFinite(time)||time>now+300000)throw Error('파일에 유효한 exportedAt(데이터 기준 시각)이 필요합니다.');
  if(time<previous)throw Error('마지막 업데이트보다 오래된 파일입니다. 최신 파일을 선택하세요.');
  if(input.items.length>20000)throw Error('한 번에 20,000개까지 가져올 수 있습니다.');
  const seen=new Set(),old=new Map(current.items.map(x=>[canonical(x.id),x])),added=[],changed=[];
  for(const raw of input.items){
   const id=canonical(raw?.id);
   if(!/^[mtb][a-zA-Z0-9]+$/.test(id)||seen.has(id))throw Error('잘못되었거나 중복된 작품 ID가 있습니다.');seen.add(id);
   if(!['영화','시리즈·애니','책'].includes(raw.type)||typeof raw.title!=='string'||!raw.title.trim()||raw.title.length>300||!(raw.rating===null||typeof raw.rating==='number'&&raw.rating>=.5&&raw.rating<=5&&Number.isInteger(raw.rating*2)))throw Error('작품 제목·분류·별점(0.5 단위 또는 null)을 확인하세요.');
   const existing=old.get(id);
   if(existing){if(existing.type!==raw.type)throw Error('기존 작품과 분류가 다른 ID가 있습니다.');if(existing.rating!==raw.rating)changed.push({...existing,rating:raw.rating});}
   else added.push({id:id.startsWith('b')?'watcha-'+id:id,title:raw.title.trim(),type:raw.type,genre:typeof raw.genre==='string'&&raw.genre.trim()?raw.genre.trim():'미분류',rating:raw.rating,heart:false,hours:0,source:'왓챠피디아',url:'https://pedia.watcha.com/ko/contents/'+id,poster:typeof raw.poster==='string'&&raw.poster.startsWith('https://')?raw.poster:''});
  }
  if(time===previous&&(added.length||changed.length))throw Error('같은 기준 시각에 다른 내용이 있습니다. 파일의 데이터 기준 시각을 확인하세요.');
  const updates=new Map(changed.map(x=>[canonical(x.id),x]));
  return {added,changed,next:{profile,exportedAt:new Date(time).toISOString(),items:[...current.items.map(x=>updates.get(canonical(x.id))||x),...added]}};
 }
 window.SJ_WATCHA_SYNC={plan,profile};
})();
