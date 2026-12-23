/* MusiKalendaryo: Roman calendar for the Philippines plus the parish's own celebrations. */
(function(){
const D=(y,m,d)=>new Date(y,m-1,d), add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const diff=(a,b)=>Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function easter(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return D(y,n/31|0,n%31+1)}
const cache={};
function year(y){ if(cache[y])return cache[y];
  const E=easter(y),dec3=D(y,12,3),adv=add(dec3,-dec3.getDay()),jan2=D(y,1,2),epi=add(jan2,(7-jan2.getDay())%7);
  const bap=add(epi,epi.getDate()>=7?1:7),xmas=D(y,12,25),fam=xmas.getDay()===0?D(y,12,30):add(xmas,7-xmas.getDay());
  const jan1=D(y,1,1),nino=add(jan1,(7-jan1.getDay())%7+14);
  // Solemnities that give way to Sundays of Lent, Holy Week or the Easter Octave
  let jos=D(y,3,19);const q=diff(jos,E); if(q>=-7&&q<=0)jos=add(E,-8);else if(jos.getDay()===0&&q>=-46)jos=add(jos,1);
  let ann=D(y,3,25);const r=diff(ann,E); if(r>=-7&&r<=7)ann=add(E,8);else if(ann.getDay()===0&&r<0)ann=add(ann,1);
  return cache[y]={E,adv,epi,bap,fam,nino,jos,ann};
}
const COLORS={white:'White',red:'Red',green:'Green',violet:'Violet',blue:'Blue',rose:'Rose',gold:'Gold',black:'Black'};
function ordo(d){
  const y=d.getFullYear(),Y=year(y),k=key(d),md=k.slice(5),e=diff(d,Y.E),dow=d.getDay(),is=x=>key(x)===k;
  let season,color,title,rank=dow?'Weekday':'Sunday',note='',week;
  const advD=diff(d,Y.adv);
  if(md>='12-25'||diff(d,Y.bap)<=0){season='Christmas';color='white';title=md>='12-26'?`${ord(d.getDate()-24)} day in the Octave of Christmas`:dow?`${WD[dow]} in Christmas Time`:'Sunday after Christmas'}
  else if(advD>=0){season='Advent';color='violet';week=(advD/7|0)+1;
    title=dow?(md>='12-17'?`December ${d.getDate()}, weekday of Advent`:`${WD[dow]} of the ${ord(week)} Week of Advent`):`${ord(week)} Sunday of Advent`; if(!dow&&week===3)color='rose';
    if(md>='12-16'&&md<='12-24')note=`Simbang Gabi, day ${d.getDate()-15} of 9`;}
  else if(e>=-46&&e<0){season=e>=-3?'Easter Triduum':'Lent';color='violet';
    if(e<-42){title=e===-46?'Ash Wednesday':`${WD[dow]} after Ash Wednesday`;if(e===-46)rank='Fasting and abstinence'}
    else{week=((e+42)/7|0)+1;title=dow?`${WD[dow]} of the ${ord(week)} Week of Lent`:`${ord(week)} Sunday of Lent`;if(!dow&&week===4)color='rose'}
    if(e===-7){title='Palm Sunday of the Passion of the Lord';color='red'} if(e>-7&&e<-3)title=`${WD[dow]} of Holy Week`;
    if(e===-3){title='Holy Thursday, Mass of the Lord’s Supper';color='white';rank='Sacred Triduum'}
    if(e===-2){title='Good Friday of the Passion of the Lord';color='violet/black';rank='Fasting and abstinence';note='Violet for the Siete Palabras. Black from Ya Murio, after the seventh word, through the Good Friday liturgy.'}
    if(e===-1){title='Holy Saturday, Easter Vigil';color='white';rank='Sacred Triduum'}}
  else if(e>=0&&e<=49){season='Easter';color='white';week=(e/7|0)+1;
    title=dow?(e<7?`${WD[dow]} in the Octave of Easter`:`${WD[dow]} of the ${ord(week)} Week of Easter`):`${ord(week)} Sunday of Easter`; if(e<8)rank='Solemnity';
    if(e===0)title='Easter Sunday of the Resurrection of the Lord'; if(e===7)title='Second Sunday of Easter, Divine Mercy Sunday';
    if(e===42){title='The Ascension of the Lord';rank='Solemnity'} if(e===49){title='Pentecost Sunday';rank='Solemnity';color='red'}}
  else{season='Ordinary Time';color='green';
    week=e<0?(diff(d,add(Y.bap,-Y.bap.getDay()))/7|0)+1:34-((diff(Y.adv,d)-1)/7|0);
    title=dow?`${WD[dow]} of the ${ord(week)} Week in Ordinary Time`:`${ord(week)} Sunday in Ordinary Time`}
  const base=title;
  // Celebrations of the day
  const strong=season==='Advent'||season==='Lent'||season==='Easter'||season==='Easter Triduum';
  const set=(t,r,c)=>{title=t;rank=r;color=c};
  const priv=(e>=-7&&e<8);            // Holy Week and Easter Octave admit nothing else
  let f=window.DATA.fixed[md]; if(md==='03-19'||md==='03-25')f=null;
  if(f&&!priv){const[t,r,c]=f,parish=/Parish/.test(r);
    const lord=['02-02','08-06','09-14','11-09'].includes(md);
    if(r==='Solemnity'||parish||r==='Commemoration'){ if(parish&&!dow&&strong)note=base; else if(parish)note=note||base; set(t.replace(/ \(Philippine Patronal Solemnity\)/,'').replace(' – ',', '),r,c)}
    else if(r==='Feast'){ if(dow||lord&&!strong)set(t,r,c)}
    else if(dow){ if(season==='Lent'||(md>='12-17'&&md<='12-24'))note=note?note+'. '+t:'May be commemorated: '+t; else set(t,r,c)}}
  if(is(Y.jos))set('Saint Joseph, Spouse of the Blessed Virgin Mary','Solemnity','white');
  if(is(Y.ann))set('The Annunciation of the Lord','Solemnity','white');
  if(is(Y.epi))set('The Epiphany of the Lord','Solemnity','white');
  if(is(Y.bap))set('The Baptism of the Lord','Feast','white');
  if(is(Y.nino))set('Santo Niño, the Holy Child','Feast','white');
  if(is(Y.fam))set('The Holy Family of Jesus, Mary and Joseph','Feast','white');
  if(e===50)set('Mary, Mother of the Church','Memorial','white');
  if(e===56)set('The Most Holy Trinity','Solemnity','white');
  if(e===63)set('The Most Holy Body and Blood of Christ','Solemnity','white');
  if(e===68)set('The Most Sacred Heart of Jesus','Solemnity','white');
  if(e===69&&!/Solemnity|Parish/.test(rank))set('The Immaculate Heart of Mary','Memorial','white');
  if(is(add(Y.adv,-7))){if(md==='11-22')note='Also the feast of Saint Cecilia, patron of the HIJP Music Ministry';set('Our Lord Jesus Christ, King of the Universe','Solemnity','white')}
  if(md==='05-18'&&!priv){if(title!==base&&title!=='')note=title;else note=base;set('Titular Fiesta of the Holy Infant Jesus','Parish Titular Fiesta','gold')}
  if(dow===6&&rank==='Weekday'&&!priv&&!(md>='12-17')){note=note||(season==='Ordinary Time'?'':base);set('Saturday of the Blessed Virgin Mary','Parish Marian Saturday','blue')}
  // Gloria and Alleluia, for whoever prepares the lineup
  const high=/Solemnity|Feast|Fiesta/.test(rank)||e===0;
  let gloria=high||(!dow&&!['Advent','Lent'].includes(season))||e===-3||e===-1; if(rank==='Fasting and abstinence'||e===-7)gloria=false;
  if(md>='12-16'&&md<='12-24')gloria=null; if(md==='11-02')gloria=false; if(md>='12-26')gloria=true;
  const alleluia=!(e>=-46&&e<-1);
  if(md==='11-02'){color='black';note='The choir wears black pauldrons at every Mass today.'}
  /* December 24: the last Misa de Gallo in the morning, the Christmas Mass at midnight */
  const masses=md==='12-24'?[{mass:'am',title:'Misa de Gallo, Ninth Day',note:'Morning Mass, the last of the Simbang Gabi.'+(dow?'':' '+title+'.')},{mass:'mid',title:'Christmas Mass at Midnight',rank:'Solemnity',season:'Christmas',color:'white',colorLabel:'White',gloria:true,note:'The Nativity of the Lord.'}]:null;
  return{masses,date:d,key:k,title,rank,season,color,colorLabel:color==='violet/black'?'Violet, then black':COLORS[color],note,gloria,alleluia};
}
window.Ordo={ordo,key,add,diff,today(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-').map(Number);return D(...p)},parse(s){const p=s.split('-').map(Number);return D(...p)}};
})();
