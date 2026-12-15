/* Load shared measurement on this legacy static page without modifying its form. */
(function () {
  if (!document.getElementById('sm-measurement-settings')) {
    var footer = document.querySelector('footer .footer-inner');
    if (footer) {
      var links = document.createElement('div');
      links.className = 'sm-footer-privacy';
      links.innerHTML = '<a href="/privacy-policy/">Privacy Policy</a><span aria-hidden="true">·</span><button type="button" id="sm-measurement-settings">Cookie Settings</button>';
      footer.insertBefore(links, document.getElementById('backToTop') || null);
    }
  }
  if (!window.smSiteTrack && !document.querySelector('script[src*="/site-measurement.js"]')) {
    var script = document.createElement('script');
    script.src = '/site-measurement.js?v=20261215';
    script.async = false;
    document.head.appendChild(script);
  }
})();
(() => {
'use strict';
const photos=window.VAN_PHOTOS;
document.querySelectorAll('img[data-van-photo]').forEach(img=>{img.src=photos[img.dataset.vanPhoto];});
const modal=document.getElementById('photoLightbox');let active=null;
function updateLight(){if(!active)return;const image=active.images[active.index];modal.querySelector('img').src=image.src;modal.querySelector('img').alt=image.alt;document.getElementById('photoCounter').textContent=(active.index+1)+' / '+active.images.length;}
document.querySelectorAll('.van-gallery').forEach(g=>{
 const track=g.querySelector('.van-track'),slides=Array.from(track.children),images=slides.map(s=>s.querySelector('img')),counter=g.querySelector('.hotel-carousel-counter,.place-carousel-counter');
 const state={index:0,images,go:null};g.galleryState=state;
 const pos=i=>slides[i].offsetLeft-slides[0].offsetLeft;
 state.go=(step)=>{state.index=(state.index+step+slides.length)%slides.length;counter.textContent=(state.index+1)+' / '+slides.length;track.scrollTo({left:pos(state.index),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(active===state&&modal.open)updateLight();};
 g.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>state.go(Number(b.dataset.move))));
 let timer;track.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{let nearest=0;slides.forEach((s,i)=>{if(Math.abs(pos(i)-track.scrollLeft)<Math.abs(pos(nearest)-track.scrollLeft))nearest=i;});state.index=nearest;counter.textContent=(nearest+1)+' / '+slides.length;},100);},{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();state.go(e.key==='ArrowRight'?1:-1);}});
 images.forEach((img,i)=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+g.dataset.label+' photo '+(i+1));const open=()=>{state.index=i;active=state;updateLight();modal.showModal();};img.addEventListener('click',open);img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
 window.addEventListener('resize',()=>track.scrollTo({left:pos(state.index),behavior:'instant'}));
});
modal.querySelector('.photo-close').addEventListener('click',()=>modal.close());
modal.querySelectorAll('[data-light]').forEach(b=>b.addEventListener('click',()=>active.go(Number(b.dataset.light))));
modal.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();active.go(e.key==='ArrowRight'?1:-1);}});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
const top=document.getElementById('backToTop');top.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
const form=document.getElementById('bookingForm'),phone=document.getElementById('phone'),date=document.getElementById('travelDate');
date.min=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
phone.addEventListener('input',()=>phone.setCustomValidity(''));
form.addEventListener('submit',e=>{
 e.preventDefault();const digits=phone.value.replace(/\D/g,'');phone.setCustomValidity(/^[+\d\s().-]+$/.test(phone.value)&&digits.length>=8&&digits.length<=15?'':'Please enter a valid WhatsApp number including country code.');
 if(!form.reportValidity())return;
 const value=id=>document.getElementById(id).value.trim();
 let msg='Hello Skymundo Tourism! I am interested in the Salalah Small Group Joining Tour — Toyota Hiace — Exclusive for Filipinos.\n\nName: '+value('fullName')+'\nWhatsApp number: '+value('phone')+'\nNumber of travellers: '+value('adults')+'\nPreferred travel date: '+value('travelDate')+'\nPickup location: '+value('pickup')+'\nPackage price: AED 1,495 per person (triple sharing)\n\nPlease confirm availability and booking details. Thank you!';
 const params=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{if(params.has(k))msg+='\n'+k+': '+params.get(k).slice(0,200);});
 document.getElementById('formStatus').textContent=document.documentElement.lang==='ar'?'يفتح الطلب في واتساب. اضغط إرسال لإرساله إلى فريقنا.':'Opening your enquiry in WhatsApp. Tap Send to deliver it to our team.';
 if (window.smSiteTrack) window.smSiteTrack.whatsapp();
 window.open('https://wa.me/971562168857?text='+encodeURIComponent(msg),'_blank','noopener');
});
})();

