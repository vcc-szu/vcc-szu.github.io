import React from 'react';
export default function Pagination({page,total,pageSize,onChange,label}){
 const pages=Math.ceil(total/pageSize);
 if(!total)return null;
 return <nav className="pagination" aria-label={`${label} pagination`}><button type="button" aria-label="Previous page" disabled={page===1} onClick={()=>onChange(page-1)}>&lt;</button><span aria-live="polite">{page}/{pages}</span><button type="button" aria-label="Next page" disabled={page===pages} onClick={()=>onChange(page+1)}>&gt;</button></nav>;
}
