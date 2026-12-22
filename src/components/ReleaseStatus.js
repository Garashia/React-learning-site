import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { COURSE_REVISION, fetchLatestRevision, latestHref } from '../lessons/courseRelease';

export default function ReleaseStatus() {
  const { pathname, search }=useLocation();
  const [newRevision,setNewRevision]=useState(null);
  useEffect(()=>{
    // Local development uses the generated resources from the same npm command.
    if(process.env.NODE_ENV!=='production')return undefined;
    let alive=true;
    let pending;
    async function check() {
      if(document.visibilityState==='hidden'||pending)return;
      const controller=new AbortController();
      pending=controller;
      try {
        const revision=await fetchLatestRevision(controller.signal);
        if(alive)setNewRevision(revision!==COURSE_REVISION?revision:null);
      } catch { /* Offline: keep the current course usable. */ }
      finally {if(pending===controller)pending=null;}
    }
    check();
    const timer=window.setInterval(check,60000);
    window.addEventListener('focus',check);
    document.addEventListener('visibilitychange',check);
    return ()=>{
      alive=false;pending?.abort();window.clearInterval(timer);
      window.removeEventListener('focus',check);
      document.removeEventListener('visibilitychange',check);
    };
  },[]);
  const url=latestHref('#'+pathname+search);
  function refresh(e) {
    // An explicit refresh may discard unsaved sandbox edits, but not localStorage progress.
    if(pathname.startsWith('/lesson/')&&!window.confirm('最新版を開きます。編集中の演習コードは初期状態に戻ります。よろしいですか？'))e.preventDefault();
  }
  return <>
    {newRevision&&<aside className="release-banner" role="status">
      <span>新しい教材が公開されました。更新すると編集中のコードは初期化されます。</span>
      <a className="primary" href={url} onClick={refresh}>最新版に更新</a>
    </aside>}
    <footer className="release-footer">
      <span>教材バージョン <code>{COURSE_REVISION.slice(0,8)}</code></span>
      <a href={url} onClick={refresh}>最新版を開く</a>
    </footer>
  </>;
}
