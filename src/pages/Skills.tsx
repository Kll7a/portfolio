import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

import { useI18n } from '../i18n';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

type HardSkill = { id: string; name: string; file: string; cover?: boolean };

const blender: HardSkill = { id: 'blender', name: 'Blender', file: 'Blender.png' };
const afterEffects: HardSkill = { id: 'ae', name: 'After Effects', file: 'After Effects.png' };
const premiere: HardSkill = { id: 'pr', name: 'Premiere Pro', file: 'Premiere Pro.png' };
const unreal: HardSkill = { id: 'unreal', name: 'Unreal Engine', file: 'Unreal Engine.png' };
const photoshop: HardSkill = { id: 'ps', name: 'Photoshop', file: 'Photoshop.png' };
const illustrator: HardSkill = { id: 'ai', name: 'Illustrator', file: 'Illustrator.png' };
const corel: HardSkill = { id: 'corel', name: 'Corel Draw', file: 'Corel Draw.png' };
const figma: HardSkill = { id: 'figma', name: 'Figma', file: 'Figma.png' };
const gwd: HardSkill = { id: 'gwd', name: 'Google Web Designer', file: 'Google Web Designer.png' };
const vscode: HardSkill = { id: 'vscode', name: 'VS Code', file: 'VS Code.png' };
const github: HardSkill = { id: 'github', name: 'GitHub', file: 'GitHub.png' };
const cursor: HardSkill = { id: 'cursor', name: 'Cursor', file: 'Cursor.svg' };


const chatgpt: HardSkill = { id: 'chatgpt', name: 'ChatGPT', file: 'ChatGPT.png', cover: true };
const claude: HardSkill = { id: 'claude', name: 'Claude', file: 'Claude.png' };
const gemini: HardSkill = { id: 'gemini', name: 'Gemini', file: 'Gemini.svg' };

type Certificate = {
  id: string;
  issuer: string;
  title: string;
  file: string; // file name inside /certificates/cropped
  verifyUrl: string; // Coursera verification page printed on the certificate
};

const certificates: Certificate[] = [
  {
    id: 'google-data',
    issuer: 'Google',
    title: 'Foundations: Data, Data, Everywhere',
    file: 'Google - Foundations Data, Data, Everywhere.jpeg',
    verifyUrl: 'https://coursera.org/verify/B2LTWBTVUW9C',
  },
  {
    id: 'google-pm',
    issuer: 'Google',
    title: 'Foundations of Project Management',
    file: 'Google - Foundations of Project Management.jpeg',
    verifyUrl: 'https://coursera.org/verify/6T9U7GIXPS83',
  },
  {
    id: 'uva-design',
    issuer: 'University of Virginia',
    title: 'Design Thinking: Ideas to Action',
    file: 'University of Virginia - Design Thinking Ideas to Action.jpeg',
    verifyUrl: 'https://coursera.org/verify/CF55QMW6HK1U',
  },
  {
    id: 'vanderbilt-prompt',
    issuer: 'Vanderbilt University',
    title: 'Prompt Engineering',
    file: 'Vanderbilt University - Prompt Engineering.jpeg',
    verifyUrl: 'https://coursera.org/verify/specialization/9IS80BDEKYQ0',
  },
];

// encodeURI (not encodeURIComponent): the file names contain commas, which are valid in a path
const certificateSrc = (cert: Certificate) => `${import.meta.env.BASE_URL}certificates/cropped/${encodeURI(cert.file)}`;

