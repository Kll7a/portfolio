import { ChevronLeft, ChevronRight, Link2, Play, X } from 'lucide-react';
import {useState,useEffect,useRef} from 'react';
import {useReducedMotion} from 'motion/react';
import {useI18n} from '../i18n';
import {track} from '../events';

// zoom: scales the thumbnail inside its frame, for covers that have bars around the picture
type SliderVideo = { key: string; url: string; thumb: string; alt?: string; zoom?: number };

// keys are `yt-<videoId>`
const ytId = (video: SliderVideo) => video.key.replace(/^yt-/, '');
const ytEmbedSrc = (video: SliderVideo) =>
  `https://www.youtube-nocookie.com/embed/${ytId(video)}?autoplay=1&rel=0&modestbranding=1`;

const ytThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

const PRODUCTION_VIDEOS: SliderVideo[] = [
  { key: 'yt-4mtjLr5kH5E', url: 'https://youtu.be/4mtjLr5kH5E', thumb: ytThumb('4mtjLr5kH5E') },
  { key: 'yt-sGdFyTPj2fk', url: 'https://youtu.be/sGdFyTPj2fk', thumb: ytThumb('sGdFyTPj2fk') },
  { key: 'yt-QH1E6UWgr5U', url: 'https://youtu.be/QH1E6UWgr5U', thumb: ytThumb('QH1E6UWgr5U') },
  { key: 'yt-sy2q_I9hlpI', url: 'https://youtu.be/sy2q_I9hlpI', thumb: ytThumb('sy2q_I9hlpI') },
  { key: 'yt-3BjxPnTwLvQ', url: 'https://youtu.be/3BjxPnTwLvQ', thumb: ytThumb('3BjxPnTwLvQ') },
  { key: 'yt-yPIXXIB8wVk', url: 'https://youtu.be/yPIXXIB8wVk', thumb: ytThumb('yPIXXIB8wVk') },
];

const DIGITAL_PR_VIDEOS: SliderVideo[] = [
  { key: 'yt-7x0NW1qSjDg', url: 'https://youtu.be/7x0NW1qSjDg', thumb: ytThumb('7x0NW1qSjDg') },
  { key: 'yt-lW-juLVFA3Y', url: 'https://youtu.be/lW-juLVFA3Y', thumb: ytThumb('lW-juLVFA3Y') },
  { key: 'yt-q6x2mmlzuXo', url: 'https://youtu.be/q6x2mmlzuXo', thumb: ytThumb('q6x2mmlzuXo') },
  { key: 'yt-hDQq59VbcNM', url: 'https://youtu.be/hDQq59VbcNM', thumb: ytThumb('hDQq59VbcNM') },
  { key: 'yt-JGG5Lryi0Hg', url: 'https://youtu.be/JGG5Lryi0Hg', thumb: ytThumb('JGG5Lryi0Hg') },
  { key: 'yt-moCImK_W5II', url: 'https://youtu.be/moCImK_W5II', thumb: ytThumb('moCImK_W5II') },
  { key: 'yt-b6gZbmceT7s', url: 'https://youtu.be/b6gZbmceT7s', thumb: ytThumb('b6gZbmceT7s') },
];

const MOTION_VIDEOS: SliderVideo[] = [
  { key: 'yt-1KHMN-cxAQc', url: 'https://youtu.be/1KHMN-cxAQc', thumb: ytThumb('1KHMN-cxAQc') },
  { key: 'yt-6KNkt1Lk5_o', url: 'https://youtu.be/6KNkt1Lk5_o', thumb: ytThumb('6KNkt1Lk5_o') },
  { key: 'yt-_wfHC5LTrqU', url: 'https://youtu.be/_wfHC5LTrqU', thumb: ytThumb('_wfHC5LTrqU') },
  { key: 'yt-jaZas0ZlTaA', url: 'https://youtu.be/jaZas0ZlTaA', thumb: ytThumb('jaZas0ZlTaA') },
  { key: 'yt-M1SN7xeCzYw', url: 'https://youtu.be/M1SN7xeCzYw', thumb: ytThumb('M1SN7xeCzYw') },
  { key: 'yt-HqX4QeXxXcI', url: 'https://youtu.be/HqX4QeXxXcI', thumb: ytThumb('HqX4QeXxXcI') },
];

const LOTTIE_VIDEOS: SliderVideo[] = [
  { key: 'yt-ZnDBqPRPWos', url: 'https://youtu.be/ZnDBqPRPWos', thumb: ytThumb('ZnDBqPRPWos') },
  { key: 'yt-0fVuoEDo4EI', url: 'https://youtu.be/0fVuoEDo4EI', thumb: ytThumb('0fVuoEDo4EI'), zoom: 1.3 },
];

// Telegram video stickers (512×512 WebM with transparency) from /public/telegram_stickers; the name after the number is the label
const TELEGRAM_STICKERS = [
  '02_laptop',
  '04_sleep',
  '05_tongue',
  '06_phone',
  '07_time',
  '08_cool',
  '09_pray',
  '10_facepalm',
  '11_fly',
];


