window.addEventListener("DOMContentLoaded",()=>{
 new ProgressClock("#clock");
});

class ProgressClock{

constructor(qs){
this.el=document.querySelector(qs);
this.update();
}

update(){

const now=new Date();

const hr=now.getHours();
const min=now.getMinutes();
const sec=now.getSeconds();

const h_progress=(min/60);
const m_progress=(sec/60);

this.el.querySelector('[data-unit="h"]').innerText=hr>12?hr-12:hr;
this.el.querySelector('[data-unit="m"]').innerText=min.toString().padStart(2,"0");
this.el.querySelector('[data-unit="s"]').innerText=sec.toString().padStart(2,"0");

this.el.querySelector('[data-unit="ap"]').innerText=hr>=12?"PM":"AM";

this.updateRing("h",h_progress);
this.updateRing("m",m_progress);

setTimeout(()=>this.update(),1000);

}

updateRing(label,progress){

const ring=this.el.querySelector(`[data-ring="${label}"]`);

if(!ring) return;

const circumference=parseFloat(ring.getAttribute("stroke-dasharray"));

ring.setAttribute(
"stroke-dashoffset",
(1-progress)*circumference
);

}

}