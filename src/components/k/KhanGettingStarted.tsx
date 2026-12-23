'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {useId,useMemo,useRef,useState} from 'react';
import {Headline} from './Headline';
import {Sheet,btn,cx} from './ui';
import {CONCEPTS,CONCEPT_BY_ID} from '@/lib/program/concepts';
import {recommendedKhanLesson} from '@/lib/program/khan-integration';
import {lessonHref} from '@/lib/program/topic-lessons';
import type {ExamId} from '@/lib/program/admissions';

const VideoPanel=dynamic(()=>import('./TopicVideo').then(m=>m.VideoPanel));
const categories=[...new Set(CONCEPTS.map(c=>c.subtest))];
const subject={math:'Math',science:'Science',language:'Language',reading:'Reading'};

/** Start from the learner's preference. Merely showing or choosing a video writes no evidence. */
export function KhanGettingStarted({concept,exam,reason}:{concept?:string;exam?:ExamId;reason?:string}){
 const [choice,setChoice]=useState<string>(),id=useId(),selected=choice??concept??'';
 const topic=CONCEPT_BY_ID[selected],lesson=topic?recommendedKhanLesson(selected,exam):undefined,video=lesson?.videos[0];
 const picker=useRef<HTMLSelectElement>(null);
 // Offer real lessons, one per available subject first. No progress is written here.
 const starters=useMemo(()=>{
  const matches=CONCEPTS.filter(c=>recommendedKhanLesson(c.id,exam)?.videos.length);
  const subjects=new Set<string>();
  const featured=matches.filter(c=>{
   if(subjects.has(c.subtest))return false;
   subjects.add(c.subtest);
   return true;
  });
  return Array.from(new Set([...featured,...matches])).slice(0,3);
 },[exam]);
 return <Sheet aria-labelledby={id+'-heading'} data-khan-getting-started className="p-5 sm:p-6">
  <div className="grid min-w-0 gap-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-8">
   <div className="min-w-0">
    <p className="text-xs font-bold text-ink-soft">Learn with Khan Academy</p>
    <h2 id={id+'-heading'} className="mt-2 text-2xl font-extrabold leading-tight tracking-tight"><Headline>Let’s get you started</Headline></h2>
    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{choice===undefined&&reason?reason:'Pick a topic to preview a video and open the full lesson.'}</p>
    <label htmlFor={id+'-topic'} className="mt-5 block text-sm font-semibold">{concept?'Your starting topic':'What would you like to learn?'}</label>
    <select ref={picker} id={id+'-topic'} value={selected} onChange={e=>setChoice(e.target.value)} className="mt-2 min-h-12 w-full min-w-0 rounded-xl border-2 border-navy/15 bg-white px-3 text-base text-navy focus:border-navy focus:outline-none">
     <option value="">Choose a topic</option>
     {categories.map(category=><optgroup key={category} label={subject[category]}>{CONCEPTS.filter(c=>c.subtest===category).map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</optgroup>)}
    </select>
    {video&&lesson?<div className="mt-5" data-khan-recommendation={lesson.id}>
     <Link href={lessonHref(lesson.id)} className={btn.primary}><Headline>Open the full lesson</Headline></Link>
    </div>:topic?<div className="mt-5 rounded-xl bg-mint p-4" role="status">
     <p className="text-sm leading-relaxed">No matching Khan Academy video has been verified for this topic. Start with Khanpanion’s written explanation.</p>
     <Link href={'/learn/'+topic.id} className={cx(btn.ghost,'mt-3')}><Headline>Read this topic</Headline></Link>
    </div>:null}
   </div>
   {video?<div className="min-w-0 self-start rounded-xl bg-sky p-3 sm:p-4"><VideoPanel key={video.id} video={video} id={id+'-video'}/></div>:<div className="lesson-starters"><img src="/khan-academy.svg" alt="Khan Academy" width="220" height="48" className="h-auto w-36"/>
    {starters.map(item=><button key={item.id} type="button" onClick={()=>{setChoice(item.id);picker.current?.focus({preventScroll:true});}}>
     <span><small>{subject[item.subtest]}</small>{item.title}</span>
     <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14bf96"/><path d="M10 7.5v9l7-4.5Z" fill="#0a2a66"/></svg>
    </button>)}
   </div>}
  </div>
 </Sheet>;
}
