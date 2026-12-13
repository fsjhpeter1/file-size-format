const BINARY=['B','KiB','MiB','GiB','TiB','PiB'];
const DECIMAL=['B','kB','MB','GB','TB','PB'];
export function formatBytes(bytes,{binary=true,digits=2}={}){
  if(typeof bytes!=='number'||bytes<0) throw new RangeError('bytes must be a non-negative number');
  const base=binary?1024:1000, units=binary?BINARY:DECIMAL;
  let v=bytes,i=0;
  while(v>=base&&i<units.length-1){v/=base;i++;}
  const text=i===0?String(Math.round(v)):v.toFixed(digits).replace(/\.?0+$/,'');
  return `${text} ${units[i]}`;
}
const MULT={b:1,kb:1e3,mb:1e6,gb:1e9,tb:1e12,kib:1024,mib:1024**2,gib:1024**3,tib:1024**4};
export function parseSize(text){
  const m=String(text).trim().toLowerCase().match(/^([\d.]+)\s*([a-z]+)$/);
  if(!m||!(m[2] in MULT)) throw new RangeError('expected e.g. 1.5 GB or 512 MiB');
  return Math.round(Number(m[1])*MULT[m[2]]);
}
// seconds to transfer `bytes` at `mbps` megabits per second
export function transferSeconds(bytes,mbps){
  if(bytes<0||mbps<=0) throw new RangeError('bytes >= 0 and mbps > 0 required');
  return (bytes*8)/(mbps*1e6);
}
export function formatDuration(seconds){
  if(seconds<0) throw new RangeError('seconds must be non-negative');
  if(seconds<60) return `${Math.ceil(seconds)} 秒`;
  if(seconds<3600) return `${Math.floor(seconds/60)} 分 ${Math.ceil(seconds%60)} 秒`;
  return `${Math.floor(seconds/3600)} 小時 ${Math.floor((seconds%3600)/60)} 分`;
}
