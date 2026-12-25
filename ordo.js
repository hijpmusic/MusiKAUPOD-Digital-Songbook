/* MusiKalendaryo: Roman calendar for the Philippines plus the parish's own celebrations. */
(function(){
const D=(y,m,d)=>new Date(y,m-1,d), add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const diff=(a,b)=>Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function easter(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return D(y,n/31|0,n%31+1)}
/* Celebrations added or corrected in 2.8.0: M memorial, F feast, o optional memorial */
const FIX=Object.assign({},window.DATA.fixed);delete FIX['04-02'];
`01-02|Saints Basil the Great and Gregory Nazianzen, Bishops and Doctors|M|white
01-07|Saint Raymond of Penyafort, Priest|o|white
01-09|Our Lord Jesus Christ, Señor Jesus Nazareno|F|red
01-13|Saint Hilary, Bishop and Doctor|o|white
01-17|Saint Anthony, Abbot|M|white
01-20|Saints Fabian and Sebastian, Martyrs|o|red
01-22|Saint Vincent, Deacon and Martyr|o|red
01-27|Saint Angela Merici, Virgin|o|white
02-03|Saint Blase, Bishop and Martyr|o|red
02-06|Saints Pedro Bautista, Paul Miki and Companions, Martyrs|M|red
02-08|Saint Josephine Bakhita, Virgin|o|white
02-11|Our Lady of Lourdes|o|white
02-14|Saints Cyril, Monk, and Methodius, Bishop|M|white
02-17|The Seven Holy Founders of the Servite Order|o|white
02-21|Saint Peter Damian, Bishop and Doctor|o|white
02-23|Saint Polycarp, Bishop and Martyr|M|red
03-04|Saint Casimir|o|white
03-08|Saint John of God, Religious|o|white
03-09|Saint Frances of Rome, Religious|o|white
03-18|Saint Cyril of Jerusalem, Bishop and Doctor|o|white
04-04|Saint Isidore, Bishop and Doctor|o|white
04-05|Saint Vincent Ferrer, Priest|o|white
04-07|Saint John Baptist de la Salle, Priest|M|white
04-11|Saint Stanislaus, Bishop and Martyr|M|red
04-13|Saint Martin I, Pope and Martyr|o|red
04-21|Saint Anselm, Bishop and Doctor|o|white
04-23|Saint George, Martyr|o|red
04-24|Saint Fidelis of Sigmaringen, Priest and Martyr|o|red
04-28|Saint Louis Grignion de Montfort, Priest|o|white
04-30|Saint Pius V, Pope|o|white
05-02|Saint Athanasius, Bishop and Doctor|M|white
05-10|Saint John of Avila, Priest and Doctor|o|white
05-12|Saints Nereus, Achilleus and Pancras, Martyrs|o|red
05-13|Our Lady of Fatima|o|white
05-15|Saint Isidore the Farmer|M|white
05-20|Saint Bernardine of Siena, Priest|o|white
05-21|Saint Christopher Magallanes and Companions, Martyrs|o|red
05-22|Saint Rita of Cascia, Religious|o|white
05-25|Saint Bede the Venerable, Priest and Doctor|o|white
05-26|Saint Philip Neri, Priest|M|white
05-27|Saint Augustine of Canterbury, Bishop|o|white
05-29|Saint Paul VI, Pope|o|white
06-01|Saint Justin, Martyr|M|red
06-02|Saints Marcellinus and Peter, Martyrs|o|red
06-06|Saint Norbert, Bishop|o|white
06-09|Saint Ephrem, Deacon and Doctor|o|white
06-19|Saint Romuald, Abbot|o|white
06-22|Saints John Fisher and Thomas More, Martyrs|o|red
06-27|Saint Cyril of Alexandria, Bishop and Doctor|o|white
06-30|The First Martyrs of the Church of Rome|o|red
07-04|Saint Elizabeth of Portugal|o|white
07-05|Saint Anthony Mary Zaccaria, Priest|o|white
07-06|Saint Maria Goretti, Virgin and Martyr|o|red
07-09|Saint Augustine Zhao Rong and Companions, Martyrs|o|red
07-13|Saint Henry|o|white
07-14|Saint Camillus de Lellis, Priest|o|white
07-15|Saint Bonaventure, Bishop and Doctor|M|white
07-16|Our Lady of Mount Carmel|o|white
07-20|Saint Apollinaris, Bishop and Martyr|o|red
07-21|Saint Lawrence of Brindisi, Priest and Doctor|o|white
07-23|Saint Bridget, Religious|o|white
07-24|Saint Sharbel Makhluf, Priest|o|white
07-30|Saint Peter Chrysologus, Bishop and Doctor|o|white
07-31|Saint Ignatius of Loyola, Priest|M|white
08-02|Saint Peter Julian Eymard, Priest|o|white
08-05|The Dedication of the Basilica of Saint Mary Major|o|white
08-07|Saint Cajetan, Priest|o|white
08-08|Saint Dominic, Priest|M|white
08-09|Saint Teresa Benedicta of the Cross, Virgin and Martyr|o|red
08-10|Saint Lawrence, Deacon and Martyr|F|red
08-12|Saint Jane Frances de Chantal, Religious|o|white
08-13|Saints Pontian and Hippolytus, Martyrs|o|red
08-16|Saint Roch|o|white
08-19|Saint Ezequiel Moreno Díaz, Bishop|o|white
08-23|Saint Rose of Lima, Virgin|o|white
08-25|Saint Louis|o|white
09-09|Saint Peter Claver, Priest|o|white
09-13|Saint John Chrysostom, Bishop and Doctor|M|white
09-16|Saints Cornelius, Pope, and Cyprian, Bishop, Martyrs|M|red
09-17|Saint Robert Bellarmine, Bishop and Doctor|o|white
09-19|Saint Januarius, Bishop and Martyr|o|red
09-20|Saints Andrew Kim Tae-gŏn, Paul Chŏng Ha-sang and Companions, Martyrs|M|red
09-23|Saint Pius of Pietrelcina (Padre Pio), Priest|M|white
09-27|Saint Vincent de Paul, Priest|M|white
10-05|Saint Faustina Kowalska, Virgin|o|white
10-06|Saint Bruno, Priest|o|white
10-09|Saint John Henry Newman, Priest and Doctor|o|white
10-11|Saint John XXIII, Pope|o|white
10-14|Saint Callistus I, Pope and Martyr|o|red
10-16|Saint Margaret Mary Alacoque, Virgin|o|white
10-17|Saint Ignatius of Antioch, Bishop and Martyr|M|red
10-19|Saint Paul of the Cross, Priest|o|white
10-21|Saint Pedro Calungsod, Martyr|F|red
10-22|Saint John Paul II, Pope|o|white
10-23|Saint John of Capistrano, Priest|o|white
10-24|Saint Anthony Mary Claret, Bishop|o|white
11-03|Saint Martin de Porres, Religious|o|white
11-10|Saint Leo the Great, Pope and Doctor|M|white
11-12|Saint Josaphat, Bishop and Martyr|M|red
11-15|Saint Albert the Great, Bishop and Doctor|o|white
11-16|Saint Gertrude, Virgin|o|white
11-18|The Dedication of the Basilicas of Saints Peter and Paul|o|white
11-23|Saint Clement I, Pope and Martyr|o|red
11-24|Saint Andrew Dung-Lac and Companions, Martyrs|M|red
11-25|Saint Catherine of Alexandria, Virgin and Martyr|o|red
12-09|Saint Juan Diego Cuauhtlatoatzin|o|white
12-10|Our Lady of Loreto|o|white
12-11|Saint Damasus I, Pope|o|white
12-21|Saint Peter Canisius, Priest and Doctor|o|white
12-23|Saint John of Kanty, Priest|o|white
12-29|Saint Thomas Becket, Bishop and Martyr|o|red
12-31|Saint Sylvester I, Pope|o|white`.split('\n').forEach(x=>{const[k,t,r,c]=x.split('|');FIX[k]=[t,{M:'Memorial',F:'Feast',o:'Optional Memorial'}[r],c]});
const DAYN=['First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth'];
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
    }
  else if(e>=-46&&e<0){season=e>=-3?'Easter Triduum':'Lent';color='violet';
    if(e<-42){title=e===-46?'Ash Wednesday':`${WD[dow]} after Ash Wednesday`;if(e===-46)rank='Fasting and abstinence'}
    else{week=((e+42)/7|0)+1;title=dow?`${WD[dow]} of the ${ord(week)} Week of Lent`:`${ord(week)} Sunday of Lent`;if(!dow&&week===4)color='rose'}
    if(e===-7){title='Palm Sunday of the Passion of the Lord';color='red'} if(e>-7&&e<-3)title=`${WD[dow]} of Holy Week`;
    if(e===-3){title='Holy Thursday, Mass of the Lord’s Supper';color='white';rank='Sacred Triduum'}
    if(e===-2){title='Good Friday of the Passion of the Lord';color='violet/black';rank='Fasting and abstinence';note='Violet for the Siete Palabras. Black from Ya Murio, after the seventh word, through the Good Friday liturgy.'}
    if(e===-1){title='Holy Saturday, Easter Vigil';color='white/gold';rank='Sacred Triduum';note='White vestments. The choir wears gold pauldrons from the Gloria on.'}}
  else if(e>=0&&e<=49){season='Easter';color='white';week=(e/7|0)+1;
    title=dow?(e<7?`${WD[dow]} in the Octave of Easter`:`${WD[dow]} of the ${ord(week)} Week of Easter`):`${ord(week)} Sunday of Easter`; if(e<8)rank='Solemnity';
    if(e===0)title='Easter Sunday of the Resurrection of the Lord'; if(e===7)title='2nd Sunday of Easter, Divine Mercy Sunday';
    if(e===42){title='The Ascension of the Lord';rank='Solemnity'} if(e===49){title='Pentecost Sunday';rank='Solemnity';color='red'}}
  else{season='Ordinary Time';color='green';
    week=e<0?(diff(d,add(Y.bap,-Y.bap.getDay()))/7|0)+1:34-((diff(Y.adv,d)-1)/7|0);
    title=dow?`${WD[dow]} of the ${ord(week)} Week in Ordinary Time`:`${ord(week)} Sunday in Ordinary Time`}
  const base=title;
  // Celebrations of the day
  const strong=season==='Advent'||season==='Lent'||season==='Easter'||season==='Easter Triduum';
  const set=(t,r,c)=>{title=t;rank=r;color=c};
  const priv=(e>=-7&&e<8);            // Holy Week and Easter Octave admit nothing else
  let f=FIX[md];if(md==='12-08'&&!dow)f=null;if(md==='12-09'&&dow===1)f=FIX['12-08']; if(md==='03-19'||md==='03-25')f=null;
  if(f&&!priv){const[t,r,c]=f,parish=/Parish/.test(r);
    const lord=['02-02','08-06','09-14','11-09'].includes(md);
    if(r==='Solemnity'||parish||r==='Commemoration'){ if(parish&&!dow&&strong)note='Falls on the '+base+'. Ask Father which Mass will be used.'; else if(parish)note=note||base; set(t.replace(/ \(Philippine Patronal Solemnity\)/,'').replace(' – ',', '),r,c)}
    else if(r==='Feast'){ if(dow||lord&&!strong)set(t,r,c)}
    else if(dow&&e!==-46){ if(season==='Lent'||md>='12-17')note='May be commemorated: '+t; else if(r==='Optional Memorial')note='Optional memorial: '+t; else set(t,r,c)}}
  if(is(Y.jos))set('Saint Joseph, Spouse of the Blessed Virgin Mary','Solemnity','white');
  if(is(Y.ann))set('The Annunciation of the Lord','Solemnity','white');
  if(is(Y.epi))set('The Epiphany of the Lord','Solemnity','white');
  if(is(Y.bap))set('The Baptism of the Lord','Feast','white');
  if(is(Y.nino))set('Santo Niño, the Holy Child','Feast','gold');
  if(is(Y.fam))set('The Holy Family of Jesus, Mary and Joseph','Feast','white');
  /* the Sunday after the octave of the Nativity of Mary, September 16 to 22 */
  if(!dow&&md>='09-16'&&md<='09-22')set('Our Lady of Peñafrancia, Patroness of Bicol','Solemnity in Bicol','gold');
  if(e===53&&!/Solemnity|Parish/.test(rank))set('Our Lord Jesus Christ, the Eternal High Priest','Feast','white');
  if(e===50&&!/Solemnity|Feast/.test(rank))set('Mary, Mother of the Church','Memorial','white');
  if(e===56)set('The Most Holy Trinity','Solemnity','white');
  if(e===63)set('The Most Holy Body and Blood of Christ','Solemnity','white');
  if(diff(D(y,6,24),Y.E)===68&&md==='06-23')set('Nativity of Saint John the Baptist','Solemnity','white');
  if(e===68)set('The Most Sacred Heart of Jesus','Solemnity','white');
  if(e===69&&!/Solemnity|Parish/.test(rank))set('The Immaculate Heart of Mary','Memorial','white');
  if(is(add(Y.adv,-7))){if(md==='11-22')note='Also the feast of Saint Cecilia, patron of the HIJP Music Ministry';set('Our Lord Jesus Christ, King of the Universe','Solemnity','white')}
  if(md==='05-18'&&!priv){note=!dow&&strong?'Falls on the '+(title||base)+'. Ask Father which Mass will be used.':title||base;set('Titular Fiesta of the Holy Infant Jesus','Parish Titular Fiesta','gold')}
  if(dow===6&&rank==='Weekday'&&season==='Ordinary Time'){set('Saturday of the Blessed Virgin Mary','Parish Marian Saturday','blue')}
  // Gloria and Alleluia, for whoever prepares the lineup
  const high=/Solemnity|Feast|Fiesta/.test(rank)||e===0;
  let gloria=high||(!dow&&!['Advent','Lent'].includes(season))||e===-3||e===-1; if(rank==='Fasting and abstinence'||e===-7)gloria=false;
  if(md>='12-16'&&md<='12-24')gloria=false; if(md==='11-02')gloria=false; if(md>='12-26')gloria=true;
  const alleluia=!(e>=-46&&e<-1);
  if(md==='11-02'){color='black';note='The choir wears black pauldrons at every Mass today.'}
  /* Misa de Gallo, December 16 to 24: votive Masses of Mary, in blue. Sundays of Advent and December 24 have other Masses too. */
  let masses=null;
  if(md>='12-15'&&md<='12-24'){const n=d.getDate()-16,own={title,rank,color,colorLabel:COLORS[color],gloria,note:''},misa={mass:'am',title:`Misa de Gallo, ${DAYN[n]} Day`,rank:'Votive Mass of Mary',color:'blue/white',colorLabel:'Blue or white',gloria:dow?null:true,note:'Votive Mass of the Blessed Virgin Mary. '+(dow?title:'Uses the prayers and readings of the '+title)+'.'};
    /* opt: a Mass people can choose in the lineup and event creator, but that is not shown on its own */
    masses=n>=0?[misa]:[];masses.push(Object.assign({mass:'day'},dow?{opt:1}:{},own));
    if(md<'12-24')masses.push({mass:'sg',opt:1,title:`Simbang Gabi, ${DAYN[n+1]} Evening`,rank:'Votive Mass of Mary',color:'blue/white',colorLabel:'Blue or white',gloria:dow?null:true,note:'Evening Mass of the nine days before Christmas, December 15 to 23.'});
    if(md==='12-24')masses.push({mass:'mid',title:'Christmas Mass at Midnight',rank:'Solemnity',season:'Christmas',color:'white',colorLabel:'White',gloria:true,note:'The Nativity of the Lord.'});
    else if(dow&&n>=0){title=misa.title;rank=misa.rank;color=misa.color;gloria=null;note=misa.note+(note?' '+note+'.':'')}}
  /* Masses of Mary are white or blue, as the priest chooses. Gold stays for Peñafrancia. */
  if((color==='white'||color==='blue')&&/Mary|Our Lady|Immaculate|Assumption|Visitation/.test(title)&&!/Joseph|Magdalene|Vianney|Joachim|Martha|Holy Family/.test(title)){color='white/blue';if(!/White or blue/.test(note))note=(note?note.replace(/([^.])$/,'$1.')+' ':'')+'White or blue, as the priest chooses.'}
  if(md==='12-31')masses=[{mass:'day',title,rank,color,colorLabel:COLORS[color],gloria,note},{mass:'mid',title:'Mary, the Holy Mother of God, Midnight Mass',rank:'Solemnity',season:'Christmas',color:'white/blue',colorLabel:'White or blue',gloria:true,note:'White or blue, as the priest chooses.'}];
  if(md==='01-01')masses=[{mass:'day',title:title+', Morning Mass',rank,color,colorLabel:'White or blue',gloria,note}];
  return{masses,date:d,key:k,title,rank,season,color,colorLabel:color==='violet/black'?'Violet, then black':color==='white/gold'?'White, then gold':color==='white/blue'?'White or blue':color==='blue/white'?'Blue or white':COLORS[color],note,gloria,alleluia};
}
window.Ordo={ordo,key,add,diff,today(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-').map(Number);return D(...p)},parse(s){const p=s.split('-').map(Number);return D(...p)}};
})();
