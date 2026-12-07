'use strict';
(() => {
  const handled=new Set();
  let timer, pending=false, granted=null, epoch=0, retryAt=0;
  const owner=()=>window.MASTER_AUTH?.user()?.id;
  const eligible=()=>owner() && !document.documentElement.classList.contains('master-auth-locked') &&
    !document.hidden && (!location.hash || location.hash==='#dashboard') &&
    new URLSearchParams(location.search).get('janela')!=='preparatorio-final' &&
    !document.querySelector('dialog[open]');
  function schedule(){
    if(timer||pending||handled.has(owner())||!eligible())return;
    timer=setTimeout(()=>{timer=null;show();},Math.max(650,retryAt-Date.now()));
  }
  async function show(){
    if(!eligible())return;
    const id=owner(), current=epoch;
    if(handled.has(id)||pending)return;
    pending=true;
    try{
      if(granted!==id){
        const client=window.MASTER_AUTH.client();
        if(!client.rpc)return;
        const {data,error}=await client.rpc('master_reivindicar_aviso_final');
        if(current!==epoch||owner()!==id)return;
        if(error)throw error;
        if(data!==true){handled.add(id);return;}
        granted=id;
      }
      if(!eligible())return;
      const d=document.createElement('dialog');
      d.id='final-announcement';d.setAttribute('aria-labelledby','final-announcement-title');
      d.innerHTML='<div class="fa-layout"><figure><img src="./preparatorio-final/hac-leito.webp?v=osce-2" alt="Pôster ilustrado de OSCE. Uma estudante mede a pressão de um paciente no hospital, sob observação de uma examinadora. Um cronômetro marca o tempo da estação."></figure>'+
        '<section><small>CLÍNICA MÉDICA II · 8º PERÍODO</small><h2 id="final-announcement-title">Preparatório Final</h2>'+
        '<p>Como você quer estudar hoje?</p>'+
        '<button data-area="prioridades"><strong>Revisar P1 e P2</strong><span>Retome os temas da prova teórica por prioridade e teste seu raciocínio com questões comentadas.</span></button>'+
        '<button data-area="hac"><strong>Treinar para a Prática HAC</strong><span>Conduza uma estação de enfermaria. Pratique anamnese, exame físico, hipóteses, exames esperados e conduta.</span></button>'+
        '<button class="fa-dismiss" autofocus>Fechar e não mostrar novamente</button></section></div>';
      d.addEventListener('click',event=>{
        const button=event.target.closest('button');
        if(!button)return;
        d.close();
        if(button.dataset.area)window.MasterFinal.open(button.dataset.area);
      });
      d.addEventListener('close',()=>d.remove(),{once:true});
      document.body.append(d);d.showModal();handled.add(id);granted=null;
    }catch{retryAt=Date.now()+60000;}
    finally{if(epoch===current){pending=false;schedule();}}
  }
  function reset(){
    epoch++;clearTimeout(timer);timer=null;pending=false;granted=null;retryAt=0;
    document.getElementById('final-announcement')?.remove();
  }
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('online',schedule);
  window.FinalAnnouncement={schedule,reset};
})();