(function(){
  const clock=document.getElementById('oman-clock'),weather=document.getElementById('salalah-weather');
  if(!clock)return;
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Muscat',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
  function tick(){clock.textContent=fmt.format(new Date());clock.dateTime=new Date().toISOString();}tick();setInterval(tick,1000);
  const key='skymundo-salalah-weather-v1';let busy=false;
  function show(data){
    const now=Date.now();
    const points=data.properties.timeseries;
    const point=points.reduce((best,p)=>Math.abs(Date.parse(p.time)-now)<Math.abs(Date.parse(best.time)-now)?p:best,points[0]);
    if(Math.abs(Date.parse(point.time)-now)>7200000)throw Error('stale');
    const temp=point.data.instant.details.air_temperature;
    const raw=(point.data.next_1_hours||point.data.next_6_hours)?.summary.symbol_code||'';
    const descriptions={clearsky:'Clear sky',fair:'Mostly clear',partlycloudy:'Partly cloudy',cloudy:'Cloudy',rain:'Rain',lightrain:'Light rain',heavyrain:'Heavy rain',rainshowers:'Rain showers',lightrainshowers:'Light showers',fog:'Fog'};
    const symbol=raw.replace(/_(day|night|polartwilight)$/,'');
    const label=descriptions[symbol]||'Salalah';
    weather.textContent=Math.round(temp)+'°C · '+label;
  }
  async function refresh(){
    if(busy)return;busy=true;
    try{
      let saved;try{saved=JSON.parse(localStorage.getItem(key));}catch(e){}
      if(saved&&saved.expires>Date.now()){show(saved.data);return;}
      weather.textContent='Checking weather…';
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);
      let response;try{response=await fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=17.0194&lon=54.0897',{signal:controller.signal});}finally{clearTimeout(timer);}
      if(!response.ok)throw Error('unavailable');const data=await response.json();show(data);
      const expires=Date.parse(response.headers.get('Expires'))||Date.now()+3600000;
      try{localStorage.setItem(key,JSON.stringify({data,expires}));}catch(e){}
    }catch(e){weather.textContent=navigator.onLine?'Weather unavailable':'Weather needs internet';}finally{busy=false;}
  }
  refresh();setInterval(()=>{if(!document.hidden)refresh();},3600000);window.addEventListener('online',refresh);
})();


