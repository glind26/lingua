/* Lingua learning model: deterministic, local-only study scheduling. */
(function(root){
  'use strict';
  function scheduleReview(card,rating,now=Date.now()){
    const next={...card,reps:Number(card.reps)||0,intervalDays:Number(card.intervalDays)||0,ease:Number(card.ease)||2.5};
    if(rating==='again'){
      next.reps=0;next.intervalDays=0;next.ease=Math.max(1.3,next.ease-0.2);next.dueAt=now+10*60*1000;
    }else{
      next.reps++;
      const previous=next.intervalDays;
      if(rating==='hard'){next.intervalDays=Math.max(1,Math.round((previous||1)*1.2));next.ease=Math.max(1.3,next.ease-0.15);}
      else if(rating==='good'){next.intervalDays=previous===0?1:previous===1?3:Math.round(previous*next.ease);}
      else if(rating==='easy'){next.intervalDays=previous===0?4:Math.round(previous*next.ease*1.3);next.ease+=0.15;}
      else throw new Error('Unknown review rating: '+rating);
      next.dueAt=now+next.intervalDays*86400000;
    }
    next.lastReviewedAt=now;
    return next;
  }
  function dueWords(words,now=Date.now()){return words.filter(w=>!w.dueAt||w.dueAt<=now);}
  function dateKey(date){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
  function streakLength(log,now=new Date()){
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    if(!log[dateKey(d)])d.setDate(d.getDate()-1);
    if(!log[dateKey(d)])return 0;
    let count=0;
    while(log[dateKey(d)]){count++;d.setDate(d.getDate()-1);}
    return count;
  }
  root.LinguaLearning={scheduleReview,dueWords,dateKey,streakLength};
})(typeof window!=='undefined'?window:globalThis);
