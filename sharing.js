(() => {
  const en = 'en-copy', ur = 'ur-copy';
  function label(a, b) {
    return '<span class="'+en+'" lang="en">'+a+'</span><span class="'+ur+'" lang="ur">'+b+'</span>';
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'share-dialog';
  dialog.setAttribute('aria-labelledby', 'share-title');
  dialog.innerHTML = '<h2 id="share-title">'+label('Share this topic','موضوع شیئر کیجیے')+'</h2><div class="share-links"></div><input type="url" readonly><p role="status"></p><form method="dialog"><button>'+label('Close','بند کیجیے')+'</button></form>';
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const links = dialog.querySelector('.share-links');
  const status = dialog.querySelector('[role="status"]');
  function button(a, b, fn) {
    const el = document.createElement('button');
    el.type = 'button';
    el.innerHTML = label(a,b);
    el.addEventListener('click',fn);
    return el;
  }
  function shareButton(action) {
    const control = button('Share','شیئر کیجیے',action);
    const icon = '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>';
    control.innerHTML = icon + '<span class="share-accessible-label" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap">' + control.innerHTML + '</span>';
    return control;
  }
  function launch(id, heading) {
    const url = new URL(location.pathname, location.origin);
    url.hash = id;
    const isUrdu = document.documentElement.lang === 'ur';
    const title = (heading.querySelector(isUrdu ? '.ur-copy' : '.en-copy') || heading).textContent.trim();
    const address = encodeURIComponent(url.href);
    input.value = url.href;
    input.setAttribute('aria-label',isUrdu ? 'موضوع کا لنک' : 'Topic link');
    status.textContent = '';
    links.replaceChildren();
    const targets = [
      ['WhatsApp','واٹس ایپ','https://wa.me/?text='+encodeURIComponent(title+' '+url.href)],
      ['Facebook','فیس بک','https://www.facebook.com/sharer/sharer.php?u='+address],
      ['X','ایکس','https://x.com/intent/post?text='+encodeURIComponent(title)+'&url='+address],
      ['Email','ای میل','mailto:?subject='+encodeURIComponent(title)+'&body='+address]
    ];
    for (const [english, urdu, href] of targets) {
      const link = document.createElement('a');
      link.href = href;
      if (href.startsWith('https:')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      link.innerHTML = label(english,urdu);
      links.append(link);
    }
    async function copy(forInstagram = false) {
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = forInstagram
          ? (isUrdu ? 'لنک کاپی ہو گیا۔ اسے انسٹاگرام میں پیسٹ کیجیے۔' : 'Link copied. Paste it into Instagram.')
          : (isUrdu ? 'لنک کاپی ہو گیا۔' : 'Link copied.');
      } catch {
        input.focus();
        input.select();
        status.textContent = isUrdu ? 'منتخب لنک کاپی کیجیے۔' : 'Copy the selected link.';
      }
    }
    links.append(button('Copy link','لنک کاپی کیجیے',() => copy()));
    links.append(button('Instagram','انسٹاگرام',() => copy(true)));
    if (navigator.share) links.append(button('More apps','مزید ایپس',async () => {
      try { await navigator.share({title,url:url.href}); }
      catch (error) { if (error.name !== 'AbortError') await copy(); }
    }));
    dialog.showModal();
  }
  const topics = document.querySelectorAll('details.topic[id], details.lesson, .imam-card[id], [data-share-page]');
  for (const topic of topics) {
    const heading = topic.querySelector('summary, h2, h1');
    if (heading) topic.append(shareButton(() => launch(topic.id,heading)));
  }
  const mobile = document.querySelector('.mobile-lesson-heading');
  if (mobile) mobile.append(shareButton(() => {
    const id = location.hash.slice(1);
    const heading = mobile.querySelector('h1');
    if (id) launch(id,heading);
  }));
  function openSubject() {
    const subject = document.getElementById(location.hash.slice(1));
    if (subject?.matches('details.topic')) {
      subject.open = true;
      subject.scrollIntoView({block:'start'});
    }
  }
  openSubject();
  addEventListener('hashchange',openSubject);
})();
