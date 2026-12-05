'use strict';
const $=id=>document.getElementById(id);
const rooms=[["living","Гостиная","Бордовое кресло на фоне деревянных стеллажей","Текстиль и дерево","В гостиной удобно начать с расстановки мебели. Где вы читаете, где собираетесь вместе? От этого зависят расположение светильников и ширина проходов."],["kitchen","Кухня","Кухня с деревянными фасадами и каменной столешницей","Камень и орех","До отделки стоит определить размеры техники и рабочей поверхности. На плане можно проверить, как открываются шкафы и сколько места остаётся у острова."],["bedroom","Спальня","Светлая спальня с бордовым покрывалом","Свет и фактура","Положение кровати задаёт места для розеток и света у изголовья. Образцы ткани и отделки полезно посмотреть вместе при дневном и вечернем освещении."]];
let slide=0, chosen=0;
function place(id,i){$(id).src='assets/'+rooms[i][0]+'.jpg';$(id).alt=rooms[i][2]}
function move(by){slide=(slide+by+rooms.length)%rooms.length;place('hero-img',slide);$('room').textContent=rooms[slide][1];$('count').firstChild.textContent='0'+(slide+1)+' '}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
document.querySelectorAll('.card').forEach(el=>el.onclick=()=>{chosen=Number(el.dataset.i);place('detail-img',chosen);$('detail-title').textContent=rooms[chosen][1];$('detail-text').textContent=rooms[chosen][4];$('detail').showModal()});
$('close').onclick=()=>$('detail').close();
function edit(){$('result').hidden=true;$('brief').hidden=false;$('status').textContent=''}
$('discuss').onclick=()=>{$('detail').close();edit();let s='Интересует концепция «'+rooms[chosen][1]+'».';if(!$('wish').value.includes(s))$('wish').value=($('wish').value+' '+s).trim()};
document.querySelectorAll('.pick').forEach(el=>el.onclick=()=>{edit();$('service').value=el.dataset.service});
$('area').oninput=()=>$('area').setCustomValidity('');
$('brief').onsubmit=e=>{e.preventDefault();let a=$('area').value.trim();if(a&&(!/^\d+([.,]\d+)?$/.test(a)||!(Number(a.replace(',','.'))>0))){$('area').setCustomValidity('Укажите число больше нуля или оставьте поле пустым.');$('area').reportValidity();return}
$('message').value=['Здравствуйте! Хочу обсудить ремонт квартиры.','Мой запрос — '+$('service').value.toLowerCase()+'.',a?'Площадь — '+a+' м².':'',$('wish').value.trim()].filter(Boolean).join('\n');
$('brief').hidden=true;$('result').hidden=false;$('status').textContent='Текст подготовлен. Отправки не было.';$('message').focus()};
$('edit').onclick=()=>{edit();$('service').focus()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Текст скопирован.'}catch{$('message').focus();$('message').select();$('status').textContent='Текст выделен. Скопируйте его через меню устройства.'}};
const variants=[["Ремонт квартиры","по согласованной смете","До начала работ вместе разберём, что входит в стоимость и какие материалы понадобятся."],["Ваш ремонт —","от первого замера до приёмки","Покажем, как будет проходить ремонт и что вы принимаете на каждом этапе."],["Дизайн и ремонт","в одних руках","Одна команда отвечает за планировку, подбор материалов и отделку."],["Вы видите,","как идёт ремонт","Показываем ход работ на фотографиях и обсуждаем следующий этап."],["Сначала обсудим,","как вы хотите жить","Продумаем, где собираться за ужином, работать и отдыхать. С этого начнём проект вашей квартиры."]];
const choice=new URLSearchParams(location.search).get('title');
if(/^[1-5]$/.test(choice)){
  const [first,tail,lead]=variants[Number(choice)-1],em=document.createElement('em'),title=document.querySelector('h1');
  title.className='variant';
  em.textContent=tail;
  title.replaceChildren(first+' ',em);
  document.querySelector('.lead').textContent=lead;
  document.querySelector('.intro .kicker').textContent='Дизайн и отделка · эскиз '+choice;
}
