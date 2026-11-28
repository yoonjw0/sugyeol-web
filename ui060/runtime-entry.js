// Optional enhancements; base UI remains usable if loading fails.
import {animate} from 'motion';
import EmblaCarousel from 'embla-carousel';
import {computePosition,offset,flip,shift,autoUpdate} from '@floating-ui/dom';
import React from 'react';import {createRoot} from 'react-dom/client';import {Toaster,toast} from 'sonner';
import {setRuntime} from './studio.js';
let carousel=null,tooltipCleanup=null;const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function tooltip(anchor,text){let cleanup=null;const hide=()=>{cleanup?.();cleanup=null};const show=()=>{hide();let tip=document.createElement('div');tip.className='runtime-tooltip';tip.setAttribute('role','tooltip');tip.textContent=text;document.body.append(tip);const stop=autoUpdate(anchor,tip,()=>computePosition(anchor,tip,{placement:'top',middleware:[offset(8),flip(),shift({padding:8})]}).then(({x,y})=>Object.assign(tip.style,{left:x+'px',top:y+'px'})));cleanup=()=>{stop();tip.remove()}};anchor.addEventListener('mouseenter',show);anchor.addEventListener('focus',show);anchor.addEventListener('mouseleave',hide);anchor.addEventListener('blur',hide);return ()=>{hide();anchor.removeEventListener('mouseenter',show);anchor.removeEventListener('focus',show);anchor.removeEventListener('mouseleave',hide);anchor.removeEventListener('blur',hide)}}
function mountCarousel(viewport,idx,onSettle){carousel?.destroy();carousel=EmblaCarousel(viewport,{startIndex:idx,loop:false,duration:reduce()?0:22});carousel.on('settle',()=>{const next=carousel.selectedScrollSnap();if(next!==idx)onSettle(next)});return carousel}
const host=document.createElement('div');host.id='sonner-root';document.body.append(host);createRoot(host).render(React.createElement(Toaster,{position:'bottom-center',theme:'light',duration:3500,closeButton:true,toastOptions:{className:'sugyeol-sonner'}}));
setRuntime({enter(el){if(!reduce())animate(el,{y:[6,0]},{duration:.22,ease:'easeOut'})},tooltip(anchor,text){tooltipCleanup?.();tooltipCleanup=tooltip(anchor,text)},mountCarousel,cleanup(){carousel?.destroy();carousel=null;tooltipCleanup?.();tooltipCleanup=null},toast(text){toast(text)}});
