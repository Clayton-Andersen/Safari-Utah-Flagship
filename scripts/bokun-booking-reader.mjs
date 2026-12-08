import { createHmac } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const base = 'https://api.bokun.io';
export function createReader({access, secret, fetcher = fetch, now = () => new Date()}) {
  if (!access || !secret) throw new Error('Missing Bókun credentials');
  async function request(method, path, body) {
    const date = now().toISOString().slice(0,19).replace('T',' ');
    const signature = createHmac('sha1', secret).update(date + access + method + path).digest('base64');
    const response = await fetcher(base + path, {
      method, redirect: 'error', headers: {'X-Bokun-Date':date,'X-Bokun-AccessKey':access,'X-Bokun-Signature':signature,'Content-Type':'application/json'},
      ...(body ? {body:JSON.stringify(body)} : {}), signal:AbortSignal.timeout(30000)
    });
    if (!response.ok) throw new Error('Bókun HTTP '+response.status);
    return response.json();
  }
  return {
    async search(from,to) {
      if (!Number.isFinite(Date.parse(from)) || !Number.isFinite(Date.parse(to)) || Date.parse(from)>=Date.parse(to)) throw new Error('Invalid date range');
      const records = new Map();
      let expected;
      for(let page=0;page<100;page++){
        const r=await request('POST','/booking.json/product-booking-search',{
          bookingRole:'SUPPLIER',bookingStatuses:['CONFIRMED'],page,pageSize:100,
          startDateRange:{from,to,includeLower:true,includeUpper:false}
        });
        if (!Array.isArray(r.results) || !Number.isSafeInteger(r.totalHits) || r.totalHits<0) throw new Error('Unexpected search response');
        if(expected!==undefined && expected!==r.totalHits) throw new Error('Search changed during pagination');
        expected=r.totalHits;
        for(const item of r.results){
          if(item.id==null || records.has(item.id)) throw new Error('Missing or duplicate product booking ID');
          records.set(item.id,item);
        }
        if(records.size===expected) return [...records.values()];
        if(!r.results.length || records.size>expected) throw new Error('Incomplete search');
      }
      throw new Error('Pagination limit exceeded');
    },
    detail(code){
      if(typeof code!=='string'||!code.trim()) throw new Error('Missing confirmation code');
      return request('GET','/booking.json/booking/'+encodeURIComponent(code));
    }
  };
}
export async function readBookings(reader,from,to){
  const rows=await reader.search(from,to);
  const details=new Map();
  for(const row of rows){
    if(!row.confirmationCode) throw new Error('Search result missing confirmation code');
    if(!details.has(row.confirmationCode)) details.set(row.confirmationCode,await reader.detail(row.confirmationCode));
  }
  return {rows,details};
}
function utc(value){
  if(value==null || value==='') return null;
  const date=new Date(typeof value==='string' && /^\d{13}$/.test(value)?Number(value):value);
  return Number.isFinite(date.getTime())?date.toISOString():null;
}
export function safeSummary({rows,details}){
  return rows.map(row=>{
    const b=details.get(row.confirmationCode);
    const a=(b.activityBookings??[]).find(a=>String(a.bookingId)===String(row.id) || (row.productConfirmationCode && a.productConfirmationCode===row.productConfirmationCode));
    if(!a) throw new Error('Unable to match activity booking');
    return {channel:b.bookingChannel?.title??null,status:b.status??null,
      start:utc(a.startDateTime),end:utc(a.endDateTime),participants:a.totalParticipants??null,
      nameAvailable:!!(b.customer?.firstName&&b.customer?.lastName),
      phoneAvailable:!!b.customer?.phoneNumber,pickupAvailable:!!a.pickupPlace,
      pickupTimeAvailable:a.pickupTime!=null, currency:b.currency??null,
      bookingTotal:b.totalPrice??null,paymentStatus:b.paymentType??null};
  });
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const [from,to]=process.argv.slice(2);
    const reader=createReader({access:process.env.BOKUN_ACCESS_KEY,secret:process.env.BOKUN_SECRET_KEY});
    const data=await readBookings(reader,from,to);
    console.log(JSON.stringify({count:data.rows.length,bookings:safeSummary(data)},null,2));
  }catch(error){console.error('Read-only test failed:',error.message);process.exitCode=1;}
}
