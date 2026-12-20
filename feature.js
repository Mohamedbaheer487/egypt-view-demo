/* Egypt View - plan your night. Each lighting mood shows a REAL photo of the venue lit that way (purple entrance, blue florals, pink stage,
   white decor), with a slow cinematic crossfade. Pick the event, guests and date, and book a hall visit. */
window.FEATURE = (() => {
 const M = [
  { id: 'purple', img: 'media/g1.jpg', c: '#a05ad8', ar: 'بنفسجي', en: 'Purple', dAr: 'دخلة بالأقواس المنورة', dEn: 'The glowing arch entrance' },
  { id: 'blue', img: 'media/g5.jpg', c: '#4d7ff2', ar: 'أزرق', en: 'Blue', dAr: 'أعمدة ورد أبيض في ضوء أزرق', dEn: 'White floral columns in blue light' },
  { id: 'pink', img: 'media/g6.jpg', c: '#f0479b', ar: 'بينك', en: 'Pink', dAr: 'ممر ونخل في ضوء بينك', dEn: 'Runway and palms in pink' },
  { id: 'white', img: 'media/g7.jpg', c: '#f3efe6', ar: 'أبيض', en: 'White', dAr: 'ديكور أبيض كلاسيك', dEn: 'Classic all-white decor' }
 ];
 const E = [{ id: 'wedding', ar: 'فرح', en: 'Wedding' }, { id: 'katb', ar: 'كتب كتاب', en: 'Katb El-Ketab' }, { id: 'engage', ar: 'خطوبة', en: 'Engagement' }, { id: 'event', ar: 'تخرج / حفلة', en: 'Graduation / party' }];
 const st = { mood: 'purple', ev: 'wedding', guests: 300 };
 const L = {
  ar: { kick: 'خطط ليلتك', title: 'اختاروا لون الليلة، <em>وشوفوا القاعة بجد.</em>', sub: 'دي صور حقيقية من إيجيبت فيو بكل إضاءة. اختاروا اللي يشبهكم، وحددوا المناسبة والعدد والتاريخ.', light: 'الإضاءة', ev: 'المناسبة', guests: 'عدد الضيوف', date: 'التاريخ المبدئي', name: 'الاسم', phone: 'واتساب', book: 'احجز زيارة للقاعة', need: 'اكتب اسمك ورقمك', ok: 'وصلنا الطلب! رقم الطلب', wa: 'كمّل على واتساب', real: 'صورة حقيقية من القاعة', hall: 'القاعة المقترحة', main: 'القاعة الكبيرة', small: 'القاعة الصغيرة', tent: 'الخيمة أو القاعة الكبيرة' },
  en: { kick: 'Plan your night', title: 'Pick the colour of your night, <em>and see the real hall.</em>', sub: 'These are real photos of Egypt View in each lighting. Choose the one that feels like you, then set the event, guests and date.', light: 'Lighting', ev: 'Event', guests: 'Guests', date: 'Preferred date', name: 'Name', phone: 'WhatsApp', book: 'Book a hall visit', need: 'Add your name and number', ok: 'Request received! Ref.', wa: 'Continue on WhatsApp', real: 'Real photo of the venue', hall: 'Suggested hall', main: 'Main hall', small: 'Small hall', tent: 'Tent or main hall' }
 };
 const hallFor = () => st.guests <= 180 ? 'small' : st.ev === 'event' ? 'tent' : 'main';
 function show(ctx) {
  const m = M.find(x => x.id === st.mood), l = L[ctx.lang];
  ctx.$$('.pn-img').forEach(i => i.classList.toggle('on', i.dataset.m === st.mood));
  ctx.$('#pnCap').innerHTML = `<i style="background:${m.c}"></i><b>${ctx.nm(m)}</b><span>${ctx.lang === 'ar' ? m.dAr : m.dEn}</span>`;
  ctx.$$('[data-m]').forEach(b => b.tagName === 'BUTTON' && b.classList.toggle('on', b.dataset.m === st.mood));
  ctx.$$('[data-e]').forEach(b => b.classList.toggle('on', b.dataset.e === st.ev));
  ctx.$('#pnG').textContent = st.guests; ctx.$('#pnHall').textContent = l[hallFor()];
  ctx.$('.pn-stage').style.setProperty('--glow', m.c);
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat pn-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="pn"><div class="pn-stage">${M.map(m => `<img class="pn-img" data-m="${m.id}" src="${m.img}" alt="">`).join('')}<div class="pn-cap" id="pnCap"></div><span class="pn-real">${l.real}</span></div>
   <div class="pn-side"><p class="pn-l">${l.light}</p><div class="pn-m">${M.map(m => `<button type="button" data-m="${m.id}"><img src="${m.img}" alt=""><span><i style="background:${m.c}"></i>${ctx.nm(m)}</span></button>`).join('')}</div>
    <p class="pn-l">${l.ev}</p><div class="pn-e">${E.map(e => `<button type="button" data-e="${e.id}">${ctx.nm(e)}</button>`).join('')}</div>
    <p class="pn-l">${l.guests} · <b id="pnG"></b></p><input type="range" id="pnR" min="50" max="800" step="10" value="${st.guests}">
    <p class="pn-hall">${l.hall}: <b id="pnHall"></b></p>
    <div class="pn-2"><label><span>${l.date}</span><input id="pnDate" type="date" value="${ctx.DB.off(60)}" min="${ctx.DB.off(7)}"></label><label><span>${l.name}</span><input id="pnName" autocomplete="name"></label></div>
    <label><span>${l.phone}</span><input id="pnPhone" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri wide" id="pnBook">${l.book}</button><p class="err" id="pnErr" hidden>${l.need}</p><div class="pn-ok" id="pnOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; show(ctx);
   ctx.$$('button[data-m]').forEach(b => b.onclick = () => { st.mood = b.dataset.m; show(ctx); });
   ctx.$$('[data-e]').forEach(b => b.onclick = () => { st.ev = b.dataset.e; show(ctx); });
   $('#pnR').oninput = e => { st.guests = +e.target.value; show(ctx); };
   $('#pnBook').onclick = () => {
    const l = L[ctx.lang], n = $('#pnName').value.trim(), ph = $('#pnPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#pnErr').hidden = false; return; }
    $('#pnErr').hidden = true;
    const hall = hallFor() === 'tent' ? 'tent' : hallFor();
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.ev], date: $('#pnDate').value || ctx.DB.off(60), guests: st.guests, hall, mood: st.mood, status: 'new', source: 'website', notes: 'Wants a hall visit' });
    const m = M.find(x => x.id === st.mood), e = E.find(x => x.id === st.ev);
    $('#pnOk').hidden = false; $('#pnOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Egypt View ${it.id}: ${e.en}, ${st.guests} guests, ${it.date}, ${m.en} lighting. I would like to visit the hall. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
