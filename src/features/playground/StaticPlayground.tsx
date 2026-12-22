import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ComponentItem } from "@/data/components";
import { CarouselPropsDocumentation, CarouselExplanation } from "./CarouselDocumentation";
import CarouselPlayground from "./CarouselPlayground";
import TimelinePlayground from "./TimelinePlayground";
import DemoPlayground from "./DemoPlayground";
import PropsTable from "@/components/shared/PropsTable";
import { examples } from "./examples";

const timelineRows=[
  {name:"events",type:"TimelineEvent[]",description:"Each event needs an id, title and status (completed, active or upcoming). Time, description and icon are optional."},
  {name:"label",type:"string",defaultValue:"Timeline",description:"Accessible name of the event list."},
  {name:"orientation",type:"vertical | horizontal",defaultValue:"vertical",description:"Stack items or arrange them in a scrollable row."},
  {name:"showTime",type:"boolean",defaultValue:"true",description:"Display each event’s timestamp."},
  {name:"showDescription",type:"boolean",defaultValue:"true",description:"Show the details below each title."}
];
export default function StaticPlayground({ item }: { item: ComponentItem }) {
  // Item comes exclusively from the server-side component catalog.
  const name=item.name.replace(/[ -]/g,"");
  const files={
    implementation:readFileSync(join(process.cwd(),"src/components/shared",name+".tsx"),"utf8"),
    styles:readFileSync(join(process.cwd(),"src/app/globals.css"),"utf8")
  };
  const example=examples[item.slug];
  const shared={title:item.name,description:example.description,files};
  if(item.slug==="image-carousel")return <CarouselPlayground {...shared} documentation={<CarouselPropsDocumentation/>} explanation={<CarouselExplanation/>}/>;
  if(item.slug==="timeline")return <TimelinePlayground {...shared} documentation={<PropsTable caption="Timeline props" rows={timelineRows}/>} explanation={<p>{example.explanation}</p>}/>;
  return <DemoPlayground title={item.name} name={name} slug={item.slug} {...files}
    cities={item.slug==="autocomplete"?JSON.stringify(JSON.parse(readFileSync(join(process.cwd(),"public/cities.json"),"utf8")),null,2):undefined}/>;
}
