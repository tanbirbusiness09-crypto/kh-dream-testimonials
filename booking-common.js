const KH_SERVICES_DEFAULT=["Investor License","Company Registration & Business Setup","Premium Residency","Business Compliance & Support","Tourist & Visit Visa","Air Ticketing","Tour Packages","Umrah Services","Digital & Business Solutions","General Services","Other Services"];
const KH_BRANCHES=[
{name:"Olaya Head Office",city:"Riyadh",address:"Musa Complex, Building 3, First Floor, Shop No. 19, Opposite King Fahad Library",phone:"057 202 0315"},
{name:"Rawdah",city:"Riyadh",address:"Prince Bandar Ibn Abdulaziz Street, Al Andalus",phone:"057 044 1536"},
{name:"Manfuhah Branch-1",city:"Riyadh",address:"Dabbab Road, Haraj Bin Qasim",phone:"057 404 7388"},
{name:"Manfuhah Branch-2",city:"Riyadh",address:"Ishara Farzan, Crystal Market",phone:"054 677 4659"},
{name:"Aziziyah",city:"Riyadh",address:"Opposite SAPTCO Bus Stand, Al Aziziyah",phone:"053 768 1618"},
{name:"Jaradiyah",city:"Riyadh",address:"Ishara Asir, Al Jaradiyah",phone:"050 854 1856"},
{name:"Jeddah Branch",city:"Jeddah",address:"Al Wafa, Jeddah 23786",phone:"057 303 0785"},
{name:"Jubail Branch",city:"Jubail",address:"Jubail City Center, Second Floor",phone:"057 202 0047"}];
const KH_DEFAULT_SETTINGS={services:KH_SERVICES_DEFAULT,start:"09:00",end:"20:00",duration:60,maxPerSlot:2,weeklyHoliday:5,holidays:[],consultants:["Unassigned"],bookingDays:60};
function khSettings(){try{return Object.assign({},KH_DEFAULT_SETTINGS,JSON.parse(localStorage.getItem("kh_settings")||"{}"))}catch(e){return {...KH_DEFAULT_SETTINGS}}}
function khSaveSettings(s){localStorage.setItem("kh_settings",JSON.stringify(s))}
function khBookings(){try{return JSON.parse(localStorage.getItem("kh_bookings")||"[]")}catch(e){return[]}}
function khSaveBookings(b){localStorage.setItem("kh_bookings",JSON.stringify(b))}
function khRef(){return "KH-"+Date.now().toString(36).toUpperCase().slice(-6)+Math.random().toString(36).slice(2,5).toUpperCase()}
function khLang(){return localStorage.getItem("kh_lang")||"en"}
function khSetLang(l){localStorage.setItem("kh_lang",l);document.querySelectorAll("[data-en]").forEach(el=>{el.innerHTML=el.dataset[l]||el.dataset.en});document.querySelectorAll("[data-en-ph]").forEach(el=>{el.placeholder=el.dataset[l+"Ph"]||el.dataset.enPh});const b=document.getElementById("langBtn");if(b)b.textContent=l==="en"?"বাংলা":"English";document.documentElement.lang=l==="bn"?"bn":"en"}
function khToggleLang(){khSetLang(khLang()==="en"?"bn":"en")}
function khEsc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function khTodayRiyadh(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}
function khSlots(date){const s=khSettings(),out=[];let[h,m]=s.start.split(":").map(Number);const[endH,endM]=s.end.split(":").map(Number);let cur=h*60+m,end=endH*60+endM;const now=new Date(),riyadhNow=new Date(now.toLocaleString("en-US",{timeZone:"Asia/Riyadh"}));while(cur<end){const hh=String(Math.floor(cur/60)).padStart(2,"0"),mm=String(cur%60).padStart(2,"0"),t=hh+":"+mm;const booked=khBookings().filter(b=>b.date===date&&b.time===t&&!["Cancelled"].includes(b.status)).length;const past=date===khTodayRiyadh()&&cur<=riyadhNow.getHours()*60+riyadhNow.getMinutes();out.push({time:t,disabled:past||booked>=Number(s.maxPerSlot||1)});cur+=Number(s.duration||60)}return out}
