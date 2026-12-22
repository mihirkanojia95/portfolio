"use client";
import { useState } from "react";

const orders=Array.from({length:24},(_,i)=>({
  Order:1041+i, Total:249+(i*173)%980, Status:["Delivered","Preparing","On the way"][i%3]
}));
type Column=keyof typeof orders[number];
export default function DataTable({pageSize=5,sortable=true,rows=orders}){
  const [page,setPage]=useState(0);
  const [sort,setSort]=useState<{key:Column;asc:boolean}>({key:"Order",asc:true});
  const {key,asc}=sort;
  const list=sortable?[...rows].sort((a,b)=>(a[key]===b[key]?0:a[key]<b[key]?-1:1)*(asc?1:-1)):rows;
  const pages=Math.max(1,Math.ceil(list.length/pageSize));
  const current=Math.min(page,pages-1);
  return <div>
    <div className="overflow-auto rounded-lg bg-surface">
      <table className="w-full text-left text-caption">
        <thead><tr>{(["Order","Total","Status"] as const).map(k=>
          <th key={k} className="p-2 sm:p-3" aria-sort={sortable&&key===k?(asc?"ascending":"descending"):"none"}>
            {sortable?<button className="cursor-pointer" onClick={()=>{setPage(0);setSort({key:k,asc:key!==k||!asc})}}>{k} {key!==k?"↕":asc?"↑":"↓"}</button>:k}
          </th>)}</tr></thead>
        <tbody>{list.slice(current*pageSize,(current+1)*pageSize).map(row=>
          <tr key={row.Order} className="border-t border-line"><td className="p-2 sm:p-3">#{row.Order}</td><td className="p-2">₹{row.Total}</td>
          <td className={row.Status==="Delivered"?"p-2 text-success":"p-2 text-accent"}>{row.Status}</td></tr>)}</tbody>
      </table>
    </div>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-caption font-medium">
      <button className="cursor-pointer disabled:opacity-50" disabled={!current} onClick={()=>setPage(current-1)}>← Prev</button>
      <span aria-live="polite">{current+1} / {pages}</span>
      <button className="cursor-pointer disabled:opacity-50" disabled={current+1>=pages} onClick={()=>setPage(current+1)}>Next →</button>
    </div>
  </div>
}
