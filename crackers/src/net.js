// Phones and TV talk through free public message relays. Everything is encrypted with a key made from the party code.
import mqtt from 'mqtt';
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const RELAYS=local?['ws://localhost:9001','ws://localhost:9002']:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const enc=new TextEncoder(),dec=new TextDecoder();
export const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
export async function connect(role,code,onMsg,onStatus){
  const base=await crypto.subtle.importKey('raw',enc.encode('crackers:'+code),'PBKDF2',false,['deriveBits']);
  const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('christmas-crackers-v1'),iterations:60000},base,384));
  const key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
  const room='crackers-party/'+Array.from(bits.slice(32),b=>b.toString(16).padStart(2,'0')).join('');
  const inn=room+(role==='host'?'/up':'/down'),out=room+(role==='host'?'/down':'/up');
  const seen=new Set();
  const status=()=>onStatus(clients.filter(c=>c.connected).length);
  const clients=RELAYS.map(url=>{
    const c=mqtt.connect(url,{clientId:'cr_'+rid(),keepalive:25,reconnectPeriod:2500,connectTimeout:9000,clean:true,queueQoSZero:false});
    c.on('connect',()=>c.subscribe(inn,{qos:0},()=>status()));
    c.on('close',()=>status());c.on('error',()=>{});
    c.on('message',async(_,buf)=>{
      try{
        const u=new Uint8Array(buf),m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))));
        if(seen.has(m.i))return;seen.add(m.i);
        if(seen.size>4000){let k=0;for(const x of seen){seen.delete(x);if(++k>2000)break}}
        onMsg(m.d);
      }catch(e){if(e.name!=='OperationError')console.warn(e)}
    });
    return c;
  });
  return {
    async send(d){
      const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify({i:rid(),d}))));
      const b=new Uint8Array(12+ct.length);b.set(iv);b.set(ct,12);
      clients.forEach(c=>{if(c.connected)c.publish(out,b,{qos:0})});
    },
    wake(){clients.forEach(c=>{if(!c.connected)c.reconnect()})},
    close(){clients.forEach(c=>c.end(true))}
  };
}
