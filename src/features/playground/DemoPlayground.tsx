"use client";
import { useState } from "react";
import SourceCodeViewer from "@/components/shared/SourceCodeViewer";
import Autocomplete from "@/components/shared/Autocomplete";
import DataTable from "@/components/shared/DataTable";
import MultiStepForm from "@/components/shared/MultiStepForm";
import FileUpload from "@/components/shared/FileUpload";
import PropsTable, {type PropRow} from "@/components/shared/PropsTable";
import PlaygroundLayout from "./PlaygroundLayout";
import Toggle from "./Toggle";
import { examples } from "./examples";

const options:Record<string,number[]>={minLength:[1,2,3],maxResults:[3,5,8],pageSize:[3,5,10],maxFiles:[2,3,5]};
const fields:Record<string,[string,string]>={
  minLength:["Minimum characters","Characters needed to start searching."],
  maxResults:["Result limit","Maximum suggestions to display."],
  pageSize:["Rows per page","Number of orders shown on each page."],
  sortable:["Allow sorting","Select a column heading to sort the orders."],
  multiple:["Multiple files","Allow more than one selection."],
  maxFiles:["File limit","Maximum number of files in multiple mode."],
  showProgress:["Show progress","Display the three step indicators."],
  allowBack:["Allow back","Return to the previous step without losing answers."],
};
export default function DemoPlayground({slug,title,name,implementation,styles,cities}:{
  slug:string;title:string;name:string;implementation:string;styles:string;cities?:string;
}){
  const example=examples[slug];
  const [props,setProps]=useState(example.props);
  const [version,setVersion]=useState(0);
  const usage=`import ${name} from "@/components/shared/${name}";

export default function Example() {
  return (
    <${name}
${Object.entries(props).map(([k,v])=>"      "+k+"={"+v+"}").join("\n")}
    />
  );
}`;
  const rows:PropRow[]=Object.entries(example.props).map(([key,value])=>({name:key,type:typeof value,defaultValue:String(value),description:fields[key][1]}));
  if(cities) rows.push({name:"url",type:"string",defaultValue:"/cities.json",description:"URL of a JSON array of city names."});
  if(slug==="data-table") rows.push({name:"rows",type:"Order[]",defaultValue:"Sample orders",description:"Each row contains Order and Total numbers and a Status string."});
  return <PlaygroundLayout title={title} description={example.description}
    controlsAction={<button className="cursor-pointer py-2 font-medium text-accent" onClick={()=>{setProps(example.props);setVersion(version+1)}}>↺ Reset</button>}
    controls={Object.entries(props).map(([key,value])=>{
      const update=(v:boolean|number)=>setProps(prev=>({...prev,[key]:v}));
      const label=fields[key][0];
      return typeof value==="boolean"?<Toggle key={key} label={label} checked={value} onChange={update}/>:
        <label key={key} className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-3 font-medium">{label}
          <select disabled={key==="maxFiles"&&!props.multiple} className="rounded-lg border border-line bg-surface p-2 disabled:opacity-50" value={value} onChange={e=>update(Number(e.target.value))}>
            {options[key].map(v=><option key={v}>{v}</option>)}
          </select>
        </label>
    })}
    preview={<div key={version} className="rounded-lg bg-subtle p-3 md:p-6">
      {slug==="autocomplete"?<Autocomplete minLength={Number(props.minLength)} maxResults={Number(props.maxResults)}/>:
      slug==="data-table"?<DataTable pageSize={Number(props.pageSize)} sortable={!!props.sortable}/>:
      slug==="file-upload"?<FileUpload key={String(props.multiple)+props.maxFiles} multiple={!!props.multiple} maxFiles={Number(props.maxFiles)}/>:
      <MultiStepForm showProgress={!!props.showProgress} allowBack={!!props.allowBack}/>}
    </div>}
    documentation={<PropsTable caption={title+" props"} rows={rows}/>}
    explanation={<p>{example.explanation}</p>}
    source={<SourceCodeViewer tabs={[
      {id:"usage",label:"Usage",language:"tsx",code:usage},
      {id:"implementation",label:name+".tsx",language:"tsx",code:implementation},
      ...(cities?[{id:"cities",label:"cities.json",language:"javascript" as const,code:cities,note:"Save this list as public/cities.json."}]:[]),
      {id:"styles",label:"Styles",language:"css",code:styles}
    ]}/>}/>
}
