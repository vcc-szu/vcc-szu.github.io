import PageTrack from './PageTrack';
import useSwipe from './useSwipe';
import FilterPopover from './FilterPopover';
import Pagination from './Pagination';
import React,{useEffect,useState} from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
function Metadata({post:p}){return <div className="post-meta">{p.author&&<img className="post-avatar" src={p.author.avatarUrl} alt=""/>}<span>{p.author?.login||'VCC'} · <time dateTime={p.createdAt}>{new Date(p.createdAt).toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric'})}</time></span></div>}
export default function Posts({readerId}){
 const [data,setData]=useState(null),[error,setError]=useState(false);
 useEffect(()=>{const controller=new AbortController();fetch(`${import.meta.env.BASE_URL}data/discussions.json`,{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error('Unavailable');return r.json()}).then(setData).catch(e=>{if(e.name!=='AbortError')setError(true)});return()=>controller.abort()},[]);
 const [query,setQuery]=useState(''),[selectedTags,setSelectedTags]=useState([]);
 const allTags=[...new Set((data?.posts||[]).flatMap(p=>p.tags||[]))].sort((a,b)=>a.localeCompare(b));
 const words=query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
 const visiblePosts=(data?.posts||[]).filter(p=>selectedTags.every(tag=>(p.tags||[]).includes(tag))&&words.every(word=>[p.title,p.summary,p.body,p.author?.login,...(p.tags||[])].join(' ').toLocaleLowerCase().includes(word)));
 const toggleTag=tag=>setSelectedTags(old=>old.includes(tag)?old.filter(t=>t!==tag):[...old,tag]);
 const [page,setPage]=useState(1);
 useEffect(()=>setPage(1),[query,selectedTags]);
 const currentPage=Math.min(page,Math.max(1,Math.ceil(visiblePosts.length/6)));
 const changePage=n=>{setPage(n)};
 const swipePages=useSwipe(n=>{if(matchMedia('(max-width:767px)').matches)changePage(Math.max(1,Math.min(currentPage+n,Math.ceil(visiblePosts.length/6)||1)))});
 const post=data?.posts.find(p=>p.id===readerId);
 useEffect(()=>{if(readerId){document.title=post?`${post.title} · VCC Awesome`:'Posts · VCC Awesome';return()=>{document.title='VCC · Awesome'}}},[readerId,post]);
 const status=error?<p role="alert">Posts are temporarily unavailable. Please refresh to retry.</p>:!data?<p role="status">Loading posts…</p>:null;
 if(readerId)return <div className="reader-main">{status||(!post?<h1>Post not found</h1>:<article><h1>{post.title}</h1><Metadata post={post}/><div className="post-tags">{(post.tags||[]).map(tag=><span key={tag}>{tag}</span>)}</div><div className="post-body"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw,rehypeSanitize]} components={{a:({node,...props})=><a {...props} target="_blank" rel="noopener noreferrer"/>}}>{post.body}</Markdown></div></article>)}</div>;
 return <section id="posts" className="toolchain-section"><div className="posts-heading"><h2>Posts <span>{visiblePosts.length}</span></h2><div className="section-actions"><FilterPopover className="posts-filter"><summary>Search &amp; Filter {(query||selectedTags.length>0)?'●':''}</summary><div className="posts-filter-controls"><input type="search" aria-label="Search posts" placeholder="Search title, content, author, tags…" value={query} onChange={e=>setQuery(e.target.value)}/><div className="posts-tag-options" aria-label="Filter posts by tags">{allTags.map(tag=><button key={tag} type="button" aria-pressed={selectedTags.includes(tag)} onClick={()=>toggleTag(tag)}>{tag}</button>)}</div><button type="button" onClick={()=>{setQuery('');setSelectedTags([])}}>Reset</button></div></FilterPopover><Pagination page={currentPage} total={visiblePosts.length} pageSize={6} onChange={changePage} label="Posts"/></div></div>{status||(data.posts.length===0?<p>No posts yet.</p>:visiblePosts.length===0?<p role="status">No posts match your search and tags.</p>:<PageTrack page={currentPage} pages={Math.max(1,Math.ceil(visiblePosts.length/6))} onChange={setPage} renderPage={n=>(<div className="posts-grid">{visiblePosts.slice((n-1)*6,n*6).map(p=><article className="post-card" key={p.url}><h3><a href={`#post/${p.id}`}>{p.title}</a></h3>{p.summary&&<p>{p.summary}</p>}<div className="post-card-footer"><Metadata post={p}/><div className="post-tags">{(p.tags||[]).map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div>)}/>)}</section>;
}
