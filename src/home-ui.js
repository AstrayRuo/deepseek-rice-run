export function createHomeUI(client){
  const $=id=>document.getElementById(id);
  let ready=false,required=false,board='distance',page=1,total=0,requestNumber=0,onProfile=()=>{},previousFocus;
  let mode='register',pending=false,restoring=Boolean(client.getProfile()),restoreStarted=false;
  const shown=id=>!$(id).classList.contains('hidden');
  const modalOpen=()=>shown('nickname-panel')||shown('leaderboard-panel');
  const canStart=()=>ready&&!restoring&&Boolean(client.getProfile())&&!modalOpen();
  function updateStart(){$('start').disabled=!canStart();}
  function renderProfile(){
    const profile=client.getProfile();
    $('player-name').textContent=profile?.nickname??'小鲸鱼';
    $('player-name').title=profile?.nickname??'';
    $('profile-storage-warning').classList.toggle('hidden',!profile||client.isRemembered());
    $('change-nickname').disabled=restoring;
    $('change-nickname').textContent=restoring?'恢复登录中…':'切换玩家';
    updateStart();
  }
  function notifyProfile(){onProfile(client.getProfile(),client.getScores());}
  function showNicknameMode(value){
    mode=value;
    const login=mode==='login';
    $('nickname-title').textContent=login?'登录玩家':'注册玩家';
    $('nickname-help').textContent=login?'输入原来的昵称，继续使用你的成绩。':'用一个昵称创建玩家，保存你的成绩。';
    $('nickname-save').textContent=login?'登录':'注册';
    $('nickname-mode').textContent=login?'新玩家？注册':'已有昵称？登录';
    $('nickname-error').textContent='';
  }
  function openNickname(force=false){
    if(restoring||pending)return;
    required=force;previousFocus=document.activeElement;
    $('nickname-input').value='';
    showNicknameMode(force?'register':'login');
    $('nickname-cancel').classList.toggle('hidden',force);
    $('nickname-panel').classList.remove('hidden');updateStart();
    $('nickname-input').focus({preventScroll:true});
  }
  function closeNickname(){
    $('nickname-panel').classList.add('hidden');renderProfile();
    const target=[previousFocus,$('start'),$('change-nickname')].find(el=>el?.isConnected&&!el.disabled&&el.offsetParent!==null&&el.tabIndex>=0);
    target?.focus({preventScroll:true});
  }
  function setNicknamePending(value){
    pending=value;
    $('nickname-form').setAttribute('aria-busy',String(value));
    $('nickname-input').readOnly=value;
    for(const id of ['nickname-save','nickname-mode','nickname-cancel'])$(id).disabled=value;
    $('nickname-save').textContent=value?(mode==='login'?'登录中…':'注册中…'):(mode==='login'?'登录':'注册');
  }
  $('nickname-form').addEventListener('submit',async event=>{
    event.preventDefault();
    if(pending)return;
    $('nickname-error').textContent='';
    setNicknamePending(true);
    $('nickname-input').focus({preventScroll:true});
    try{
      const nickname=$('nickname-input').value;
      if(mode==='login')await client.login(nickname);
      else await client.register(nickname);
    }catch(error){
      $('nickname-error').textContent=error.message;
      return;
    }finally{setNicknamePending(false);}
    closeNickname();
    notifyProfile();
    void flushProfile();
  });
  $('nickname-mode').onclick=()=>{
    if(pending)return;
    showNicknameMode(mode==='register'?'login':'register');
    $('nickname-input').focus({preventScroll:true});
  };
  $('nickname-cancel').onclick=()=>{if(!required&&!pending)closeNickname();};
  $('change-nickname').onclick=()=>openNickname();
  function tabs(){
    $('leaderboard-distance').setAttribute('aria-selected',String(board==='distance'));
    $('leaderboard-rice').setAttribute('aria-selected',String(board==='rice'));
  }
  async function refresh(){
    const number=++requestNumber,requestedBoard=board,requestedPage=page;
    $('leaderboard-list').replaceChildren();
    $('leaderboard-status').textContent='正在加载排行榜…';
    if(['leaderboard-refresh','leaderboard-prev','leaderboard-next'].some(id=>$(id)===document.activeElement))$('leaderboard-close').focus({preventScroll:true});
    $('leaderboard-refresh').disabled=true;$('leaderboard-prev').disabled=true;$('leaderboard-next').disabled=true;
    try{
      const data=await client.getLeaderboard(requestedBoard,requestedPage);
      if(number!==requestNumber||!shown('leaderboard-panel'))return;
      total=data.total;
      $('leaderboard-status').textContent=total?'共 '+total+' 位玩家':'还没有成绩，跑一局来冲榜吧。';
      for(const entry of data.entries){
        const row=document.createElement('li'),position=document.createElement('span'),name=document.createElement('span'),score=document.createElement('strong');
        position.className='rank-position';position.textContent=String(entry.rank).padStart(2,'0');
        name.className='rank-name';name.textContent=entry.nickname;name.title=entry.nickname;
        score.className='rank-score';score.textContent=(requestedBoard==='distance'?'最远距离：':'吃白饭数：')+Number(entry.value).toLocaleString('zh-CN')+(requestedBoard==='distance'?' 米':' 盆');
        row.classList.toggle('is-me',entry.playerId===client.getProfile()?.id);
        row.classList.toggle('top-three',entry.rank<=3);
        row.append(position,name,score);$('leaderboard-list').append(row);
      }
      $('leaderboard-page').textContent='第 '+page+' / '+Math.max(1,Math.ceil(total/50))+' 页';
      $('leaderboard-prev').disabled=page<=1;$('leaderboard-next').disabled=page*50>=total;
    }catch{
      if(number!==requestNumber||!shown('leaderboard-panel'))return;
      $('leaderboard-status').textContent='排行榜暂时连接不上，请点击刷新重试。';
      $('leaderboard-page').textContent='第 '+page+' 页';
    }finally{if(number===requestNumber)$('leaderboard-refresh').disabled=false;}
  }
  function closeLeaderboard(){
    ++requestNumber;$('leaderboard-panel').classList.add('hidden');updateStart();
    $('leaderboard-toggle').focus({preventScroll:true});
  }
  $('leaderboard-toggle').onclick=()=>{
    if(!client.getProfile()){openNickname(true);return;}
    page=1;$('leaderboard-panel').classList.remove('hidden');tabs();updateStart();void refresh();$('leaderboard-close').focus({preventScroll:true});
  };
  $('leaderboard-close').onclick=closeLeaderboard;
  for(const [id,value] of [['leaderboard-distance','distance'],['leaderboard-rice','rice']])$(id).onclick=()=>{
    if(board===value)return;board=value;page=1;tabs();void refresh();
  };
  $('leaderboard-refresh').onclick=()=>void refresh();
  $('leaderboard-prev').onclick=()=>{if(page>1){page--;void refresh();}};
  $('leaderboard-next').onclick=()=>{if(page*50<total){page++;void refresh();}};
  $('leaderboard-panel').addEventListener('pointerdown',event=>{if(event.target===$('leaderboard-panel'))closeLeaderboard();});
  window.addEventListener('keydown',event=>{
    if(!modalOpen())return;
    if(event.key==='Escape'){
      event.preventDefault();
      if(shown('leaderboard-panel'))closeLeaderboard();else if(!required&&!pending)closeNickname();
    }
    if(event.key==='Tab'){
      const panel=shown('nickname-panel')?$('nickname-panel'):$('leaderboard-panel');
      const items=[...panel.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(el=>el.offsetParent!==null);
      const first=items[0],last=items.at(-1);
      if(!items.includes(document.activeElement)){event.preventDefault();(event.shiftKey?last:first)?.focus();}
      else if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    }
  });
  async function flushProfile(){
    const id=client.getProfile()?.id;
    if(!id)return;
    const before=client.getScores();
    await client.flush();
    if(client.getProfile()?.id!==id)return;
    const after=client.getScores();
    if(Object.keys(after).some(key=>after[key]!==before[key]))notifyProfile();
  }
  window.addEventListener('online',()=>void flushProfile());
  async function restoreProfile(){
    try{await client.restore();}
    catch{ /* Keep the cached player while the service is unreachable. */ }
    restoring=false;
    renderProfile();
    if(!client.getProfile()){
      if(shown('leaderboard-panel'))closeLeaderboard();
      openNickname(true);
    }
    notifyProfile();
    void flushProfile();
  }
  renderProfile();if(!client.getProfile())openNickname(true);
  return {
    modalOpen,
    canStart,
    requireNickname(){if(!client.getProfile())openNickname(true);return canStart();},
    setReady(value){ready=value;updateStart();},
    setProfileCallback(callback){
      onProfile=callback;
      if(client.getProfile())notifyProfile();
      if(restoring&&!restoreStarted){restoreStarted=true;void restoreProfile();}
    }
  };
}