/* Dedicated Meta Pixel tracking for the Salalah landing page only. */
(function(){
  const PIXEL_ID='2025667841413835';
  if(!/^\/Tours\/salalah-van(?:\/(?:index\.html)?)?$/i.test(window.location.pathname))return;

  const canonical=document.querySelector('link[rel="canonical"]');
  if(canonical)canonical.href='https://skymundo.ae/Tours/salalah-van/';

  const state=window.__skymundoSalalahTracking||(window.__skymundoSalalahTracking={
    forms:new WeakSet(),sent:new Map()
  });
  const DUPLICATE_WINDOW=30*60*1000;
  const STORAGE_KEY='skymundo-salalah-van-leads-v1';

  function loadPixel(){
    if(typeof window.fbq!=='function'){
      !function(f,b,e,v,n,t,s){
        if(f.fbq)return;
        n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
        t=b.createElement(e);t.async=true;t.src=v;
        s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
      }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    }
    if(!window.__skymundoSalalahPixelInit){
      window.fbq('init',PIXEL_ID);
      window.__skymundoSalalahPixelInit=true;
      window.fbq('trackSingle',PIXEL_ID,'PageView');
    }
    return window.fbq;
  }

  /* Synchronous SHA-256 keeps Lead dispatch ahead of the mobile WhatsApp handoff. */
  function fingerprint(text){
    const bytes=new TextEncoder().encode(text);
    const data=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);
    data.set(bytes);data[bytes.length]=128;
    const view=new DataView(data.buffer);
    view.setUint32(data.length-8,Math.floor(bytes.length/0x20000000));
    view.setUint32(data.length-4,(bytes.length*8)>>>0);
    const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const h=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const w=new Uint32Array(64),rotate=(x,n)=>(x>>>n)|(x<<(32-n));
    for(let offset=0;offset<data.length;offset+=64){
      for(let i=0;i<16;i++)w[i]=view.getUint32(offset+i*4);
      for(let i=16;i<64;i++){
        const x=w[i-15],y=w[i-2];
        w[i]=(w[i-16]+(rotate(x,7)^rotate(x,18)^(x>>>3))+w[i-7]+(rotate(y,17)^rotate(y,19)^(y>>>10)))>>>0;
      }
      let [a,b,c,d,e,f,g,z]=h;
      for(let i=0;i<64;i++){
        const t1=(z+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+k[i]+w[i])>>>0;
        const t2=((rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
        z=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
      }
      [a,b,c,d,e,f,g,z].forEach((value,i)=>{h[i]=(h[i]+value)>>>0;});
    }
    return h.map(value=>value.toString(16).padStart(8,'0')).join('');
  }

  function trackLead(snapshot){
    let key=snapshot;
    let persistent=false;
    try{
      key=fingerprint(snapshot);
      persistent=true;
    }catch(error){/* In-memory deduplication still works if text encoding is unavailable. */}

    const now=Date.now();
    let saved=[];
    if(persistent){
      try{
        const parsed=JSON.parse(window.sessionStorage.getItem(STORAGE_KEY)||'[]');
        if(Array.isArray(parsed))saved=parsed.filter(item=>item&&typeof item.key==='string'&&
          Number.isFinite(item.at)&&now-item.at>=0&&now-item.at<DUPLICATE_WINDOW);
      }catch(error){/* Storage restrictions must not prevent a valid enquiry. */}
    }
    for(const [previous,at] of state.sent){
      if(now-at>=DUPLICATE_WINDOW)state.sent.delete(previous);
    }
    if(state.sent.has(key)||saved.some(item=>item.key===key))return;

    const eventID='salalah-'+(window.crypto&&window.crypto.randomUUID?
      window.crypto.randomUUID():now.toString(36)+'-'+Math.random().toString(36).slice(2));
    loadPixel()('trackSingle',PIXEL_ID,'Lead',{
      content_name:'Salalah Filipino Toyota Hiace Enquiry',
      content_category:'Travel'
    },{eventID:eventID});
    state.sent.set(key,now);
    if(persistent){
      /* Store only a digest and timestamp, never the customer's form fields. */
      saved.push({key:key,at:now});
      try{window.sessionStorage.setItem(STORAGE_KEY,JSON.stringify(saved.slice(-50)));}catch(error){}
    }
  }

  loadPixel();

  /* Every Salalah WhatsApp CTA now feeds the tracked booking form first. */
  function routeDirectWhatsAppToForm(){
    const booking=document.getElementById('booking');
    const form=document.getElementById('bookingForm');
    if(!booking||!form)return;
    document.querySelectorAll('a[href*="wa.me/971562168857"]').forEach(link=>{
      if(link.dataset.salalahFormRoute==='1')return;
      link.dataset.salalahFormRoute='1';
      link.href='#booking';
      link.removeAttribute('target');
      link.addEventListener('click',function(event){
        event.preventDefault();
        booking.scrollIntoView({behavior:'smooth',block:'start'});
        const first=document.getElementById('fullName');
        window.setTimeout(()=>{
          if(!first)return;
          try{first.focus({preventScroll:true});}catch(error){first.focus();}
        },350);
      });
    });
  }

  function bindTracking(){
    const form=document.getElementById('bookingForm');
    if(!form||state.forms.has(form))return;
    state.forms.add(form);
    form.addEventListener('submit',function(){
      if(!form.checkValidity())return;
      /* Inputs use IDs rather than names, so FormData would miss their values. */
      const fields=['fullName','phone','nationality','adults','children','travelDate','pickup','payment','notes'];
      const snapshot=JSON.stringify(fields.map(id=>{
        const input=document.getElementById(id);
        return input?input.value.trim():'';
      }));
      /* Dispatch before the existing handler opens WhatsApp; retries remain usable. */
      try{trackLead(snapshot);}catch(error){/* Tracking must not block WhatsApp. */}
    },true);

  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',bindTracking,{once:true});
  }else{
    bindTracking();
  }
})();


    (() => {
      const dialog = document.getElementById('skymundo-enquiry');
      const form = document.getElementById('skymundo-enquiry-form');
      const name = document.getElementById('enquiry-name');
      const phone = document.getElementById('enquiry-phone');
      let previousFocus, previousOverflow;
      const close = () => dialog.close();
      dialog.querySelector('.enquiry-close').addEventListener('click', close);
      dialog.addEventListener('click', event => {
        const box = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) close();
      });
      dialog.addEventListener('close', () => {
        document.body.style.overflow = previousOverflow;
        if (previousFocus && previousFocus.isConnected) previousFocus.focus({preventScroll:true});
      });
      name.addEventListener('input', () => name.setCustomValidity(''));
      phone.addEventListener('input', () => phone.setCustomValidity(''));
      let submitting = false;
      form.addEventListener('submit', async event => {
        event.preventDefault();
        name.setCustomValidity(name.value.trim() ? '' : 'Please enter your name.');
        const digits = phone.value.replace(/\D/g, '');
        phone.setCustomValidity(/^[+\d\s().-]+$/.test(phone.value) && digits.length >= 8 && digits.length <= 15 ? '' : 'Please enter a valid phone number including your country code.');
        if (!form.reportValidity()) return;
        if (submitting) return;
        const status = document.getElementById('callback-status');
        const fallback = document.getElementById('callback-fallback');
        const button = form.querySelector('[type="submit"]');
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        submitting = true;
        button.disabled = true;
        button.textContent = 'Sending request…';
        status.textContent = '';
        fallback.hidden = true;
        form.setAttribute('aria-busy', 'true');
        try {
          const data = new FormData(form);
          data.set('name', name.value.trim());
          data.set('phone', phone.value.trim());
          data.set('request_type', 'Please call this customer back');
          data.set('message', 'Callback request from website');
          data.set('source', 'Skymundo Filipino Hiace callback form');
          data.set('_url', 'https://skymundo.ae/Tours/salalah-van/');
          const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST', body: JSON.stringify(Object.fromEntries(data)),
            headers: {'Content-Type': 'application/json', Accept: 'application/json'}, signal: controller.signal
          });
          const result = await response.json();
          if (!response.ok || !(result.success === true || result.success === 'true') ||
              /activat|confirm.*email|verif|invalid access key/i.test(result.message || '')) throw new Error('Request not confirmed');
          status.textContent = 'Thank you! Your callback request has been submitted. Our team will call you during working hours: Monday–Saturday, 9 AM–8 PM (UAE time).';
          if (window.smSiteTrack) window.smSiteTrack.callback();
          button.textContent = 'Request submitted';
          form.querySelectorAll('input:not([type="hidden"]), select').forEach(field => { field.disabled = true; });
        } catch (_) {
          status.textContent = 'The email service did not confirm your request. Please send your details using one of the options below, or try again. Your request is not confirmed until submission succeeds.';
          const details = 'Please call me back.\nName: ' + name.value.trim() +
            '\nPhone: ' + phone.value.trim() +
            '\nTour or service: ' + document.getElementById('enquiry-service').value;
          document.getElementById('callback-email-link').href =
            'mailto:sales@skymundo.ae?subject=' + encodeURIComponent('Skymundo — Callback Request') +
            '&body=' + encodeURIComponent(details);
          document.getElementById('callback-whatsapp-link').href =
            'https://wa.me/971562168857?text=' + encodeURIComponent(details);
          fallback.hidden = false;
          button.disabled = false;
          button.textContent = 'Request a Call Back';
        } finally {
          clearTimeout(timeout);
          submitting = false;
          form.removeAttribute('aria-busy');
        }
      });
      const openCallback = () => {
        if (dialog.open || typeof dialog.showModal !== 'function') return;
        previousFocus = document.activeElement;
        previousOverflow = document.body.style.overflow;
        const reminder = document.getElementById('bookingReminder');
        if (reminder) reminder.hidden = true;
        try { sessionStorage.setItem('salalah-booking-reminder-v1','1'); } catch (_) {}
        document.dispatchEvent(new Event('salalah:callbackopen'));
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      };
      document.getElementById('callback-launcher').addEventListener('click', openCallback);
    })();
    

