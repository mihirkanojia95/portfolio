"use client";
import { useState } from "react";
export default function MultiStepForm({showProgress=true,allowBack=true}){
  const [step,setStep]=useState(0);
  const [name,setName]=useState("");
  const [topic,setTopic]=useState("React");
  const titles=["Your name","Choose a workshop","Review details","Demo complete"];
  function reset(){setName("");setTopic("React");setStep(0)}
  const field="mt-2 w-full rounded-lg border border-line bg-surface p-3";
  return <form className="mx-auto max-w-md wrap-anywhere" onSubmit={e=>{e.preventDefault();if(step===3)reset();else setStep(step+1)}}>
    {showProgress&&step<3&&<div className="mb-4 flex gap-2" aria-label={`Step ${step+1} of 3`} role="img">
      {[0,1,2].map(i=><span key={i} className={"h-1.5 flex-1 rounded-full "+(i<=step?"bg-accent":"bg-line")}/>)}</div>}
    <h3 aria-live="polite" className="mb-4 text-card">{titles[step]}</h3>
    {step===0&&<label>First name<input className={field} required pattern=".*\S.*" maxLength={40} value={name} onChange={e=>setName(e.target.value)} /></label>}
    {step===1&&<label>Topic<select className={field} value={topic} onChange={e=>setTopic(e.target.value)}>
      {["React","TypeScript","Accessibility"].map(t=><option key={t}>{t}</option>)}</select></label>}
    {step===2&&<p className="wrap-anywhere">{name} · {topic} workshop</p>}
    {step===3&&<p>Thanks, {name.trim()}! This demo keeps your answers on this page.</p>}
    <div className="mt-5 flex flex-wrap items-center gap-3">
      {step>0&&step<3&&<button type="button" className="cursor-pointer" onClick={()=>allowBack?setStep(step-1):reset()}>{allowBack?"Back":"Restart"}</button>}
      <button className="ml-auto cursor-pointer rounded-lg bg-accent px-4 py-2 text-on-accent" type="submit">{step===3?"Start again":step===2?"Finish":"Continue"}</button>
    </div>
  </form>
}
