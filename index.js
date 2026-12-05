require('dotenv').config();
const express=require('express'),cors=require('cors'),path=require('path'),jsonServer=require('json-server');
const app=express();app.use(cors(),express.json());
const router=jsonServer.router(path.join(__dirname,'..','db.json'));
// Optional MongoDB for orders (MERN); falls back to json-server if MONGO_URI is empty
let Order=null;
if(process.env.MONGO_URI){const m=require('mongoose');m.connect(process.env.MONGO_URI).then(()=>console.log('MongoDB connected')).catch(e=>console.log(e.message));
Order=m.model('Order',new m.Schema({items:Array,total:Number,createdAt:{type:Date,default:Date.now}}));}
app.post('/api/checkout',async(req,res)=>{const o=req.body;
 if(Order){const d=await Order.create(o);return res.json({id:d._id});}
 const id=Date.now();router.db.get('orders').push({id,...o}).write();res.json({id});});
app.use('/api',jsonServer.defaults({noCors:true,logger:false}),router);
// Chatbot (rule based, reads the product catalogue)
app.post('/chat',(req,res)=>{
 const q=(req.body.message||'').toLowerCase(),P=router.db.get('products').value();
 const under=q.match(/(?:under|below|less than)\s*₹?\s*(\d+)/);
 let hits=P.filter(p=>q.includes(p.category)||q.split(/\W+/).some(w=>w.length>3&&p.name.toLowerCase().includes(w)));
 if(under)hits=(hits.length?hits:P).filter(p=>p.price<=+under[1]);
 let reply;
 if(/^(hi|hello|hey)/.test(q))reply='Hi! Ask for products, e.g. "audio under 2500", or ask about shipping and returns.';
 else if(/ship|deliver/.test(q))reply='Free delivery above ₹1,999. Orders arrive in 3–5 working days.';
 else if(/return|refund/.test(q))reply='You can return any item within 7 days for a full refund.';
 else if(/pay|cod|upi/.test(q))reply='We accept UPI, cards and cash on delivery.';
 else if(hits.length)reply='Try: '+hits.slice(0,3).map(p=>`${p.emoji} ${p.name} (₹${p.price})`).join(', ');
 else reply='No match found. Try a category: shoes, audio, bags, home, tech.';
 res.json({reply});});
const dist=path.join(__dirname,'..','client','build');
app.use(express.static(dist));app.get('*',(_,r)=>r.sendFile(path.join(dist,'index.html')));
app.listen(process.env.PORT||5000,()=>console.log('Server running'));
