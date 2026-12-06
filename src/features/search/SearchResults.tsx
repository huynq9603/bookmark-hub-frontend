import { Search } from "lucide-react";
import type { SearchResult } from "../../types";
export function SearchResults({query,results,searching,onSelect}:{query:string;results:SearchResult[];searching:boolean;onSelect:(item:SearchResult)=>void}) {
  return <section><div className="page-heading"><div className="eyebrow">GLOBAL SEARCH</div><h1>Kết quả tìm kiếm</h1><p>{searching?"Đang tìm kiếm...":`${results.length} kết quả cho “${query}”`}</p></div>
    <div className="item-list">{results.map(r=><div className="list-row" key={`${r.type}-${r.id}`} style={{cursor:"pointer"}} onClick={()=>onSelect(r)}>
      <div className="item-icon"><Search size={17}/></div><div className="item-main"><b>{r.title}</b><span>{r.description||r.type}</span></div><span className="type-pill">{r.type}</span>
    </div>)}</div>
  </section>;
}
