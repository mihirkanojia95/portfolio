"use client";
import { useState } from "react";
export default function FileUpload({multiple=false,maxFiles=3}){
  const [files,setFiles]=useState<File[]>([]);
  const [error,setError]=useState("");
  const limit=multiple?maxFiles:1;
  function add(list:FileList|null){
    if(!list?.length)return;
    const next=multiple?[...files,...Array.from(list)]:Array.from(list);
    if(next.length>limit)return setError("Choose up to "+limit+" file(s).");
    if(next.some(f=>f.size>5*1024*1024))return setError("Each file must be 5 MB or smaller.");
    setFiles(next);setError("");
  }
  return <div>
    <label onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();add(e.dataTransfer.files)}}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-muted bg-surface px-3 py-7 text-center focus-within:outline-2">
      <svg width="32" height="32" aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 16V3m-6 6 6-6 6 6M3 15v6h18v-6"/></svg>
      <span className="font-semibold text-accent">Choose {multiple?"files":"a file"} or drop here</span>
      <span className="text-caption text-secondary">Up to {limit} {limit===1?"file":"files"} · 5 MB each</span>
      <input className="sr-only" type="file" multiple={multiple} onChange={e=>{add(e.target.files);e.target.value=""}}/>
    </label>
    <p role="alert" className="text-error">{error}</p>
    <ul aria-live="polite">{files.map((file,i)=><li className="flex items-center justify-between gap-2 border-b border-line py-3 text-caption" key={i}>
      <span className="wrap-anywhere">{file.name} · {Math.ceil(file.size/1024)} KB</span>
      <button className="cursor-pointer text-accent underline" onClick={()=>{setFiles(files.filter((_,j)=>j!==i));setError("")}}>Remove</button></li>)}</ul>
    <p className="mt-3 text-caption text-secondary">Local preview only. Files stay on your device.</p>
  </div>
}
