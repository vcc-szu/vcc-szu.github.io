import React from 'react';
export default function Pagination({page,total,pageSize,onChange,label}){
 const pages=Math.ceil(total/pageSize);
 if(!total)return null;
 return <nav className="pagination" aria-label={`${label} pagination`}><span>{(page-1)*pageSize+1}–{Math.min(page*pageSize,total)} of {total}</span>{pages>1&&<><button disabled={page===1} onClick={()=>onChange(page-1)}>Previous</button><span aria-live="polite">{page} / {pages}</span><button disabled={page===pages} onClick={()=>onChange(page+1)}>Next</button></>}</nav>;
}