/* This language switch belongs only to the Salalah landing page. */
(function () {
  'use strict';
  const translations = {"Call:": "اتصال:", "WhatsApp:": "واتساب:", "Home": "الرئيسية", "Hotel": "الفندق", "Itinerary": "برنامج الرحلة", "Package details": "تفاصيل الباقة", "Booking": "الحجز", "Contact": "تواصل معنا", "WhatsApp": "واتساب", "Check Availability": "تحقّق من التوفر", "Explore the itinerary": "استكشف برنامج الرحلة", "Salalah Weather & Oman Time": "طقس صلالة وتوقيت عُمان", "Oman time · UTC+4": "توقيت عُمان · UTC+4", "Checking weather…": "جارٍ التحقق من الطقس…", "Data:": "البيانات:", "📍 PICKUP LOCATIONS & TIMINGS": "📍 مواقع ومواعيد الانطلاق", "Please arrive 15 minutes before the scheduled pickup time.": "يرجى الحضور قبل موعد الانطلاق المحدد بـ15 دقيقة.", "⚠️ Pickup points and timings may vary slightly.": "⚠️ قد تختلف مواقع ومواعيد الانطلاق قليلاً.", "🇦🇪 Al Ain": "🇦🇪 العين", "🇦🇪 Dubai": "🇦🇪 دبي", "← Swipe to see more photos →": "← اسحب لرؤية المزيد من الصور →", "Discover your Salalah journey.": "اكتشف رحلتك إلى صلالة.", "Day 1": "اليوم الأول", "UAE to Salalah": "من الإمارات إلى صلالة", "Day 2": "اليوم الثاني", "Mughsail Beach": "شاطئ المغسيل", "Day 3": "اليوم الثالث", "Wadi Darbat": "وادي دربات", "Day 4": "اليوم الرابع", "Day 5": "اليوم الخامس", "Return to the UAE": "العودة إلى الإمارات", "Before you book": "قبل الحجز", "Clear package details, no surprises.": "تفاصيل واضحة للباقة، دون مفاجآت.", "Review the inclusions, exclusions, entry requirements and booking policies before confirming.": "راجع المشمول وغير المشمول ومتطلبات الدخول وسياسات الحجز قبل التأكيد.", "Request availability": "اطلب التحقق من التوفر", "Package inclusions": "تشمل الباقة", "Package exclusions": "لا تشمل الباقة", "Oman entry & travel documents": "الدخول إلى عُمان ووثائق السفر", "Important traveller, room & seating notes": "ملاحظات مهمة للمسافرين والغرف والمقاعد", "Confirmation, cancellation & changes": "التأكيد والإلغاء والتعديلات", "Booking request": "طلب حجز", "Chat directly on WhatsApp": "تحدث معنا مباشرة عبر واتساب", "Full name": "الاسم الكامل", "WhatsApp number": "رقم واتساب", "Select": "اختر", "Preferred travel date": "تاريخ السفر المفضل", "Pickup location": "موقع الانطلاق", "Dubai": "دبي", "Al Ain": "العين", "I confirm the details are correct and would like Skymundo to contact me about this booking request.": "أؤكد صحة البيانات وأرغب في تواصل سكاي موندو معي بشأن طلب الحجز هذا.", "Plan with confidence": "خطّط بثقة", "Frequently Asked Questions": "الأسئلة الشائعة", "With you every step ✈️🌍": "معك في كل خطوة ✈️🌍", "Contact Skymundo": "تواصل مع سكايموندو", "Email: sales@skymundo.ae": "البريد الإلكتروني: sales@skymundo.ae", "Arabic • English • Filipino": "العربية • الإنجليزية • الفلبينية", "Customer Feedback & Complaints": "ملاحظات العملاء والشكاوى", "Email: info@skymundo.ae": "البريد الإلكتروني: info@skymundo.ae", "Visit our office": "تفضل بزيارة مكتبنا", "Office No. 15, Horizon Building, Tanvi Hub Business Center, 1st Floor, Al Ittihad Road, Port Saeed, Deira, Dubai": "مكتب رقم 15، مبنى هورايزون، مركز تانفي هَب للأعمال، الطابق الأول، شارع الاتحاد، بورسعيد، ديرة، دبي", "Open in Google Maps →": "افتح في خرائط Google →", "Monday–Saturday: 9:00 AM–6:00 PM": "الاثنين–السبت: 9:00 صباحاً–6:00 مساءً", "Sunday: Closed": "الأحد: مغلق", "© 2026 Skymundo Tourism L.L.C. All rights reserved.": "© 2026 سكايموندو للسياحة ذ.م.م. جميع الحقوق محفوظة.", "Back to top ↑": "العودة إلى الأعلى ↑", "Swipe photos": "اسحب الصور", "Weather unavailable": "الطقس غير متاح", "Weather needs internet": "عرض الطقس يتطلب اتصالاً بالإنترنت", "Request Call Back": "طلب معاودة الاتصال", "Request a Call Back": "طلب معاودة الاتصال", "SKYMUNDO TOURISM": "سكايموندو للسياحة", "Leave your name and phone number. Our travel team will call you during working hours.": "اترك اسمك ورقم هاتفك وسيتصل بك فريقنا خلال ساعات العمل.", "Your name": "اسمك", "Phone number": "رقم الهاتف", "Include your country code.": "يرجى إضافة رمز الدولة.", "Tour or service of interest": "الرحلة أو الخدمة المطلوبة", "Choose a tour or service": "اختر رحلة أو خدمة", "Salalah Tour": "رحلة صلالة", "Nizwa & Muscat Tour": "رحلة نزوى ومسقط", "UAE Tours & Attractions": "جولات ومعالم الإمارات", "International Holiday Package": "باقة عطلة دولية", "Visa Assistance": "المساعدة في التأشيرة", "Flight Booking": "حجز الطيران", "Hotel Reservation": "حجز الفندق", "Umrah Package": "باقة عمرة", "Travel Insurance": "تأمين السفر", "Other Enquiry": "استفسار آخر", "Privacy Policy": "سياسة الخصوصية", "By submitting, you agree that Skymundo Tourism may contact you about this enquiry. Your callback details are sent securely to Skymundo.": "بإرسال النموذج، توافق على تواصل سكايموندو للسياحة معك بشأن هذا الاستفسار. تُرسل بيانات طلب الاتصال بأمان إلى سكايموندو.", "Send request by email": "أرسل الطلب بالبريد الإلكتروني", "or": "أو", "Send request on WhatsApp": "أرسل الطلب عبر واتساب", ". Your details will be filled in; tap Send to deliver your request. You can also": "سيتم إدراج بياناتك؛ اضغط إرسال لتسليم طلبك. يمكنك أيضاً", "call +971 56 216 8857": "الاتصال على ‎+971 56 216 8857", "Number of travellers": "عدد المسافرين", "Check Availability on WhatsApp": "تحقّق من التوفر عبر واتساب", "Exclusively organized by Skymundo Tourism L.L.C.": "تنظيم حصري من سكايموندو للسياحة ذ.م.م.", "Exclusive for Filipino Nationals Only": "حصرياً لحاملي الجنسية الفلبينية", "5 Days / 4 Nights • Toyota Hiace": "5 أيام / 4 ليالٍ • تويوتا هايس", "Salalah Like Never Before.": "صلالة كما لم تعشها من قبل.", "Small Group. More Time. Unforgettable Memories. Discover Salalah with fellow Kabayan travellers in a comfortable Toyota Hiace, with an exclusive itinerary, Intercity Hotel accommodation and breakfast.": "مجموعة صغيرة، وقت أطول وذكريات لا تُنسى. اكتشف صلالة مع مسافرين فلبينيين في تويوتا هايس مريحة، مع برنامج حصري وإقامة في فندق إنترسيتي ووجبة الإفطار.", "Package rate": "سعر الباقة", "Was 1600 AED": "السعر السابق 1600 درهم", "Now 1495 AED": "الآن 1495 درهم", "per person • triple sharing": "للشخص • غرفة ثلاثية", "Maximum 12 guests + driver • Solo travellers welcome": "12 مسافراً كحد أقصى + السائق • نرحب بالمسافرين المنفردين", "Hotel & Meals": "الفندق والوجبات", "Intercity Hotel • Breakfast Included": "فندق إنترسيتي • الإفطار مشمول", "Exclusive Small Group": "مجموعة صغيرة حصرية", "Toyota Hiace • Maximum 12 Guests": "تويوتا هايس • 12 مسافراً كحد أقصى", "Meeting point confirmed by our team": "يؤكد فريقنا نقطة الالتقاء", "Intercity Hotel": "فندق إنترسيتي", "Swipe to explore the photos. Tap any photo to enlarge.": "اسحب لاستعراض الصور. اضغط على أي صورة لتكبيرها.", "Your stay in Salalah": "إقامتك في صلالة", "A comfortable stay at Intercity Hotel.": "إقامة مريحة في فندق إنترسيتي.", "Rest and recharge after every adventure. Your package includes two hotel nights in Salalah, in a triple-sharing room, with breakfast. The other two nights are spent travelling overnight.": "استرح وجدد نشاطك بعد كل مغامرة. تشمل الباقة ليلتين في صلالة بغرفة ثلاثية مع الإفطار، أما الليلتان الأخريان فهما ضمن الرحلة البرية الليلية.", "Triple-sharing room": "غرفة ثلاثية", "Room arrangements confirmed when booking": "تُؤكد ترتيبات الغرفة عند الحجز", "Breakfast included": "الإفطار مشمول", "Start your sightseeing day refreshed": "ابدأ يومك السياحي بنشاط", "Intercity Hotel Salalah": "فندق إنترسيتي صلالة", "View the rooms, dining areas and hotel facilities": "شاهد الغرف وأماكن تناول الطعام ومرافق الفندق", "Toyota Hiace": "تويوتا هايس", "Your transportation": "وسيلة نقلك", "Your journey deserves more comfort.": "رحلتك تستحق المزيد من الراحة.", "Travel from the UAE to Salalah in a comfortable, air-conditioned Toyota Hiace. Browse the actual vehicle’s exterior, passenger seats, entrance and front cabin.": "سافر من الإمارات إلى صلالة في تويوتا هايس مريحة ومكيفة. استعرض صور المركبة من الخارج ومقاعد الركاب والمدخل والمقصورة الأمامية.", "13-seater Toyota Hiace": "تويوتا هايس 13 مقعداً", "12 travellers plus the driver": "12 مسافراً بالإضافة إلى السائق", "Round-trip transportation": "نقل ذهاباً وإياباً", "Dubai / Al Ain – Salalah – UAE": "دبي / العين – صلالة – الإمارات", "Solo travellers welcome": "نرحب بالمسافرين المنفردين", "Join fellow Kabayan travellers": "انضم إلى مسافرين فلبينيين آخرين", "Your exclusive itinerary • 5 days / 4 nights": "برنامجك الحصري • 5 أيام / 4 ليالٍ", "Discover Salalah’s coast, mountains and markets with fellow Kabayan travellers. Scenery, water flow and visibility vary with the season and weather.": "اكتشف سواحل صلالة وجبالها وأسواقها مع مسافرين فلبينيين. تتغير المناظر وتدفق المياه والرؤية بحسب الموسم والطقس.", "Dubai • Al Ain • Border formalities • Overnight journey": "دبي • العين • إجراءات الحدود • رحلة ليلية", "Night 1: Overnight travel": "الليلة الأولى: سفر ليلي", "Depart Dubai at 3:00 PM and pick up in Al Ain at 5:00 PM. Continue overnight in the Toyota Hiace, with meal, restroom and driver-rest stops along the way.": "المغادرة من دبي الساعة 3:00 عصراً ومن العين الساعة 5:00 مساءً. تستمر الرحلة ليلاً بتويوتا هايس مع توقفات للطعام ودورات المياه وراحة السائق.", "Ittin Plain, Cave & Viewpoint": "سهل وكهف ومطل إتين", "Enjoy the open landscape and rocky scenery around Ittin. The cave and surrounding viewpoints make a relaxed first outing, with time for photographs.": "استمتع بالمناظر المفتوحة والتكوينات الصخرية حول إتين. يقدم الكهف والمطلات المحيطة نزهة أولى هادئة مع وقت لالتقاط الصور.", "Al Haffa Fruit & Coconut Stop": "وقفة الفاكهة وجوز الهند في الحافة", "After the 4:15–4:45 PM transfer, browse fresh coconuts, bananas and local fruit. Pause for a refreshing taste of Salalah.": "بعد الانتقال من 4:15 إلى 4:45 مساءً، استعرض جوز الهند والموز والفاكهة المحلية واستمتع باستراحة منعشة في صلالة.", "Haffa Souq": "سوق الحافة", "Browse souvenirs and fragrant local shops, then enjoy a seaside stroll. Explore at your own pace before returning to the hotel.": "استعرض الهدايا التذكارية والمتاجر المحلية العطرة ثم استمتع بنزهة قرب البحر قبل العودة إلى الفندق.", "Arrival & a light Salalah tour": "الوصول وجولة خفيفة في صلالة", "Hotel check-in • Ittin • Coconut stop • Haffa Souq": "تسجيل الوصول • إتين • جوز الهند • سوق الحافة", "First hotel night": "الليلة الأولى في الفندق", "Arrive in the morning to noon and check in. Allow time for lunch, a shower and 2–3 hours of rest until 2:30 PM. Return to the hotel around 6:45 PM. Lunch and dinner are at your own expense.": "الوصول بين الصباح والظهر وتسجيل الدخول. وقت للغداء والاستحمام والراحة لمدة ساعتين إلى ثلاث حتى 2:30 ظهراً. العودة إلى الفندق قرابة 6:45 مساءً. الغداء والعشاء على نفقتك الخاصة.", "Walk beside the Arabian Sea and take in the sweeping shoreline. Leave time for photographs of the beach and its dramatic rocky backdrop.": "تمشَّ بجانب بحر العرب واستمتع بالشاطئ الواسع مع وقت لصور الساحل وخلفيته الصخرية المميزة.", "Marneef Cave & Blowholes": "كهف المرنيف والنوافير البحرية", "Explore the cave area and watch the waves along this striking coastline. The blowholes are a natural spectacle whose activity depends on sea conditions.": "استكشف منطقة الكهف وشاهد الأمواج على هذا الساحل المميز. يعتمد نشاط النوافير البحرية الطبيعية على حالة البحر.", "Shaat Viewpoint": "مطل شعت", "Travel the scenic Zigzag Road from 10:40 AM–12:15 PM. Enjoy sweeping mountain and coastal views, photo stops and a restaurant lunch stop. Optional viewpoint entry and lunch are paid separately.": "اسلك الطريق المتعرج من 10:40 صباحاً إلى 12:15 ظهراً. استمتع بمناظر الجبال والساحل والتصوير ووقفة الغداء. دخول المطل اختياري والغداء برسوم منفصلة.", "The west coast & Shaat": "الساحل الغربي وشعت", "Mughsail Beach • Marneef Cave • Zigzag Road • Shaat": "شاطئ المغسيل • كهف المرنيف • الطريق المتعرج • شعت", "Breakfast • Second hotel night": "الإفطار • الليلة الثانية في الفندق", "Breakfast from 7:00–7:45 AM, then drive to Mughsail from 8:00–8:50 AM. Return via the mountain road from 1:45–3:15 PM and continue to Salalah from 3:15–4:15 PM. Keep 4:15–5:30 PM flexible for photos, rest and road delays.": "الإفطار من 7:00 إلى 7:45 صباحاً، ثم الانتقال إلى المغسيل من 8:00 إلى 8:50. العودة عبر الطريق الجبلي من 1:45 إلى 3:15 ظهراً ثم إلى صلالة حتى 4:15 مساءً. الفترة حتى 5:30 مرنة للصور والراحة وتأخيرات الطريق.", "Enjoy two hours exploring the valley and its beautiful scenery. Optional kayaking or motorboat activities are paid separately and subject to local availability. Water flow and greenery vary by season.": "استمتع بساعتين لاستكشاف الوادي ومناظره الجميلة. التجديف أو القوارب الآلية اختياري برسوم منفصلة وحسب التوفر. تختلف المياه والخضرة باختلاف الموسم.", "Taqah Beach Cliff Viewpoint": "مطل منحدرات شاطئ طاقة", "After the 11:30 AM–12:15 PM drive, pause above the coast for panoramic views and photographs. Enjoy one final scenic stop before the return journey.": "بعد الانتقال من 11:30 صباحاً إلى 12:15 ظهراً، توقف فوق الساحل للاستمتاع بالإطلالة البانورامية والتصوير قبل رحلة العودة.", "The east coast & journey home": "الساحل الشرقي ورحلة العودة", "Checkout • Wadi Darbat • Taqah • UAE departure": "المغادرة من الفندق • وادي دربات • طاقة • العودة للإمارات", "Breakfast • Overnight travel": "الإفطار • سفر ليلي", "Breakfast and checkout from 7:00–8:00 AM. Drive to Wadi Darbat from 8:30–9:30 AM. After sightseeing, lunch is from 1:00–2:00 PM, followed by the return towards central Salalah from 2:00–3:00 PM. Rest and prepare from 3:00–4:45 PM. Depart for the UAE at 5:00 PM.": "الإفطار وتسجيل المغادرة من 7:00 إلى 8:00 صباحاً. الانتقال إلى وادي دربات من 8:30 إلى 9:30. بعد الجولة، الغداء من 1:00 إلى 2:00 ظهراً ثم العودة نحو وسط صلالة حتى 3:00. الراحة والاستعداد حتى 4:45، والمغادرة للإمارات الساعة 5:00 مساءً.", "Overnight journey • Border formalities • UAE arrival": "رحلة ليلية • إجراءات الحدود • الوصول للإمارات", "Al Ain • Dubai": "العين • دبي", "Estimated arrival: Al Ain 10:00 AM–2:00 PM and Dubai 12:00–4:00 PM. Arrival times depend on border formalities, traffic and road conditions.": "الوصول المتوقع: العين بين 10:00 صباحاً و2:00 ظهراً، ودبي بين 12:00 ظهراً و4:00 مساءً. يعتمد التوقيت على إجراءات الحدود وحركة المرور وظروف الطريق.", "Air-conditioned Toyota Hiace round trip from Dubai / Al Ain to Salalah.": "نقل ذهاباً وإياباً بتويوتا هايس مكيفة من دبي / العين إلى صلالة.", "Intercity Hotel accommodation in a triple-sharing room.": "إقامة بفندق إنترسيتي في غرفة ثلاثية.", "Breakfast.": "وجبة الإفطار.", "Tours and transportation as listed in the itinerary.": "الجولات والتنقلات المذكورة في البرنامج.", "UAE border fee: AED 35.": "رسوم حدود الإمارات: 35 درهماً.", "Lunch and dinner.": "الغداء والعشاء.", "Optional Shaat viewpoint entry: approximately AED 30.": "دخول مطل شعت الاختياري: نحو 30 درهماً.", "Optional Wadi Darbat kayak / motorboat: approximately AED 50.": "التجديف / القارب الآلي في وادي دربات: نحو 50 درهماً.", "Anything not listed in the inclusions.": "أي خدمة غير مذكورة ضمن المشمولات.", "Carry a passport valid for at least six months and UAE residence valid for at least three months, as specified in the itinerary.": "أحضر جواز سفر صالحاً لستة أشهر على الأقل وإقامة إماراتية صالحة لثلاثة أشهر على الأقل، وفقاً للبرنامج.", "Ask our team to check current entry requirements for your documents before booking. Immigration authorities make the final decision; border entry is not guaranteed.": "يرجى مراجعة فريقنا للتحقق من متطلبات الدخول حسب وثائقك قبل الحجز. القرار النهائي لسلطات الهجرة ولا يمكن ضمان الدخول.", "Exclusive for Filipino nationals. Maximum 12 travellers plus the driver.": "حصري لحاملي الجنسية الفلبينية. 12 مسافراً كحد أقصى بالإضافة إلى السائق.", "Two hotel nights and two nights of overnight road travel.": "ليلتان في الفندق وليلتان ضمن السفر البري.", "Confirm room arrangements and pickup meeting points with our team.": "أكد ترتيبات الغرف ونقاط الالتقاء مع فريقنا.", "Timing and scenery depend on road, border and weather conditions.": "يعتمد التوقيت والمناظر على الطريق والحدود والطقس.", "Bookings are non-refundable after confirmation, as stated in the supplied itinerary.": "الحجوزات غير قابلة للاسترداد بعد التأكيد وفقاً للبرنامج.", "In an emergency, a booking may be transferred to an eligible traveller. Contact our team to arrange the change.": "في الحالات الطارئة يمكن نقل الحجز لمسافر مؤهل. تواصل مع فريقنا لترتيب التغيير.", "An enquiry is not a confirmed booking. Please confirm availability and payment arrangements with Skymundo.": "الاستفسار ليس حجزاً مؤكداً. يرجى تأكيد التوفر وترتيبات الدفع مع سكايموندو.", "Ready for your next Kabayan adventure?": "هل أنت مستعد لمغامرتك القادمة؟", "Tell us your preferred travel date and pickup city. Complete the form, then tap Send in WhatsApp to reach our team.": "أخبرنا بتاريخ السفر المفضل ومدينة الانطلاق. أكمل النموذج ثم اضغط إرسال في واتساب للتواصل مع فريقنا.", "I understand this tour is exclusively for Filipino nationals.": "أفهم أن هذه الرحلة حصرية لحاملي الجنسية الفلبينية.", "Your enquiry opens in WhatsApp. Tap Send to deliver it. This is not a confirmed booking.": "يفتح استفسارك في واتساب. اضغط إرسال لإرساله. هذا ليس حجزاً مؤكداً.", "Is this tour only for Filipino nationals?": "هل الرحلة لحاملي الجنسية الفلبينية فقط؟", "Yes. This joining tour is exclusively for Filipino nationals, with a maximum of 12 travellers plus the driver.": "نعم، هذه الرحلة حصرية لحاملي الجنسية الفلبينية، بحد أقصى 12 مسافراً بالإضافة إلى السائق.", "Can I join alone?": "هل يمكنني الانضمام بمفردي؟", "Yes. Solo travellers are welcome. Our team will confirm triple-sharing room arrangements before booking.": "نعم، نرحب بالمسافرين المنفردين. يؤكد فريقنا ترتيبات الغرفة الثلاثية قبل الحجز.", "Which hotel is included?": "ما الفندق المشمول؟", "Intercity Hotel Salalah, with two hotel nights in a triple-sharing room and breakfast.": "فندق إنترسيتي صلالة مع ليلتين في غرفة ثلاثية ووجبة الإفطار.", "Where are the pickup locations?": "أين مواقع الانطلاق؟", "Dubai at 3:00 PM and Al Ain at 5:00 PM. Exact meeting points are confirmed by our team.": "دبي الساعة 3:00 عصراً والعين الساعة 5:00 مساءً. يؤكد فريقنا نقاط الالتقاء.", "Are meals and entrance fees included?": "هل الوجبات ورسوم الدخول مشمولة؟", "Breakfast is included. Lunch, dinner, border fees and optional attraction activities are paid separately.": "الإفطار مشمول. الغداء والعشاء ورسوم الحدود والأنشطة الاختيارية برسوم منفصلة.", "How do I reserve a seat?": "كيف أحجز مقعداً؟", "Submit the WhatsApp enquiry with your preferred date and pickup city. Our team will confirm availability and payment terms.": "أرسل استفسار واتساب مع تاريخك المفضل ومدينة الانطلاق. يؤكد فريقنا التوفر وشروط الدفع.", "Can I pay using Tabby or Tamara?": "هل يمكن الدفع بتابي أو تمارا؟", "Yes, subject to provider approval and applicable charges. Ask our team to confirm your payment options.": "نعم، وفق موافقة مزود الخدمة والرسوم المطبقة. اسأل فريقنا لتأكيد خيارات الدفع.", "Helpful answers before your Kabayan adventure.": "إجابات مفيدة قبل مغامرتك القادمة.", "Book now. Pay your way.": "احجز الآن وادفع بطريقتك.", "Tabby • Tamara • Cards • Payment link • Bank transfer • Cash at our office": "تابي • تمارا • بطاقات • رابط دفع • تحويل بنكي • نقداً في المكتب", "Installments are subject to provider approval and applicable charges.": "الأقساط تخضع لموافقة مزود الخدمة والرسوم المطبقة."};
  let language = 'en';
  const textState = new WeakMap();
  const attributeState = new WeakMap();
  const toggle = document.getElementById('salalahLanguageToggle');
  const ignored = 'script,style,noscript,#salalahLanguageToggle';
  const weatherLabels = {
    'Clear sky':'سماء صافية','Mostly clear':'صافي غالباً','Partly cloudy':'غائم جزئياً',
    'Cloudy':'غائم','Rain':'أمطار','Light rain':'أمطار خفيفة','Heavy rain':'أمطار غزيرة',
    'Rain showers':'زخات مطر','Light showers':'زخات خفيفة','Fog':'ضباب','Salalah':'صلالة'
  };
  function arabic(text) {
    if (Object.prototype.hasOwnProperty.call(translations, text)) return translations[text];
    const weather = text.match(/^(-?\d+°C · )(.+)$/);
    if (weather && weatherLabels[weather[2]]) return weather[1] + weatherLabels[weather[2]];
    let match = text.match(/^Photo (\d+) of (\d+)$/);
    if (match) return 'الصورة ' + match[1] + ' من ' + match[2];
    match = text.match(/^(Previous|Next) (.+) photo$/);
    if (match) return (match[1] === 'Previous' ? 'الصورة السابقة: ' : 'الصورة التالية: ') + (translations[match[2]] || match[2]);
    match = text.match(/^(.+) photo carousel$/);
    if (match) return 'معرض صور ' + (translations[match[1]] || match[1]);
    match = text.match(/^Swipe or use the arrow keys to view (.+) photos$/);
    if (match) return 'اسحب أو استخدم مفاتيح الأسهم لعرض صور ' + (translations[match[1]] || match[1]);
    return text;
  }
  // Preserve submitted values while translating the labels of select options.
  document.querySelectorAll('#bookingForm option:not([value])').forEach(option => {
    option.value = option.textContent.trim();
  });
  function updateText(node) {
    if (!node.parentElement || node.parentElement.closest(ignored)) return;
    let state = textState.get(node);
    if (!state || node.data !== state.rendered) state = {english: node.data, rendered: node.data};
    const text = state.english.trim();
    if (!text) return;
    const result = language === 'ar' ? state.english.replace(text, arabic(text)) : state.english;
    if (node.data !== result) node.data = result;
    state.rendered = result;
    textState.set(node, state);
  }
  function translatePage() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) updateText(walker.currentNode);
    document.querySelectorAll('[placeholder],[aria-label],optgroup[label]').forEach(element => {
      if (element.closest(ignored)) return;
      let states = attributeState.get(element);
      if (!states) {states = {}; attributeState.set(element, states);}
      ['placeholder','aria-label','label'].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        const value = element.getAttribute(attribute);
        let state = states[attribute];
        if (!state || value !== state.rendered) state = {english:value,rendered:value};
        const result = language === 'ar' ? arabic(state.english) : state.english;
        if (value !== result) element.setAttribute(attribute,result);
        state.rendered=result; states[attribute]=state;
      });
    });
  }
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    toggle.textContent = next === 'ar' ? 'English' : 'العربية';
    toggle.lang = next === 'ar' ? 'en' : 'ar';
    toggle.setAttribute('aria-label',next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    translatePage();
    document.dispatchEvent(new CustomEvent('salalah:languagechange',{detail:{language:next}}));
  }
  toggle.addEventListener('click',() => setLanguage(language === 'en' ? 'ar' : 'en'));
  const observer = new MutationObserver(records => {
    if (records.every(record => record.target.parentElement?.closest('#oman-clock,#salalahLanguageToggle'))) return;
    translatePage();
  });
  setLanguage('en');
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
})();

