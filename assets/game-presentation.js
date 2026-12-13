(() => {
 'use strict';
 const priority=['생존 / 제작','생활 / 경영','수집형 RPG','액션 / 어드벤처 / RPG','비주얼노벨 / 퍼즐','리듬'];
 const genres=[...priority,'포켓몬 / 수집','협동 / 퍼즐','액션 / 플랫포머','전략 / 덱빌딩','배틀로얄 / 슈팅'];
 const aliases={
  '생존·샌드박스':genres[0],'생존·제작':genres[0],'생활·경영':genres[1],
  '수집·RPG':genres[2],'전략·수집 RPG':genres[2],'수집·경영 RPG':genres[2],'퍼즐·RPG':genres[2],
  '액션 RPG':genres[3],'액션·어드벤처':genres[3],'MMORPG':genres[3],'러닝·액션':genres[3],
  '추리·비주얼 노벨':genres[4],'공포·비주얼 노벨':genres[4],'시뮬레이션·서사':genres[4],
  '리듬·육성':genres[5],'아이돌·육성':genres[5],
  '포켓몬스터':genres[6],'위치 기반·수집 RPG':genres[6],'로그라이크·수집 RPG':genres[6],'카드·수집':genres[6],
  '협동·퍼즐':genres[7],'협동·어드벤처':genres[7],'협동·공포':genres[7],
  '액션·플랫포머':genres[8],'전략·덱빌딩':genres[9],'배틀로얄·슈팅':genres[10]
 };
 function genre(value,fallback){return genres.includes(value)?value:aliases[value]||aliases[fallback]||(genres.includes(fallback)?fallback:genres[3]);}
 function order(names,items){const counts=new Map();for(const x of items)counts.set(x.genre,(counts.get(x.genre)||0)+1);return [...names].sort((a,b)=>{const ai=priority.indexOf(a),bi=priority.indexOf(b);return (ai<0?99:ai)-(bi<0?99:bi)||(counts.get(b)||0)-(counts.get(a)||0)||a.localeCompare(b,'ko');});}
 function byHours(a,b){return (a.hours==null?1:0)-(b.hours==null?1:0)||(b.hours??0)-(a.hours??0)||a.title.localeCompare(b.title,'ko');}
 const endingHours={
  '포켓몬스터Pt 기라티나':{hours:35,url:'https://videogamescritic.com/game/pokemon-platinum-1000008025'},
  '포켓몬스터 X':{hours:31,url:'https://gamestimate.com/rankings/longest-games'},
  '포켓몬스터 샤이닝 펄':{hours:26,url:'https://gamestimate.com/rankings/longest-games'},
  'It Takes Two':{hours:13,url:'https://www.dekudeals.com/items/it-takes-two'}
 };
 function metric(x){const note=(x.playNote||'').trim().replace(/^엔딩\s*(\d+)\s*회\s*(?:봄|완료)?$/,'엔딩 $1회');let hours=x.hours,estimated=!!x.hoursEstimated,source=x.hoursSource;const endings=Number(note.match(/^엔딩\s*(\d+)회$/)?.[1]||0);if(hours==null&&endings&&endingHours[x.title]){hours=endingHours[x.title].hours*endings;estimated=true;source=endingHours[x.title].url;}if(hours==null)return {primary:note,secondary:'',estimated:false};const value=hours.toLocaleString('ko-KR',{maximumFractionDigits:1});return {primary:estimated?`약 ${value}시간`:`${Math.floor(hours).toLocaleString('ko-KR')}시간 이상`,secondary:note,estimated,source};}
 window.SJ_GAME_PRESENTATION={genres,genre,order,byHours,metric};
})();
