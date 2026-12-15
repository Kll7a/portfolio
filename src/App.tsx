import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUpRight, MapPin, Pause, Play, Send } from 'lucide-react';
import LanguageSwitcher from './components/LanguageSwitcher';
import {useI18n} from './i18n';
import Skills from './pages/Skills';
import Works from './pages/Works';
import {track} from './events';

const telegram='https://t.me/cringearchitect';
const email='kllproduc7ion@gmail.com';
const base=import.meta.env.BASE_URL;

export default function App(){
  const {lang,t}=useI18n();
  const ru=lang==='ru';
  const portrait=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  const [active,setActive]=useState('main');
  const sections=['main','works','skills','contact'];
  const labels=ru?['Главная','Работы','Обо мне','Контакты']:['Home','Work','About','Contact'];
  useEffect(()=>{
    function position(){
      const section=location.hash.replace(/^#\/?/,'').split('/')[0] || 'main';
      document.getElementById(section)?.scrollIntoView();
    }
    function update(){
      const ids=['contact','skills','works','main'];
      setActive(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3?'contact':
        ids.find(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<innerHeight*.32)||'main');
    }
    position();update();

    window.addEventListener('scroll',update,{passive:true});
    return ()=>{window.removeEventListener('scroll',update)};
  },[]);
  return <MotionConfig reducedMotion="user">
    <header><div className="wrap bar">
      <a className="brand" href="#main">I.Kirill<span>.</span></a>
      <nav aria-label={t.nav.label}>{sections.map((id,i)=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>{document.getElementById(id)?.scrollIntoView();if(id==='works')track('works')}}>{labels[i]}</a>)}</nav>
      <LanguageSwitcher/>
    </div></header>
    <main className="wrap">
      <section id="main" className="hero">
        <div className="identity"><div className="kicker">{ru?'Кирилл Иванников':'Kirill Ivannikov'}</div>
          <h1>{ru?'Арт-':'Art '}<em>{ru?'директор':'Director'}</em></h1></div>
        <div className="portrait">
          <video ref={portrait} muted loop playsInline autoPlay preload="auto" aria-label={t.main.videoLabel}
            onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
            onError={e=>{e.currentTarget.poster=base+'photo/photo_black.jpg'}}
            src={base+'photo/AI_generation_video.mp4'}/>
          <button aria-label={playing?(ru?'Пауза':'Pause'):(ru?'Воспроизвести':'Play')} onClick={()=>{
            const video=portrait.current;
            if(video?.paused) void video.play().catch(()=>setPlaying(false));
            else video?.pause();
          }}>{playing?<Pause size={14}/>:<Play size={14}/>}</button>
        </div>
        <div className="intro"><p>{t.main.pitch}</p>
          <div className="actions"><a className="pill primary" href="#works" onClick={()=>track('works')}>{t.main.viewWorks}<ArrowUpRight size={19}/></a>
          <a className="pill" href="#contact">{ru?'Обсудить проект':'Discuss a project'}</a></div>
          <small><MapPin size={15}/>{ru?'Ташкент, Узбекистан':'Tashkent, Uzbekistan'} · UTC+5</small>
        </div>
      </section>
      <Works/>
      <section id="skills" className="blockSection"><div className="kicker">02 / {labels[2]}</div>
        <div className="heading"><h2>{ru?'Как я работаю':'How I work'}</h2></div>
        <Skills/>
      </section>
      <section id="contact" className="blockSection"><div className="kicker">03 / {labels[3]}</div>
        <h2>{ru?'Обсудим проект?':'Let’s work together'}</h2>
        <p>{ru?'Пришлите задачу, сроки и форматы. Предложу подход и оценю объём работы. Для обсуждения вакансии отправьте описание роли.':'Send a brief, timeline and formats for a project estimate, or share a role description to discuss a position.'}</p>
        <div className="actions"><a href={telegram} className="pill primary" onClick={()=>track('telegram')}><Send size={17}/>{ru?'Написать в Telegram':'Message on Telegram'}</a>
        <a href={'mailto:'+email} onClick={()=>track('email')}>{email}</a><a href="tel:+998935041537">+998 93 504 15 37</a></div>
      </section>
    </main>
  </MotionConfig>
}