export default function Skills() {
  const {lang,t}=useI18n();
  const ru=lang==='ru';
  const [openCertificate,setOpenCertificate]=useState<number|null>(null);
  const related: Record<string,number>={ae:2,blender:2,pr:0,ps:1,ai:1,figma:3};
  const tools=[
    [afterEffects,blender,premiere,photoshop,illustrator,figma],
    [unreal,gwd,corel],
    [vscode,github,cursor,chatgpt,claude,gemini]
  ];
  const labels=ru?['Основные инструменты','Дополнительно','Разработка и ИИ']:['Core tools','Additional tools','Development & AI'];
  const experience=ru?[
    ['Идея','Выясняю, для кого мы делаем рекламу и чем продукт полезен этим людям. Затем придумываю сюжет и выбираю, что показать в первую очередь.'],
    ['Команда и съёмки','Составляю смету, ставлю задачи команде и участвую в съёмках. Вместе с командой подбираю актёров, костюмы и музыку.'],
    ['Графика и 3D','Анимирую логотипы, показываю продукт в 3D и создаю сцены для мероприятий. Адаптирую ролики для ТВ и соцсетей, чтобы главное было видно даже на экране телефона.'],
    ['«Дверь Нормана»','Если дверь нужно толкнуть, а за ручку хочется потянуть, значит, дизайн сбивает с толку. В рекламе я следую тому же принципу. Если смысл неясен с первого взгляда, я переделываю макет.']
  ]:[
    ['The idea','I find out who the ad is for and how the product helps them. Then I build the story and decide what the viewer should see first.'],
    ['Team and shoot','I plan the budget, assign tasks and work on set. Together with the team, I choose the cast, wardrobe and music.'],
    ['Graphics and 3D','I animate logos, model products and build 3D scenes for events. I adapt videos for TV and social media so the message stays clear even on a phone.'],
    ['The Norman door','If a handle invites you to pull when you need to push, the door is poorly designed. I apply the same test to my work. If the message isn’t clear at a glance, I rework the design.']
  ];
  return (<div>
    <p className="bio">{ru?'Я Кирилл Иванников. Больше шести лет работаю в рекламе и дизайне. Мне важно, чтобы человек сразу понял, что ему предлагают, зачем ему это и какой бренд он видит.':'I’m Kirill Ivannikov. I’ve worked in advertising and design for over six years. I want people to see what’s on offer, why it matters to them and which brand is behind it.'}</p>
    <div className="experience">{experience.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    {tools.map((row,i)=><div className="toolrow" key={i}><b>{labels[i]}</b><div>{row.map(skill=><span key={skill.id}><img loading="lazy" alt="" src={import.meta.env.BASE_URL+'icons/'+skill.file}/>{skill.id in related?<a href="#works" title={t.main.viewWorks} onClick={()=>window.dispatchEvent(new CustomEvent('work-filter',{detail:related[skill.id]}))}>{skill.name} ↗</a>:skill.name}</span>)}</div></div>)}
    <details><summary>{t.skills.education} · {t.skills.certificates}</summary>
      <p>{t.skills.mkkt} - {t.skills.mkktDetail}<br/>{t.skills.puchon} - {t.skills.puchonDetail} ({t.skills.puchonNote})</p>
      <div className="certs">{certificates.map((cert,i)=><button key={cert.id} onClick={()=>setOpenCertificate(i)}><img loading="lazy" src={certificateSrc(cert)} alt=""/><b>{cert.issuer}</b>{cert.title}</button>)}</div>
    </details>
      {createPortal(
        <AnimatePresence>
          {openCertificate !== null && (
            <CertificateLightbox
              index={openCertificate}
              onClose={() => setOpenCertificate(null)}
              onNavigate={(delta) =>
                setOpenCertificate((current) =>
                  current === null ? null : (current + delta + certificates.length) % certificates.length,
                )
              }
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

function CertificateLightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number;
  onClose: () => void;
  onNavigate: (delta: number) => void;
}) {
  const { t } = useI18n();
  const cert = certificates[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onClose, onNavigate });
  handlers.current = { onClose, onNavigate };

  useEffect(() => {
    // Remember the trigger so focus goes back to it when the dialog closes
    const previouslyFocused = document.activeElement as HTMLElement | null;
    // preventScroll: focusing must never scroll the page behind the dialog (that looked like a flicker)
    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handlers.current.onClose();
      } else if (event.key === 'ArrowLeft') {
        handlers.current.onNavigate(-1);
      } else if (event.key === 'ArrowRight') {
        handlers.current.onNavigate(1);
      } else if (event.key === 'Tab' && dialogRef.current) {
        // Keep Tab focus inside the dialog
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  const iconButton =
    'w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center transition-colors hover:bg-white/20 cursor-pointer';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
      {/* Plain dimmed layer: no backdrop-filter, it flickered over the blurred glow behind the page */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/85"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onMouseDown={onClose}
      />

      <motion.div
        className="relative w-full max-w-4xl"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.15 }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.issuer} - ${cert.title}`}
          tabIndex={-1}
          className="outline-none"
        >
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--theme-color)' }}>
                {cert.issuer}
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-white leading-snug">{cert.title}</h2>
            </div>
            <button type="button" onClick={onClose} className={`${iconButton} shrink-0`} aria-label={t.skills.closeCertificate}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Fixed aspect-ratio box (same as the cropped files) so nothing resizes while the image loads or changes */}
          <div className="mx-auto w-full max-w-[min(100%,calc(68dvh*1.291))] aspect-[1198/928] rounded-xl overflow-hidden bg-white shadow-2xl">
            <img
              src={certificateSrc(cert)}
              alt={`Certificate: ${cert.issuer} - ${cert.title}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => onNavigate(-1)} className={iconButton} aria-label={t.skills.prevCertificate}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span className="text-sm text-white/70 tabular-nums" aria-live="polite">
                {index + 1} / {certificates.length}
              </span>
              <button type="button" onClick={() => onNavigate(1)} className={iconButton} aria-label={t.skills.nextCertificate}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="primary inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-transform hover:scale-105 active:scale-95"
            >
              {t.skills.verify}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