const groups=[PRODUCTION_VIDEOS,DIGITAL_PR_VIDEOS,MOTION_VIDEOS,LOTTIE_VIDEOS];
const names=['Production','Digital / PR','Motion / VFX','Lottie','Telegram'];
const projects=groups.flatMap((group,category)=>group.map((video,index)=>({video,category,index})));
const picks=[projects[3],projects[13],projects[0],projects[14]];
const slug=(item:typeof projects[number])=>item===projects[3]?'status':ytId(item.video);
const fromHash=()=>projects.find(p=>location.hash==='#/works/'+slug(p));
function Sticker({name}:{name:string;key?:string}){
  const ref=useRef<HTMLVideoElement>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const el=ref.current!;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting&&!reduced) void el.play().catch(()=>{});
      else el.pause();
    });
    observer.observe(el);
    return ()=>observer.disconnect();
  },[reduced]);
  return <video ref={ref} src={import.meta.env.BASE_URL+'telegram_stickers/'+name+'.webm'} muted loop playsInline preload="metadata" controls={!!reduced} aria-label={name.split('_')[1]}/>
}

export default function Works(){
  const {lang,t}=useI18n();
  const ru=lang==='ru';
  const [filter,setFilter]=useState(-1);
  useEffect(()=>{
    const select=(event:Event)=>{
      setFilter((event as CustomEvent<number>).detail);
      document.getElementById('works')?.scrollIntoView();
    };
    window.addEventListener('work-filter',select);
    return ()=>window.removeEventListener('work-filter',select);
  },[]);
  const [current,setCurrent]=useState(fromHash);
  const [copied,setCopied]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const items=filter===-1?picks:projects.filter(p=>filter===-2||p.category===filter);
  useEffect(()=>{
    const sync=()=>setCurrent(fromHash());
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  useEffect(()=>{
    setCopied(false);
    if(current){dialog.current?.showModal();track('project',slug(current))}
    else dialog.current?.close();
  },[current]);
  function open(p:typeof projects[number],replace=false){
    const url='#/works/'+slug(p);
    if(replace)history.replaceState(history.state,'',url);
    else history.pushState({gallery:true},'',url);
    setCurrent(p);
  }
  function close(){
    if(history.state?.gallery) history.back();
    else {history.replaceState(null,'','#works');setCurrent(undefined)}
  }
  const playlist=current&&items.includes(current)?items:projects;
  const position=current?playlist.indexOf(current):0;
  const step=(dir:number)=>open(playlist[(position+dir+playlist.length)%playlist.length],true);
  const stats=[
    ['6+',ru?'лет опыта':'years of experience'],
    ['7+',ru?'рекламных роликов для ТВ':'TV commercials'],
    ['500+',ru?'ресайзов разной сложности':'creative adaptations'],
    ['10+',ru?'программ в работе':'software tools in use'],
    ['3+',ru?'полноценных 3D-сцен для BTL':'complete 3D scenes for BTL']
  ];
  const filters=[ru?'Избранное':'Featured',ru?'Все':'All',...names];
  return <>
    <div className="stats">{stats.map(([value,label])=><div key={value}><strong>{value}</strong>{label}</div>)}</div>
    <section className="blockSection" id="works">
      <div className="kicker">01 / {ru?'Портфолио':'Portfolio'}</div>
      <h2>{ru?'Работы':'Work'}</h2>
      <div className="filters">{filters.map((label,i)=>{
        const value=i===0?-1:i===1?-2:i-2;
        return <button key={value} aria-pressed={value===filter} onClick={()=>{setFilter(value);track('filter',label)}}>{label}</button>
      })}</div>
      <div className="gallery">{items.map(p=><a key={p.video.key} aria-label={t.works.play(names[p.category],p.index+1)} href={'#/works/'+slug(p)} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();open(p)}}}>
        <div className={'cover '+(p.category%2?'vertical':'')}>
          <img src={p.video.thumb} loading="lazy" alt="" style={{scale:p.video.zoom}}/>
          <span><Play size={17} fill="currentColor"/></span>
        </div>
        <div className="caption"><h3>{names[p.category]}</h3></div>
      </a>)}</div>
      {(filter===4||filter===-2)&&<><h3 className="my-5">{t.works.telegramStickers}</h3><div className="stickers">{TELEGRAM_STICKERS.map(name=><Sticker name={name} key={name}/>)}</div></>}
      {filter===-1&&<button className="pill mx-auto mt-8" onClick={()=>{setFilter(-2);track('all');document.querySelector('.filters')?.scrollIntoView()}}>{ru?'Все работы':'All work'} · {t.works.videos(projects.length)}</button>}
    </section>
    <dialog ref={dialog} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
      {current&&<div className="case">
        <div className="caption"><h3>{names[current.category]}</h3><button aria-label={t.works.close} onClick={close}><X/></button></div>
        <iframe key={current.video.key} title={names[current.category]} src={ytEmbedSrc(current.video)} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
        <div className="controls">
          <button aria-label={t.works.prev} onClick={()=>step(-1)}><ChevronLeft/></button>
          {position+1} / {playlist.length}
          <button aria-label={t.works.next} onClick={()=>step(1)}><ChevronRight/></button>
          <a className="ml-auto" target="_blank" rel="noreferrer" href={current.video.url}>YouTube ↗</a>
          <button onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setCopied(true)}catch{window.prompt('URL',location.href)}}}><Link2 size={16}/>{copied?(ru?'Готово':'Copied'):(ru?'Ссылка':'Copy link')}</button>
        </div>
        <h4>{ru?'Мой опыт в этом направлении':'My experience in this field'}</h4>
        <p>{t.works.categories[current.category].services.slice(0,current.category===3?1:3).join(' · ')}</p>
      </div>}
    </dialog>
  </>
}
