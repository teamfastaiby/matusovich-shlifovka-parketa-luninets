(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){nav.classList.toggle('mopen')});}
  $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav&&nav.classList.remove('mopen')});});

  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.05,rootMargin:'0px 0px -40px 0px'});
  }
  function rev(){$$('.rv').forEach(function(el){if(io){io.observe(el)}else{el.classList.add('in')}});}

  function acc(){
    $$('.faq__q').forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.closest('.faq__i'),panel=$('.faq__a',item),open=item.classList.contains('on');
        $$('.faq__i').forEach(function(o){o.classList.remove('on');var pp=$('.faq__a',o);if(pp)pp.style.maxHeight='0px';});
        if(!open){item.classList.add('on');panel.style.maxHeight=(panel.scrollHeight+40)+'px';}
      });
    });
  }

  /* этапы шлифовки */
  function stages(){
    var box=$('#et'); if(!box) return;
    var fill=$('#etFill',box), steps=$$('.et__s',box);
    var title=$('#etTitle',box), text=$('#etText',box), img=$('#etImg',box);
    function pick(i){
      steps.forEach(function(s,k){s.classList.toggle('on',k===i)});
      if(fill) fill.style.width=(((i+1)/steps.length)*100).toFixed(1)+'%';
      var s=steps[i];
      if(title) title.textContent=s.getAttribute('data-title')||'';
      if(text) text.textContent=s.getAttribute('data-text')||'';
      if(img){var src=s.getAttribute('data-img'); if(src&&img.getAttribute('src')!==src) img.src=src;}
    }
    steps.forEach(function(s,i){s.addEventListener('click',function(){pick(i)});});
    pick(0);
  }

  /* покрытие */
  function coat(){
    var box=$('#coat'); if(!box) return;
    var img=$('#coatImg',box), veil=$('#coatVeil',box), sheen=$('#coatSheen',box);
    var t=$('#coatTitle',box), d=$('#coatDesc',box), list=$('#coatList',box);
    var DATA={
      oil:{title:"Бесцветное масло",desc:"Пол остаётся матовым и «дышит»: дерево на ощупь остаётся деревом. Подходит для паркета и досок, где важен натуральный вид.",list:["матовый, без плёнки на поверхности","подчёркивает рисунок дерева","локальный ремонт без полной перешлифовки"],filter:"saturate(1.04) brightness(1.02) contrast(1.02)",veil:"rgba(190,150,105,0.06)",sheen:".06"},
      colour:{title:"Цветное масло и лазурь",desc:"Тонирование задаёт оттенок: от светлого до тёмного ореха. Цвет наносим до финишного покрытия, поэтому он ровный по всей площади.",list:["подбор оттенка по образцу","ровный тон без пятен","можно сочетать с лаком или маслом"],filter:"sepia(.18) saturate(1.15) brightness(.97) contrast(1.04)",veil:"rgba(120,78,42,0.16)",sheen:".1"},
      lacquer:{title:"Лак",desc:"Плёнка на поверхности: выше стойкость к истиранию и легче мыть. Даёт заметный блеск — его и выбирают чаще всего для паркета в комнатах.",list:["стойкость к истиранию","проще уборка","глянец или полумат по выбору"],filter:"saturate(1.1) brightness(1.05) contrast(1.05)",veil:"rgba(255,240,215,0.05)",sheen:".38"},
      wax:{title:"Восковой алей",desc:"Тёплое матовое покрытие с лёгким шёлковым отблеском. Хорошо смотрится на массиве и доске, приятно на ощупь.",list:["шёлковый матовый блеск","приятная тактильность","уход специальными составами"],filter:"saturate(1.06) brightness(1.01) contrast(1.03)",veil:"rgba(205,170,120,0.08)",sheen:".18"}
    };
    function pick(k){
      var v=DATA[k]; if(!v) return;
      $$('.coat__btns button',box).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-fin')===k)});
      if(img) img.style.filter=v.filter;
      if(veil){veil.style.background=v.veil;}
      if(sheen){sheen.style.opacity=v.sheen;}
      if(t) t.textContent=v.title;
      if(d) d.textContent=v.desc;
      if(list) list.innerHTML=v.list.map(function(x){return '<li>'+x+'</li>'}).join('');
    }
    $$('.coat__btns button',box).forEach(function(b){
      b.addEventListener('click',function(){pick(b.getAttribute('data-fin'))});
    });
    pick('oil');
  }

  function init(){rev();acc();stages();coat();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
