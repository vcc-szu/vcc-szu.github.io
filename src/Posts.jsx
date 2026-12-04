import React,{useEffect,useState} from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
function Metadata({post:p}){return <div className="post-meta">{p.author&&<img className="post-avatar" src={p.author.avatarUrl} alt=""/>}<span>{p.author?.login||'VCC'} · <time dateTime={p.createdAt}>{new Date(p.createdAt).toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric'})}</time> · {p.category.name}</span></div>}
export default function Posts({readerId}){
 const [data,setData]=useState(null),[error,setError]=useState(false);
 useEffect(()=>{const controller=new AbortController();fetch(`${import.meta.env.BASE_URL}data/discussions.json`,{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error('Unavailable');return r.json()}).then(setData).catch(e=>{if(e.name!=='AbortError')setError(true)});return()=>controller.abort()},[]);
 const post=data?.posts.find(p=>p.id===readerId);
 useEffect(()=>{if(readerId){document.title=post?`${post.title} · VCC Awesome`:'Posts · VCC Awesome';return()=>{document.title='VCC · Awesome'}}},[readerId,post]);
 const status=error?<p role="alert">Posts are temporarily unavailable. Please refresh to retry.</p>:!data?<p role="status">Loading posts…</p>:null;
 if(readerId)return <div className="post-reader"><header className="reader-header"><a href="#posts">← Back to Posts</a><a href="#highlight">VCC Awesome</a></header><main className="reader-main">{status||(!post?<h1>Post not found</h1>:<article><h1>{post.title}</h1><Metadata post={post}/><div className="post-body"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw,rehypeSanitize]} components={{a:({node,...props})=><a {...props} target="_blank" rel="noopener noreferrer"/>}}>{post.body}</Markdown></div></article>)}</main></div>;
 return <section id="posts" className="toolchain-section"><div className="posts-heading"><h2>Posts</h2></div>{status||(data.posts.length===0?<p>No posts yet.</p>:<div className="posts-grid">{data.posts.map(p=><article className="post-card" key={p.url}><div className="post-meta">{p.featured&&<span>Featured · </span>}{p.category.name}</div><h3><a href={`#post/${p.id}`}>{p.title}</a></h3><p>{p.excerpt}</p><Metadata post={p}/><a className="post-read" href={`#post/${p.id}`}>Read post</a></article>)}</div>)}</section>;
}
