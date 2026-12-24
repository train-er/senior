(() => {
  'use strict';
  const key='senior:ads:v1', id='AW-18646319891';
  let enabled=false, reported=false;
  function enable() {
    if(enabled) return;
    enabled=true;
    window.dataLayer=window.dataLayer||[];
    function tag(){window.dataLayer.push(arguments)}
    tag('consent','default',{ad_storage:'granted',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{allow_ad_personalization_signals:false,allow_enhanced_conversions:false});
    const js=document.createElement('script');
    js.async=true;js.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(js);
    const frame=document.querySelector('iframe[title="高齢者運動指導士 受講申込フォーム"]');
    if(!frame) return;
    window.addEventListener('message',event=>{
      if(reported||event.data!=='senior-basic:saved:v1'||!/^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(event.origin))return;
      try {
        let src=event.source;
        for(let n=0;n<5 && src && src!==frame.contentWindow;n++)src=src.parent;
        if(!src||src!==frame.contentWindow)return;
      }catch{return}
      reported=true;
      tag('event','conversion',{send_to:id+'/tnvBCIH8ztAdEJOGobtF'});
    });
  }
  let choice;
  try{choice=sessionStorage.getItem(key)}catch{}
  if(choice==='yes')return enable();
  if(choice==='no')return;
  const bar=document.createElement('aside');
  bar.style.cssText='position:fixed;bottom:8px;left:50%;transform:translateX(-50%);width:min(94vw,680px);box-sizing:border-box;padding:12px 16px;background:#fff;color:#143448;z-index:2147483646;font:14px/1.55 sans-serif;box-shadow:0 2px 16px #0003;border:1px solid #aec9c5;border-radius:10px';
  bar.textContent='Google広告の効果測定にCookieを使い、ページ閲覧と受講申込フォームの送信成功をGoogleに伝えてよろしいですか？ 入力内容は送りません。拒否してもお申し込みいただけます。';
  const actions=document.createElement('div');bar.append(actions);
  for(const [label,value] of [['同意しない','no'],['同意する','yes']]){
    const btn=document.createElement('button');btn.type='button';btn.textContent=label;
    btn.style.cssText='font:inherit;background:#005e59;color:white;border:0;border-radius:6px;margin:8px 8px 0 0;padding:8px 14px;cursor:pointer';
    btn.onclick=()=>{try{sessionStorage.setItem(key,value)}catch{}bar.remove();if(value==='yes')enable()};
    actions.append(btn);
  }
  document.body.append(bar);
})();
