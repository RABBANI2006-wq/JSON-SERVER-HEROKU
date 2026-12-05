import React,{useEffect,useState,useRef} from 'react';
import {Canvas} from '@react-three/fiber';
import {Float,OrbitControls,RoundedBox} from '@react-three/drei';

function Hero3D(){return(<Canvas camera={{position:[0,0,6],fov:45}}>
 <ambientLight intensity={0.8}/><directionalLight position={[4,5,3]} intensity={1.4}/>
 <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}><RoundedBox args={[1.6,1.6,1.6]} radius={0.15}><meshStandardMaterial color="#FF5A5F"/></RoundedBox></Float>
 <Float speed={3} floatIntensity={2}><mesh position={[2,1,-1]}><torusKnotGeometry args={[0.5,0.18,100,16]}/><meshStandardMaterial color="#2EC4B6"/></mesh></Float>
 <Float speed={2.5} floatIntensity={2}><mesh position={[-2.1,-0.9,0]}><icosahedronGeometry args={[0.7]}/><meshStandardMaterial color="#7C5CFF"/></mesh></Float>
 <OrbitControls enableZoom={false}/></Canvas>);}

function Card({p,add}){const r=useRef();
 const move=e=>{const b=r.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`};
 return(<div className="card" ref={r} onMouseMove={move} onMouseLeave={()=>r.current.style.transform=''}>
  <div className="thumb" style={{background:p.color}}><span>{p.emoji}</span></div>
  <h3>{p.name}</h3><p>{p.desc}</p>
  <div className="row"><b>₹{p.price.toLocaleString()}</b><button onClick={()=>add(p)}>Add to cart</button></div></div>);}

function Chat(){const [open,setOpen]=useState(false),[msgs,setMsgs]=useState([{u:0,t:'Hi! What are you shopping for?'}]),[v,setV]=useState('');
 const send=async()=>{if(!v.trim())return;const m=v;setV('');setMsgs(a=>[...a,{u:1,t:m}]);
  try{const r=await fetch('/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:m})});const d=await r.json();setMsgs(a=>[...a,{u:0,t:d.reply}]);}
  catch{setMsgs(a=>[...a,{u:0,t:'Chat is offline. Check that the server is running.'}]);}};
 return(<div className="chat">{open&&<div className="chatbox"><div className="msgs">{msgs.map((m,i)=><div key={i} className={m.u?'me':'bot'}>{m.t}</div>)}</div>
  <div className="row"><input value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask about products"/><button onClick={send}>Send</button></div></div>}
  <button className="fab" onClick={()=>setOpen(!open)}>{open?'Close':'Ask us'}</button></div>);}

export default function App(){
 const [products,setP]=useState([]),[cat,setCat]=useState('all'),[q,setQ]=useState(''),[cart,setCart]=useState([]),[show,setShow]=useState(false),[done,setDone]=useState('');
 useEffect(()=>{fetch('/api/products').then(r=>r.json()).then(setP).catch(()=>{})},[]);
 const cats=['all',...new Set(products.map(p=>p.category))];
 const list=products.filter(p=>(cat==='all'||p.category===cat)&&p.name.toLowerCase().includes(q.toLowerCase()));
 const add=p=>setCart(c=>{const f=c.find(i=>i.id===p.id);return f?c.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...c,{...p,qty:1}]});
 const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const checkout=async()=>{const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:cart,total})});const d=await r.json();setDone('Order placed. Reference: '+d.id);setCart([]);};
 return(<>
 <header><h1>Orbit Mart</h1><input placeholder="Search products" value={q} onChange={e=>setQ(e.target.value)}/><button onClick={()=>setShow(!show)}>Cart ({cart.reduce((s,i)=>s+i.qty,0)})</button></header>
 <section className="hero"><div><h2>Everyday gear, delivered in days.</h2><p>Free delivery above ₹1,999. Drag the shapes to play.</p></div><div className="three"><Hero3D/></div></section>
 {show&&<aside className="cart"><h3>Your cart</h3>{done&&<p>{done}</p>}{!cart.length&&!done&&<p>Your cart is empty. Add something you like.</p>}
  {cart.map(i=><div className="row" key={i.id}><span>{i.emoji} {i.name} × {i.qty}</span><button onClick={()=>setCart(cart.filter(x=>x.id!==i.id))}>Remove</button></div>)}
  {!!cart.length&&<><b>Total ₹{total.toLocaleString()}</b><button onClick={checkout}>Place order</button></>}</aside>}
 <nav className="cats">{cats.map(c=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</nav>
 <main className="grid">{list.map(p=><Card key={p.id} p={p} add={add}/>)}{!list.length&&<p>No products match your search.</p>}</main>
 <Chat/></>);}
