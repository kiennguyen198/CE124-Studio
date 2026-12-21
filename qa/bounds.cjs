const {start}=require('./start.cjs'),A=require('assert/strict'),fs=require('fs');
(async()=>{
 const {page:p,browser,go,click,shot,errors}=await start(1366,768);
 const dims=[[320,640],[360,740],[390,844],[430,932],[544,670],[650,810],[768,1024],[850,630],[851,640],[1024,640],[1093,515],[1152,675],[1280,600],[1366,720],[1536,730],[1920,970],[667,375],[740,360],[844,390],[915,412]];
 const report=[];let index=0;
 async function ready(){await p.waitForFunction(()=>window.ready3===true,null,{timeout:40000})}
 async function calc(name,allow){
   for(let [width,height] of allow||dims){
    // Pace large resize batches on laptops without changing any assertions.
    if(process.env.CE124_GENTLE==='1')await p.waitForTimeout(95);
    await p.setViewportSize({width,height});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    const check=await p.evaluate(()=>{
     const canvas=document.querySelector('#canvas, #stage>canvas:not([hidden])'),q=el=>el.getBoundingClientRect(),w=innerWidth,h=innerHeight;
     let sides=[],cover=[],cut=[],clips=[];
     let vis=el=>el.offsetHeight>0&&el.offsetWidth>0;
     const region=document.querySelector('dialog[open]')||document.body;
     const tiny=region===document.body&&canvas?q(canvas).height<101:false;
     const list=[...region.querySelectorAll('button,select,input,a')].filter(vis);
     for(let el of list){
      const r=q(el),x=r.left+r.width/2,y=r.top+r.height/2;
      const txt=el.id||el.dataset.act||el.dataset.pin||el.innerText.slice(0,15);
      const pr=el.parentElement;if(el.id==='potNumber'&&r.width<58)cut.push('POT-INPUT');
      if(r.left<-1||r.right>w+1||r.bottom>h+1||r.top<-1){
       let scroll=false;
       for(let a=pr;a&&a!==document.documentElement;a=a.parentElement){
         const s=getComputedStyle(a);
         if((r.left<-1&&s.overflowX!=='hidden'&&a.scrollLeft>0)||(r.right>w+1&&a.scrollWidth>a.clientWidth&&/auto|scroll/.test(s.overflowX))||((r.bottom>h+1||r.top<-1)&&a.scrollHeight>a.clientHeight&&/auto|scroll/.test(s.overflowY)))scroll=true;
       }
       if(!scroll&&region===document.body&&(canvas||document.querySelector('#rail')||r.left<-1||r.right>w+1)&&!el.closest('#guide,#drawer,#support,#marks,#cal,#helpbox'))sides.push(txt);
      }
      if(el.tagName==='BUTTON'&&el.scrollWidth>el.clientWidth+3&&el.innerText.trim())cut.push(txt);
      if(y>1&&y<h-1&&x>1&&x<w-1&&!el.disabled&&!el.closest('#guide,#drawer,#marks,#support')&&!el.contains(document.elementFromPoint(x,y))){
       let hidden=false;
       for(let a=pr;a&&a!==document.body;a=a.parentElement){
        const r=q(a),s=getComputedStyle(a);
        if((/auto|scroll/.test(s.overflowY)&&(y<r.top||y>r.bottom))||(/auto|scroll/.test(s.overflowX)&&(x<r.left||x>r.right)))hidden=true
       }
       if(!hidden)cover.push(txt);
      }
     }
     for(let i of region.querySelectorAll('nav,#rail,#controls,header,.modePicker,#dock,.row,#readout,.cluster,.extras,#subbar,footer,#workspace,#modalBody,#tray'))if(vis(i)&&i.scrollWidth>i.clientWidth+3)clips.push([i.id||i.className||i.localName,i.scrollWidth-i.clientWidth]);
     return {doc:document.documentElement.scrollWidth-w,area:canvas?Math.round(q(canvas).height):null,tiny,cut,cover,sides,clips,modal:region===document.body?0:region.scrollWidth-region.clientWidth};
    });
    report.push({name,width,height,...check});index++;
    if(process.env.SHOTS&&[320,390,851,1093,667,915].includes(width))await shot('audit/'+name+'-'+width);
   }
 }
 try{
  if(process.env.BOARDS){
    let units=0;
    const views=[[320,640],[390,844],[667,375],[844,390],[850,630],[851,640],[1093,515],[1366,720]];
    for(let lab=1;lab<5;lab++){
     await go('ban.html?lab='+lab+'&flat=1');await ready();
     for(let circuit of await p.locator('#circuit option').evaluateAll(o=>o.map(x=>x.value))){
      await p.selectOption('#circuit',circuit);
      const choices=await p.locator('#unit option').evaluateAll(o=>o.map(x=>x.value));
      for(let unit of choices){
       await p.selectOption('#unit',unit);
       if(!/MẪU/.test(await p.locator('#mode').textContent()))await click('demo');
       A.match(await p.locator('#mode').textContent(),/MẪU/);
       A.equal(await p.locator('#unit').inputValue(),unit);A.equal(await p.locator('#circuit').inputValue(),circuit);
       let study=await p.locator('#next').innerText();
       A.match(study,/Hiện sóng|VOM/);
       const screen=study.includes('Hiện sóng')?'scope':'vom';
       await click('view-amp');await calc(circuit+'-'+unit,views);
       await click('view-'+screen);await calc(circuit+'-'+unit+'-'+screen,[[320,640],[844,390],[1366,720]]);
       units++;
      }
     }
     console.log('Lab '+lab+' checked all examples. Cumulative units',units);
    }
    A.equal(units,43);
  }else if(!process.env.ONLY5){
   await go('index.html');await calc('home');
   await go('ban.html?lab=3&flat=1'); await ready();await p.selectOption('#circuit','ce2');await p.selectOption('#unit','3');await click('demo');await calc('CE2');
   await click('view-scope');await calc('scope');await click('scopeMenu');await calc('settings');await p.keyboard.press('Escape');
   await go('ban.html?lab=4&flat=1');await ready();await p.selectOption('#circuit','mos');await p.selectOption('#unit','2');await click('demo');await calc('mos');
  }
  if(!process.env.SKIP5&&!process.env.BOARDS){
   await p.setViewportSize({width:1366,height:768});await go(process.env.FLAT5?'lab5.html?flat=1&still':'lab5.html?still');await ready();
   if(process.env.DIST==='qa/work'&&!process.env.SHOTS)await p.evaluate(()=>window.lab?.fast?.());
   await calc('lab5');await p.locator('#guide').click();await calc('lab5sheet');
   if(process.env.EXTRA){
    await p.locator('#guide').click();
    for(let name of ['amp','scope','gen','vom','supply']){
     await p.locator('[data-v="'+name+'"]').click();
     await calc('lab5-'+name);
     await p.locator('#menu5').click();await calc('menu5-'+name);await p.keyboard.press('Escape');
    }
    await p.locator('#practice').click();
    await p.locator('#leadhead3').click();await p.click('[data-q5="vm4"]');await p.keyboard.press('Escape');
    await p.click('#lead6');await p.click('#menu5');await p.click('[data-q5="pad-P1"]');await p.click('[data-q5="pad-R1"]');await calc('probe5');
    await p.click('#pot5');await calc('pot5');await p.keyboard.press('Escape');
   }
  }
  const errorsOnly=report.filter(o=>o.doc||o.tiny||o.sides.length||o.cut.length||o.modal>1);
  console.log(index,'viewports checked.',errorsOnly.length,'issues (see JSON)');console.log(JSON.stringify(errorsOnly.slice(0,2)));
  if(process.env.STRICT)A.equal(errorsOnly.length,0);
  A.deepEqual(errors,[]);
 }finally{fs.mkdirSync('qa/audit/v2',{recursive:true});fs.writeFileSync('qa/audit/v2/'+(process.env.LOG||'bounds')+'.json',JSON.stringify(report,null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
