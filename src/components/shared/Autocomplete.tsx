"use client";
import { useEffect, useId, useRef, useState } from "react";

export default function Autocomplete({ minLength=2, maxResults=5, url="/cities.json" }) {
  const id=useId();
  const [value,setValue]=useState("");
  const [open,setOpen]=useState(false);
  const [index,setIndex]=useState(-1);
  const [data,setData]=useState<{url:string;cities:string[]}|null>(null);
  const [error,setError]=useState("");
  const input=useRef<HTMLInputElement>(null);
  const query=value.trim().toLowerCase();
  const visible=open && query.length>=minLength;
  const cities=data?.url===url ? data.cities : null;
  const matches=(cities??[]).filter(city=>city.toLowerCase().includes(query)).slice(0,maxResults);
  const active=index<matches.length ? index : -1;
  useEffect(()=>{
    if (!visible || cities) return;
    const controller=new AbortController();
    const timer=setTimeout(async()=>{
      try {
        const res=await fetch(url,{signal:controller.signal});
        if(!res.ok) throw Error();
        const list=await res.json();
        if(!Array.isArray(list)||list.some(c=>typeof c!=="string")) throw Error();
        if(!controller.signal.aborted) setData({url,cities:list});
      } catch {if(!controller.signal.aborted) setError("Couldn’t load cities. Type again to retry.")}
    },250);
    return ()=>{clearTimeout(timer);controller.abort()};
  },[visible,query,cities,url]);
  function choose(city:string){setValue(city);setOpen(false);setIndex(-1);input.current?.focus()}
  return <div className="mx-auto max-w-md">
    <label htmlFor={id} className="font-semibold">Destination</label>
    <input ref={input} id={id} role="combobox" autoComplete="off" aria-autocomplete="list" aria-controls={id+"-cities"} aria-expanded={visible}
      aria-activedescendant={visible&&active>=0?id+active:undefined}
      className="mt-2 w-full rounded-lg border border-line bg-surface px-3 py-3" placeholder="Try Delhi or Mumbai" value={value}
      onChange={e=>{setValue(e.target.value);setIndex(-1);setOpen(true);setError("")}}
      onBlur={()=>setOpen(false)} onClick={()=>setOpen(true)}
      onKeyDown={e=>{
        if(e.key==="Escape") setOpen(false);
        if(e.key==="Enter" && visible && active>=0) choose(matches[active]);
        if(e.key==="ArrowDown"||e.key==="ArrowUp"){
          e.preventDefault();setOpen(true);
          if(matches.length) setIndex(e.key==="ArrowDown"?(active+1)%matches.length:active<=0?matches.length-1:active-1);
        }
      }}/>
    <ul id={id+"-cities"} role="listbox" aria-label="Cities" hidden={!visible} className="mt-2 divide-y divide-line rounded-lg bg-surface">
      {matches.map((city,i)=><li key={city} id={id+i} role="option" aria-selected={active===i}
        onMouseDown={e=>e.preventDefault()} onClick={()=>choose(city)}
        className="cursor-pointer px-3 py-2 hover:bg-contact aria-selected:bg-contact">{city}</li>)}
    </ul>
    <p role="status" className="mt-2 text-caption text-secondary">{visible ? error || (!cities?"Searching…":matches.length?matches.length+" results":"No matches") : "Type at least "+minLength+" characters to search Indian cities."}</p>
  </div>
}
