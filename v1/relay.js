var Relay=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=`
:host {
  display: block;
  --a: var(--relay-accent, #2563eb);
  --ai: var(--relay-accent-ink, #fff);
  --bg: var(--relay-bg, #fff);
  --sf: var(--relay-surface, #f5f6f8);
  --tx: var(--relay-text, #16181d);
  --mu: var(--relay-muted, #5f6672);
  --ln: var(--relay-line, #dfe2e7);
  --dg: var(--relay-danger, #c62828);
  --r: var(--relay-radius, 12px);
  font-family: var(--relay-font, inherit);
  color: var(--tx);
}
* { box-sizing: border-box; }
form { display: grid; gap: 14px; }
h2 { margin: 0; font-size: 1.25rem; line-height: 1.3; padding-right: 36px; } /* clear of the pop-up's close button */
.intro { margin: -6px 0 2px; color: var(--mu); font-size: 0.92rem; }
.row { display: grid; gap: 14px; grid-template-columns: 1fr 1fr; }
@media (max-width: 560px) {
  .row { grid-template-columns: 1fr; }
  input, select, textarea { font-size: 16px; } /* 16px+ stops iPhone Safari zooming in on focus */
  .phone { grid-template-columns: minmax(120px, 42%) 1fr; }
  .actions { flex-direction: column; }
  .primary, .secondary { flex: 1 1 100%; width: 100%; }
}
label { display: grid; gap: 6px; font-size: 0.85rem; font-weight: 600; }
.opt { color: var(--mu); font-weight: 400; }
input, select, textarea {
  font: inherit; font-size: 0.95rem; color: var(--tx); background: var(--sf);
  border: 1px solid var(--ln); border-radius: calc(var(--r) * 0.75); padding: 10px 12px; width: 100%;
}
textarea { min-height: 120px; resize: vertical; }
input:focus, select:focus, textarea:focus { outline: 2px solid var(--a); outline-offset: 1px; }
[aria-invalid="true"] { border-color: var(--dg); }
.phone { display: grid; grid-template-columns: minmax(96px, 34%) 1fr; gap: 8px; }
.err { color: var(--dg); font-size: 0.8rem; font-weight: 500; }
.err:empty { display: none; }
.count { justify-self: end; color: var(--mu); font-size: 0.75rem; font-weight: 400; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
button { font: inherit; cursor: pointer; border-radius: calc(var(--r) * 0.75); padding: 11px 16px; font-weight: 700; }
.primary { background: var(--a); color: var(--ai); border: 1px solid var(--a); flex: 1 1 180px; }
.secondary { background: transparent; color: var(--tx); border: 1px solid var(--ln); flex: 1 1 140px; }
.note { margin: 0; color: var(--mu); font-size: 0.8rem; }
.done { display: grid; gap: 10px; text-align: center; padding: 8px 0; }
.done p { margin: 0; color: var(--mu); }
.link { background: none; border: 0; color: var(--a); padding: 4px; font-weight: 600; text-decoration: underline; }
[hidden] { display: none !important; }
.top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-bottom: 14px; }
.top h2 { padding-right: 0; }
.modes { display: inline-flex; gap: 4px; padding: 4px; background: var(--sf); border: 1px solid var(--ln); border-radius: 999px; }
.modes button { min-height: 36px; padding: 0 16px; border: 0; border-radius: 999px; background: none; color: var(--mu); font-size: 0.85rem; font-weight: 600; }
.modes [aria-pressed="true"] { background: var(--a); color: var(--ai); }
.chat { display: grid; gap: 14px; }
.log { display: flex; flex-direction: column; gap: 8px; height: min(320px, 42dvh); padding-bottom: 2px; overflow-y: auto; overscroll-behavior: contain; }
.log, :host(.pop) form.main { margin-right: -14px; padding-right: 14px; scrollbar-width: thin; scrollbar-color: var(--mu) transparent; } /* the bar sits beside the text */
@media (max-width: 560px) { .log { height: auto; max-height: min(320px, 42dvh); } }
.chat:has(.summary) .log { height: auto; max-height: none; }
/* In the pop-up one part scrolls, the messages or the form fields; the title and the answer box stay put. */
:host(.pop) .top, .reply { flex: none; }
:host(.pop) .chat { display: flex; flex-direction: column; min-height: 0; }
:host(.pop) .chat:has(.summary) .log { min-height: 0; max-height: 440px; }
.log:has(.summary) + .reply { min-height: 0; }
:host(.pop) .log { flex: 0 1 auto; }
:host(.pop) form.main { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
/* Too short for that (zoomed in a lot, or a phone on its side): everything scrolls together. */
@media (max-height: 420px) { .log { height: auto !important; max-height: none !important; overflow: visible; } :host(.pop) form.main { overflow: visible; } }
.log > * { flex: none; }
.log > :first-child { margin-top: auto; } /* a short chat sits at the bottom, next to the answers */
.bubble { align-self: flex-start; max-width: 85%; margin: 0; padding: 10px 14px; border-radius: 16px 16px 16px 4px; background: var(--sf); border: 1px solid var(--ln);
  font-size: 0.95rem; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; }
.me { align-self: flex-end; border-radius: 16px 16px 4px 16px; background: var(--a); border-color: var(--a); color: var(--ai); }
.typing { display: flex; gap: 4px; padding-block: 15px; }
.typing i { width: 6px; height: 6px; border-radius: 50%; background: var(--mu); animation: dot 1s infinite; }
.typing i:nth-child(2) { animation-delay: .15s; }
.typing i:nth-child(3) { animation-delay: .3s; }
@keyframes dot { 0%, 60%, 100% { opacity: .3; } 30% { opacity: 1; } }
.reply { gap: 10px; min-height: 106px; align-content: start; }
.type { display: flex; align-items: flex-end; gap: 4px; padding: 5px; background: var(--bg); border: 1px solid var(--ln); border-radius: 26px; }
.type:focus-within { border-color: var(--a); }
.type .answer { flex: 1 1 0; width: auto; min-width: 0; min-height: 40px; max-height: 128px; padding: 8px 4px 8px 14px; border: 0; background: none; line-height: 24px; resize: none; field-sizing: content; }
.type .answer:focus { outline: 0; } /* the box around it shows the focus */
.type .pick { flex: 0 0 108px; padding-right: 0; }
.type .pick:focus-visible { outline: 2px solid var(--a); border-radius: 20px; }
.send { flex: none; display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 50%; background: var(--a); color: var(--ai); }
.send svg { width: 20px; height: 20px; }
.send:focus-visible, .skip:focus-visible { outline: 2px solid var(--a); outline-offset: 2px; }
.ticks { float: right; margin: 7px -4px -4px 10px; line-height: 0; opacity: .6; } /* after the text, like a chat app */
.ticks svg { width: 19px; height: 12px; }
.ticks .second { opacity: 0; }
.read { color: #2a9fd8; opacity: 1; }
.read .second { opacity: 1; }
.choices { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.skip { min-height: 44px; padding: 8px 14px; border: 0; background: none; color: var(--mu); font-size: 0.9rem; font-weight: 500; }
.skip:hover { color: var(--tx); text-decoration: underline; text-underline-offset: 4px; }
.choice { min-height: 44px; padding: 8px 16px; border: 1px solid var(--ln); border-radius: 999px; background: transparent; color: var(--tx); font-size: 0.9rem; font-weight: 500; }
.choice:hover, .choice:focus-visible { border-color: var(--a); }
.summary { margin: 0; border-top: 1px solid var(--ln); }
.summary div { display: grid; grid-template-columns: 76px minmax(0, 1fr) auto; gap: 10px; align-items: center; min-height: 40px; border-bottom: 1px solid var(--ln); font-size: 0.9rem; }
.summary dt { color: var(--mu); }
.summary dd { margin: 0; padding-block: 6px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 90px; overflow: auto; }
.sr { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
`,n=`
* { box-sizing: border-box; }
:host { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 2147483000; }
.fab {
  display: inline-flex; align-items: center; gap: 8px; border: 0; cursor: pointer;
  background: var(--relay-accent, #2563eb); color: var(--relay-accent-ink, #fff);
  font: inherit; font-family: var(--relay-font, inherit); font-weight: 700; font-size: 0.95rem;
  padding: 12px 18px; border-radius: 999px; box-shadow: 0 8px 24px rgba(0,0,0,.18);
  transition: transform .2s ease, box-shadow .2s ease;
}
.fab:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(0,0,0,.22); }
.fab:focus-visible { outline: 3px solid var(--relay-accent, #2563eb); outline-offset: 3px; }
.fab svg { width: 20px; height: 20px; }
dialog {
  border: 1px solid var(--relay-line, #dfe2e7); border-radius: var(--relay-radius, 14px);
  background: var(--relay-bg, #fff); color: var(--relay-text, #16181d);
  width: min(560px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); padding: 22px; overflow: hidden;
  overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--relay-muted, #5f6672) transparent;
  box-shadow: 0 24px 64px rgba(0,0,0,.25);
}
dialog[open], relay-form { display: flex; flex-direction: column; min-height: 0; }
@media (max-height: 420px) { dialog { overflow: auto; } dialog[open], relay-form { display: block; } }
dialog::backdrop { background: var(--relay-backdrop, rgba(10,12,16,.45)); overflow: hidden; overscroll-behavior: contain; }
/* The close button sits in a zero-height bar pinned to the top of the sheet: it stays visible while the
   form scrolls but takes no space, so the form keeps its full width (a float here squeezed the form). */
.close-bar { position: sticky; top: 0; height: 0; z-index: 2; }
.close { position: absolute; top: -12px; right: -12px; width: 40px; height: 40px; display: grid; place-items: center;
  border: 0; background: var(--relay-bg, #fff); cursor: pointer; color: var(--relay-muted, #5f6672);
  font-size: 22px; line-height: 1; padding: 0; border-radius: 8px; }
@media (max-width: 560px) {
  dialog { margin: auto 0 0; width: 100vw; max-width: 100vw; border-radius: var(--relay-radius, 14px) var(--relay-radius, 14px) 0 0;
    border-left: 0; border-right: 0; border-bottom: 0;
    max-height: 90dvh; padding: 20px 16px calc(24px + env(safe-area-inset-bottom)); }
  .fab .text { display: none; }
  .fab { width: 48px; height: 48px; padding: 0; justify-content: center; border-radius: 999px; }
}
@media (prefers-reduced-motion: reduce) { .fab { transition: none; } }
`;function r(e){"@babel/helpers - typeof";return r=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},r(e)}function i(e,t){if(r(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var i=n.call(e,t||`default`);if(r(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function a(e){var t=i(e,`string`);return r(t)==`symbol`?t:t+``}function o(e,t,n){return(t=a(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var s=`form, heading, intro, label, label-text, optional, input, select, textarea, error, form-error, counter, actions, button, primary, secondary, note, done, link, modes, mode, mode-on, chat, log, bubble, me, typing, ticks, reply, type, answer, pick, send, choices, choice, skip, summary`,c=[`source`,`kind`,`fields`,`whatsapp`,`email`,`topic`,`greeting`,`subject`,`heading`,`intro`,`chat`],l=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12z"/></svg>`,u=class extends HTMLElement{constructor(...e){super(...e),o(this,`root`,this.attachShadow({mode:`open`}))}connectedCallback(){let e=this.getAttribute(`label`)||`Let's talk`;this.root.innerHTML=`<style>${n}</style>
      <button class="fab" part="fab" type="button" aria-haspopup="dialog" aria-label="${e}">${l}<span class="text" part="fab-text">${e}</span></button>
      <dialog part="dialog" aria-label="${this.getAttribute(`heading`)||e}">
        <div class="close-bar"><button class="close" part="close" type="button" aria-label="Close">×</button></div>
      </dialog>`,this.root.querySelector(`.fab`).addEventListener(`click`,()=>this.open());let t=this.root.querySelector(`dialog`);this.root.querySelector(`.close`).addEventListener(`click`,()=>t.close()),t.addEventListener(`click`,e=>e.target===t&&t.close())}open(e={}){let t=this.root.querySelector(`dialog`);if(!t)return;t.querySelector(`relay-form`)?.remove();let n=document.createElement(`relay-form`);n.setAttribute(`exportparts`,s);for(let t of c){let r=e[t]??this.getAttribute(t);r&&n.setAttribute(t,r)}n.className=`pop`,t.append(n),t.showModal(),n.focusFirst(),this.dispatchEvent(new CustomEvent(`relay:open`,{bubbles:!0,composed:!0,detail:{source:n.getAttribute(`source`),kind:n.getAttribute(`kind`)}}))}},d=[{code:`91`,label:`India`,digits:[10,10],pattern:/^[6-9]/},{code:`1`,label:`US / Canada`,digits:[10,10],pattern:/^[2-9]/},{code:`44`,label:`UK`,digits:[10,10]},{code:`971`,label:`UAE`,digits:[8,9]},{code:`966`,label:`Saudi Arabia`,digits:[9,9]},{code:`974`,label:`Qatar`,digits:[8,8]},{code:`61`,label:`Australia`,digits:[9,9]},{code:`65`,label:`Singapore`,digits:[8,8]},{code:`49`,label:`Germany`,digits:[7,12]},{code:`977`,label:`Nepal`,digits:[8,10]}],f=[`Under ₹25k`,`₹25k–50k`,`₹50k–1L`,`₹1L–3L`,`₹3L+`,`Not sure yet`],p=[`As soon as possible`,`Within a month`,`1–3 months`,`Just exploring`],m={name:80,company:100,topic:120,message:1500,email:254},h=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/,g=/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u,_=e=>(e??``).trim();function v(e,t){let n=e.replace(/[\s().-]/g,``).replace(/^\+?0*/,``);if(!n)return{};if(!/^\d+$/.test(n))return{error:`Use digits only.`};let r=d.find(e=>e.code===t);if(!r)return{error:`Pick a country code.`};let i=n.length>r.digits[1]&&n.startsWith(r.code)?n.slice(r.code.length):n,[a,o]=r.digits;return i.length<a||i.length>o?{error:a===o?`Enter a ${a}-digit number.`:`Enter ${a}–${o} digits.`}:r.pattern&&!r.pattern.test(i)?{error:`This doesn’t look like a valid number.`}:r.code.length+i.length>15?{error:`This number is too long.`}:{e164:`+${r.code}${i}`}}function y(e){let t={},n={},r=_(e.name);r&&(r.length<2||r.length>m.name||!g.test(r)?t.name=`Use letters only (2–80).`:n.name=r.replace(/\s+/g,` `));let i=_(e.email);if(i){if(i.length>m.email||!h.test(i))t.email=`Enter an email like name@example.com.`;else{let e=i.lastIndexOf(`@`);n.email=i.slice(0,e)+i.slice(e).toLowerCase()}}if(_(e.phone)){let r=v(_(e.phone),e.country||`91`);r.error?t.phone=r.error:n.phoneE164=r.e164}for(let r of[`company`,`topic`]){let i=_(e[r]);i.length>m[r]?t[r]=`Keep it under ${m[r]} characters.`:i&&(n[r]=i)}for(let t of[`budget`,`timeline`])_(e[t])&&(n[t]=_(e[t]));let a=_(e.message);return a.length>m.message?t.message=`Keep it under ${m.message} characters.`:a&&(n.message=a),!n.message&&!n.email&&!n.phoneE164&&!Object.keys(t).length&&(t.form=`Write a message, or leave an email or phone number so I can reply.`),{errors:t,clean:n}}var b=`a job or role`,x=e=>e.topic===b,S=(e,t)=>!!e[t]?.trim(),C=e=>e.map(e=>[e,e]),w={topic:{label:`About`,ask:(e,t)=>`Hi! I'm ${t}'s assistant. What's this about?`,options:[[`A website`,`a website`],[`An app or software`,`an app or software`],[`AI or automation`,`AI or automation`],[`A job or role`,b]],skip:`Something else`},message:{label:`Message`,ask:e=>x(e)?`Nice. Tell me about the role and the company.`:`Nice. Tell me a bit more. What should it do, or what’s the problem today?`,input:{maxlength:m.message,placeholder:`A few lines are enough`},skip:`Skip`},name:{label:`Name`,ask:()=>`By the way, what’s your name?`,input:{maxlength:m.name,autocomplete:`name`,placeholder:`Your name`},skip:`Skip`},company:{label:`Company`,ask:e=>`${S(e,`name`)?`Good to meet you, ${e.name.trim().split(/\s+/)[0]}! `:``}Is this for a company or just you?`,input:{maxlength:m.company,autocomplete:`organization`,placeholder:`Company name`},skip:`Just me`,notForJobs:!0},timeline:{label:`Timeline`,ask:()=>`When do you need it?`,options:C(p),skip:`Skip`,notForJobs:!0},budget:{label:`Budget`,ask:()=>`Do you have a budget in mind? A rough idea is fine.`,options:C(f),skip:`Skip`,notForJobs:!0},phone:{label:`Phone`,ask:(e,t)=>`Want to share your number with ${t}, for a call or WhatsApp?`,input:{type:`tel`,maxlength:20,autocomplete:`tel-national`,inputmode:`tel`,placeholder:`98765 43210`},skip:`No thanks`},email:{label:`Email`,ask:()=>`And an email, in case that’s easier?`,input:{type:`email`,maxlength:m.email,autocomplete:`email`,inputmode:`email`,placeholder:`name@example.com`},skip:`No thanks`}},T=[`Skip`,`No thanks`],E=Object.keys(w),D=(e,t,n)=>E.find(r=>n.includes(r)&&!t.has(r)&&!S(e,r)&&!(w[r].notForJobs&&x(e))),O=(e,t,n)=>y({message:`x`,country:n,[e]:t}).errors[e],k=(e,t)=>`<svg viewBox="${e}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,A=k(`0 0 19 12`,`<path d="M1.500 6.500l3.500 3.500 7-8"/><path class="second" d="M9 9l1 1 7-8"/>`),j=k(`0 0 20 20`,`<path d="M10 16V4M5 9l5-5 5 5"/>`),M=(e,t=``,n=``,r={})=>{let i=document.createElement(e);t&&i.setAttribute(`part`,t),t&&(i.className=t);for(let[e,t]of Object.entries(r))i.setAttribute(e,String(t));return i.textContent=n,i},N=class{constructor(e,t){o(this,`host`,void 0),o(this,`log`,M(`div`,`log`,``,{role:`log`,"aria-label":`Chat`})),o(this,`reply`,M(`form`,`reply`,``,{novalidate:``})),o(this,`current`,void 0),o(this,`timer`,0),o(this,`active`,!1),this.host=t,e.append(this.log,this.reply),this.reply.addEventListener(`submit`,e=>{e.preventDefault(),this.answerTyped()});let{topic:n}=t.values();n&&!t.asked.size&&this.bubble(`Hi! I'm ${t.owner}'s assistant. So this is about “${n}”.`),this.next()}resume(){this.log.querySelector(`.summary`)?this.list():this.current&&S(this.host.values(),this.current)&&this.next()}focus(){this.active=!0,this.reply.querySelector(`input, textarea, button`)?.focus()}stop(){clearTimeout(this.timer)}bubble(e,t=!1){let n=M(`p`,t?`bubble me`:`bubble`,e);if(t){let e=M(`span`,`ticks`);e.innerHTML=A,n.append(e)}this.log.append(n),this.log.scrollTop=this.log.scrollHeight}read(){for(let e of this.log.querySelectorAll(`.ticks:not(.read)`))e.classList.add(`read`)}say(e,t){this.stop(),this.log.querySelector(`.typing`)?.remove(),this.log.querySelector(`.summary`)?.remove(),this.reply.replaceChildren();let n=()=>{this.log.querySelector(`.typing`)?.remove(),this.read(),this.bubble(e),t();let n=this.log.querySelector(`.summary`);this.log.scrollTop=n?n.getBoundingClientRect().top-this.log.getBoundingClientRect().top+this.log.scrollTop-64:this.log.scrollHeight,this.active&&this.focus()};if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return n();let r=M(`p`,`bubble typing`,``,{"aria-hidden":`true`});r.append(M(`i`),M(`i`),M(`i`));let i=()=>{this.read(),this.log.append(r),this.log.scrollTop=this.log.scrollHeight,this.timer=window.setTimeout(n,550)};this.log.querySelector(`.ticks:not(.read)`)?this.timer=window.setTimeout(i,350):i()}next(){let e=D(this.host.values(),this.host.asked,this.host.fields);e?this.ask(e):this.summary()}ask(e,t=w[e].ask(this.host.values(),this.host.owner)){this.current=e,this.say(t,()=>this.controls(e))}controls(e){let t=w[e];if(t.input){let n=M(`div`,`type`),{country:r,...i}=this.host.values();if(e===`phone`){let e=M(`select`,`answer pick`,``,{name:`country`,"aria-label":`Country code`});for(let t of d)e.append(new Option(`+${t.code} ${t.label}`,t.code,!1,t.code===r));n.append(e)}let a=M(e===`message`?`textarea`:`input`,`answer`,``,{...t.input,name:`answer`,"aria-label":t.label,enterkeyhint:`send`});a.value=i[e]??``,e===`message`&&(a.setAttribute(`rows`,`1`),a.addEventListener(`keydown`,e=>{let t=e;t.key!==`Enter`||t.shiftKey||t.isComposing||(t.preventDefault(),this.answerTyped())}));let o=M(`button`,`send`,``,{type:`submit`,"aria-label":`Send`});o.innerHTML=j,n.append(a,o),this.reply.append(n)}let n=M(`div`,`choices`);for(let[r,i]of t.options??[])n.append(this.choice(r,()=>this.answer(e,i,r)));t.skip&&n.append(this.choice(t.skip,()=>this.answer(e,``,t.skip),T.includes(t.skip))),this.reply.append(n)}choice(e,t,n=!1){let r=M(`button`,n?`skip`:`choice`,e,{type:`button`});return r.addEventListener(`click`,()=>{this.active=!0,t()}),r}answerTyped(){let e=this.current,t=this.reply.querySelector(`[name=answer]`);if(!e||!t)return;let n=t.value.trim();if(!n)return t.focus();this.active=!0;let r=this.reply.querySelector(`[name=country]`)?.value,i=O(e,n,r);if(i)return this.bubble(n,!0),this.say(`Hmm, can you check that? ${i}`,()=>{this.controls(e),this.reply.querySelector(`[name=answer]`).value=n;let t=this.reply.querySelector(`[name=country]`);t&&r&&(t.value=r)});r&&this.host.set(`country`,r),this.answer(e,n,e===`phone`?`+${r} ${n}`:n)}answer(e,t,n){this.host.set(e,t),this.host.asked.add(e),this.bubble(n,!0),this.next()}summary(){this.current=void 0,this.say(`Here's what I'll send to ${this.host.owner}. Anything to change?`,()=>this.list())}list(){let e=this.host.values(),t=M(`dl`,`summary`);for(let n of E.filter(t=>this.host.fields.includes(t)&&(S(e,t)||!(w[t].notForJobs&&x(e))))){let{label:r}=w[n],i=M(`div`),a=M(`button`,`link`,S(e,n)?`Edit`:`Add`,{type:`button`,"aria-label":`${S(e,n)?`Edit`:`Add`} ${r.toLowerCase()}`});a.addEventListener(`click`,()=>{this.active=!0,this.ask(n,n===`topic`?`Sure. What’s this about?`:`Sure. What should I put for ${r.toLowerCase()}?`)}),i.append(M(`dt`,``,r),M(`dd`,``,n===`phone`&&S(e,n)?`+${e.country} ${e.phone}`:e[n]||`–`),a),t.append(i)}let n=M(`div`,`actions`);this.host.channels.forEach(([e,t],r)=>{let i=M(`button`,`button ${r?`secondary`:`primary`}`,t,{type:`button`});i.addEventListener(`click`,()=>this.trySend(e)),n.append(i)}),this.log.querySelector(`.summary`)?.remove(),this.log.append(t),this.reply.replaceChildren(n)}trySend(e){this.active=!0;let{errors:t}=y(this.host.values()),n=E.find(e=>t[e]);n?this.ask(n,`Hmm, can you check the ${w[n].label.toLowerCase()}? ${t[n]}`):t.form?this.ask(`message`,`I need at least a few words, a number or an email, so there’s a way to reply. What should I pass on?`):this.host.send(e)}};function P(e,t,n){let r=e=>n===`whatsapp`?`*${e}*`:e,i=[],a=[t.greeting||`Hello,`,e.topic?`I'd like to talk about ${r(e.topic)}.`:``];i.push(a.filter(Boolean).join(` `));let o=[[`Name`,e.name],[`Company`,e.company],[`Email`,e.email],[`Phone`,e.phoneE164],[`Budget`,e.budget],[`Timeline`,e.timeline]].filter(([,e])=>e);return o.length&&i.push(``,...o.map(([e,t])=>`${r(`${e}:`)} ${t}`)),e.message&&i.push(``,e.message),i.push(``,`— sent via ${t.source} · ${t.kind} · ${t.page}`),i.join(`
`)}function F(e,t){return`https://wa.me/${e.replace(/\D/g,``)}?text=${encodeURIComponent(t)}`}function I(e,t,n){return`mailto:${e}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`}var L=`name,email,phone,message`,R=`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,z,B=()=>z??(z=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=R,n.async=!0,n.onload=()=>e(),n.onerror=()=>t(Error(`turnstile`)),document.head.append(n)})),V=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),H=e=>`<span part="label-text">${e} <span class="opt" part="optional">(optional)</span></span>`;function U(e,t){switch(e){case`name`:return`<label part="label">${H(`Name`)}<input part="input" name="name" autocomplete="name" maxlength="${m.name}"><span class="err" part="error" id="e-name"></span></label>`;case`email`:return`<label part="label">${H(`Email`)}<input part="input" name="email" type="email" autocomplete="email" inputmode="email" maxlength="${m.email}" placeholder="name@example.com"><span class="err" part="error" id="e-email"></span></label>`;case`phone`:return`<label part="label">${H(`Phone / WhatsApp`)}<span class="phone">
        <select part="input select" name="country" aria-label="Country code">${d.map(e=>`<option value="${e.code}">+${e.code} ${e.label}</option>`).join(``)}</select>
        <input part="input" name="phone" type="tel" autocomplete="tel-national" inputmode="tel" maxlength="20" placeholder="98765 43210">
      </span><span class="err" part="error" id="e-phone"></span></label>`;case`company`:return`<label part="label">${H(`Company`)}<input part="input" name="company" autocomplete="organization" maxlength="${m.company}"><span class="err" part="error" id="e-company"></span></label>`;case`topic`:return`<label part="label">${H(`What’s it about?`)}<input part="input" name="topic" maxlength="${m.topic}" value="${V(t)}" placeholder="e.g. a booking website"><span class="err" part="error" id="e-topic"></span></label>`;case`budget`:return`<label part="label">${H(`Budget`)}<select part="input select" name="budget"><option value="">Choose…</option>${f.map(e=>`<option>${e}</option>`).join(``)}</select></label>`;case`timeline`:return`<label part="label">${H(`Timeline`)}<select part="input select" name="timeline"><option value="">Choose…</option>${p.map(e=>`<option>${e}</option>`).join(``)}</select></label>`;case`message`:return`<label part="label">${H(`Message`)}<textarea part="input textarea" name="message" maxlength="${m.message}" placeholder="A few lines about what you need"></textarea><span class="count" part="counter" aria-live="polite"></span><span class="err" part="error" id="e-message"></span></label>`;default:return``}}var W=new Set([`name+email`,`budget+timeline`,`company+topic`]),G=class extends HTMLElement{constructor(...e){super(...e),o(this,`root`,this.attachShadow({mode:`open`})),o(this,`token`,``),o(this,`chat`,void 0),o(this,`asked`,new Set)}connectedCallback(){this.render()}disconnectedCallback(){this.chat?.stop()}attributeChangedCallback(){this.isConnected&&this.render()}get fieldList(){return(this.getAttribute(`fields`)||L).split(`,`).map(e=>e.trim()).filter(Boolean)}render(e){let n=this.fieldList,r=this.getAttribute(`topic`)||``,i=[];for(let e=0;e<n.length;e++){let t=`${n[e]}+${n[e+1]}`;W.has(t)?(i.push(`<div class="row">${U(n[e],r)}${U(n[e+1],r)}</div>`),e++):i.push(U(n[e],r))}let a=this.getAttribute(`whatsapp`),o=this.getAttribute(`email`),s=this.getAttribute(`api`),c=this.getAttribute(`heading`),l=this.getAttribute(`intro`),u=this.getAttribute(`chat`),d=c?`<h2 part="heading">${V(c)}</h2>`:``;this.root.innerHTML=`<style>${t}</style>
      ${u?`<div class="top">${d}<div class="modes" part="modes" role="group" aria-label="How to write"><button type="button" data-mode="chat">Chat</button><button type="button" data-mode="form">Form</button></div></div><div class="chat" part="chat"></div>`:``}
      <form class="main" novalidate part="form">
        ${u?``:d}
        ${l?`<p class="intro" part="intro">${V(l)}</p>`:``}
        ${i.join(``)}
        <input class="sr" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        ${s?`<div id="turnstile"></div>`:``}
        <p class="err" part="error form-error" id="e-form" role="alert"></p>
        <div class="actions" part="actions">
          ${a?`<button type="submit" class="primary" part="button primary" value="whatsapp">Send on WhatsApp</button>`:``}
          ${o?`<button type="submit" class="${a?`secondary`:`primary`}" part="button ${a?`secondary`:`primary`}" value="email">Send by email</button>`:``}
          ${s&&!a&&!o?`<button type="submit" class="primary" part="button primary" value="store">Send</button>`:``}
        </div>
        ${a||o?`<p class="note" part="note">Opens ${a&&o?`WhatsApp or your email app`:a?`WhatsApp`:`your email app`} with your message ready — just press Send.</p>`:``}
      </form>`;let f=this.form;if(e)for(let[t,n]of Object.entries(e))this.fill(t,n);else this.asked.clear();f.addEventListener(`submit`,e=>this.send(e)),f.addEventListener(`input`,e=>this.clearError(e.target)),this.updateCount(),this.mountTurnstile(),u&&this.mountChat(u)}get form(){return this.root.querySelector(`form.main`)}fill(e,t=``){let n=this.form.elements.namedItem(e);n&&(n.value=t)}mountChat(e){let t=this.root.querySelector(`.chat`),n=this.root.querySelectorAll(`[data-mode]`),r=e=>{t.hidden=e!==`chat`,this.form.hidden=e===`chat`;for(let t of n)t.setAttribute(`aria-pressed`,String(t.dataset.mode===e)),t.setAttribute(`part`,t.dataset.mode===e?`mode mode-on`:`mode`)},i=[...this.form.querySelectorAll(`.actions button`)];this.chat?.stop(),this.chat=new N(t,{owner:e,fields:this.fieldList,asked:this.asked,values:()=>this.values(),set:(e,t)=>this.fill(e,t),channels:i.map(e=>[e.value,e.textContent??``]),send:e=>this.form.requestSubmit(i.find(t=>t.value===e))});for(let e of n)e.addEventListener(`click`,()=>{r(e.dataset.mode),e.dataset.mode===`chat`?this.chat?.resume():this.updateCount()});r(`chat`)}mountTurnstile(){let e=this.root.getElementById(`turnstile`),t=this.getAttribute(`turnstile-sitekey`);this.token=``,e&&t&&B().then(()=>window.turnstile?.render(e,{sitekey:t,callback:e=>this.token=e,"expired-callback":()=>this.token=``})).catch(()=>{})}store(e,t){let n=this.getAttribute(`api`);n&&fetch(`${n.replace(/\/$/,``)}/api/messages`,{method:`POST`,keepalive:!0,headers:{"Content-Type":`application/json`},body:JSON.stringify({...t,values:e,turnstileToken:this.token,website:new FormData(this.form).get(`website`)})}).catch(()=>{})}focusFirst(){if(this.chat)return this.chat.focus();this.root.querySelector(`input:not(.sr), select, textarea`)?.focus()}values(){let e=new FormData(this.form),t=t=>e.get(t)??void 0;return{name:t(`name`),email:t(`email`),phone:t(`phone`),country:t(`country`),company:t(`company`),topic:t(`topic`),budget:t(`budget`),timeline:t(`timeline`),message:t(`message`)}}showErrors(e){for(let e of this.root.querySelectorAll(`.err`))e.textContent=``;for(let e of this.root.querySelectorAll(`[aria-invalid]`))e.removeAttribute(`aria-invalid`);for(let[t,n]of Object.entries(e)){let e=this.root.getElementById(`e-${t}`);e&&(e.textContent=n??``);let r=this.root.querySelector(`[name="${t}"]`);r&&(r.setAttribute(`aria-invalid`,`true`),r.setAttribute(`aria-describedby`,`e-${t}`))}this.root.querySelector(`[aria-invalid="true"]`)?.focus()}clearError(e){let t=e.getAttribute(`name`);if(t===`message`&&this.updateCount(),!t)return;e.removeAttribute(`aria-invalid`);let n=this.root.getElementById(`e-${t}`);n&&(n.textContent=``);let r=this.root.getElementById(`e-form`);r&&(r.textContent=``)}updateCount(){let e=this.root.querySelector(`textarea[name="message"]`),t=this.root.querySelector(`.count`);e&&t&&(t.textContent=e.value.length>m.message*.7?`${e.value.length}/${m.message}`:``)}send(e){e.preventDefault();let t=this.form;if(new FormData(t).get(`website`)?.trim())return;let{errors:n,clean:r}=y(this.values());if(Object.keys(n).length)return this.showErrors(n);let i=e.submitter?.value,a=i===`email`?`email`:i===`store`?`store`:`whatsapp`,o=this.getAttribute(`source`)||location.hostname,s=this.getAttribute(`kind`)||`contact`,c={source:o,kind:s,page:location.pathname+location.search,greeting:this.getAttribute(`greeting`)||void 0},l=this.values();this.store(l,{source:o,kind:s,page:c.page});let u=P(r,c,a===`email`?`email`:`whatsapp`);if(a!==`store`){if(a===`whatsapp`)window.open(F(this.getAttribute(`whatsapp`)||``,u),`_blank`,`noopener`);else{let e=(this.getAttribute(`subject`)||`Message`)+(r.topic?`: ${r.topic}`:``);location.href=I(this.getAttribute(`email`)||``,e,u)}}this.dispatchEvent(new CustomEvent(`relay:send`,{bubbles:!0,composed:!0,detail:{channel:a,source:o,kind:s}})),this.showDone(a,u,l)}showDone(e,n,r){if(e===`store`){this.root.innerHTML=`<style>${t}</style><div class="done" part="done" role="status"><h2 part="heading">Thank you ✓</h2><p>Your message was sent.</p></div>`;return}let i=e===`whatsapp`?`WhatsApp`:`your email app`;this.root.innerHTML=`<style>${t}</style>
      <div class="done" part="done" role="status">
        <h2 part="heading">Almost there ✓</h2>
        <p>${i} should have opened with your message. Press <strong>Send</strong> there and I'll reply soon.</p>
        <p>Didn't open? <button class="link" part="link" data-copy>Copy the message</button> <button class="link" part="link" data-back>Edit and try again</button></p>
      </div>`,this.root.querySelector(`[data-copy]`)?.addEventListener(`click`,async e=>{try{await navigator.clipboard.writeText(n),e.target.textContent=`Copied ✓`}catch{e.target.textContent=`Copy failed`}}),this.root.querySelector(`[data-back]`)?.addEventListener(`click`,()=>this.render(r))}};o(G,`observedAttributes`,[`fields`,`whatsapp`,`email`,`topic`,`heading`,`intro`,`chat`,`api`,`turnstile-sitekey`]),customElements.get(`relay-form`)||customElements.define(`relay-form`,G),customElements.get(`relay-button`)||customElements.define(`relay-button`,u);function K(e={}){let t=document.querySelector(`relay-button`);return t?(t.open(e),!0):!1}return e.RelayButton=u,e.RelayForm=G,e.open=K,e.version=`1.2.0`,e})({});