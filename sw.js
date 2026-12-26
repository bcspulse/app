var C = 'examPulse-v129';
var H = 'ep-heavy-v1'; // change only when an OCR/PDF file itself changes
var HEAVY = ['./pdf_min.js', './pdf_worker_min.js', './tesseract.min.js', './worker.min.js', './tesseract-core-simd.wasm.js', './tesseract-core.wasm.js', './ben.traineddata', './eng.traineddata'];
function warm() { return caches.open(H).then(function (c) { return Promise.all(HEAVY.map(function (u) { return c.match(u).then(function (m) { return m || c.add(u).catch(function () {}); }); })); }); }
var CORE = ['./khata.html','./science/ghori.html','./science/manosik.html','./science/chitro.html','./science/calendar.html','./science/index.html','./science/jantrik.html','./science/physiology.html','./science/heart-3d.html','./science/anatomy-3d.html','./science/app.js','./science/models.js','./science/models4.js','./science/motor.js','./science/heart.js','./science/more.js','./science/more2.js','./science/more3.js','./science/models2.js','./science/models3.js','./ict/three.min.js','./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './book.html', './jobs.html', './map.html', './news.html', './backup.html', './library.html'];

var MUST = ['./', './journey.html', './journey-data.js', './world.html', './world-data.js', './cardquiz.js', './bdmap.js', './worldmap.js', './map/mcq-data.js', './tala.js', './bk.js', './index.html', './js/app-01.js', './js/app-02.js', './js/app-03.js', './js/app-04.js', './js/app-05.js', './js/app-06.js', './js/app-07.js', './js/app-08.js', './js/app-09.js', './js/app-10.js', './js/app-11.js', './js/app-12.js', './js/app-13.js', './js/header.js', './js/cert.js', './notice.js', './js/qr.js'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) { function req(u) { return new Request(u, { cache: 'reload' }); }
    return c.addAll(MUST.map(req)).then(function () {
      return Promise.all(CORE.filter(function (u) { return MUST.indexOf(u) < 0; }).map(function (u) {
        return c.add(req(u)).catch(function () {
          // নতুন কপি না পেলে পুরনো ক্যাশের কপি রাখা হয়
          return caches.match(u).then(function (old) { return old && c.put(u, old); });
        });
      }));
    }); }));
});

// move already-downloaded OCR/PDF files out of old versioned caches before they are deleted
function keepHeavy() {
  return caches.open(H).then(function (h) {
    return Promise.all(HEAVY.map(function (u) {
      return h.match(u).then(function (m) { return m || caches.match(u).then(function (old) { return old && h.put(u, old); }); });
    }));
  }).catch(function () {});
}
function isHeavy(url) { return HEAVY.some(function (u) { return new URL(u, location).href === url; }); }

self.addEventListener('activate', function (e) {
  e.waitUntil(
    keepHeavy().then(function () { return caches.keys(); }).then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('examPulse-') === 0 && k !== C; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (isHeavy(req.url)) {
    e.respondWith(caches.open(H).then(function (c) {
      return c.match(req).then(function (m) {
        return m || fetch(req).then(function (r) { if (r.status === 200) c.put(req, r.clone()).catch(function () {}); return r; });
      });
    }));
    return;
  }
  function offline() {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>অফলাইন: এই পেজটি এখনো সেভ হয়নি। ইন্টারনেট চালু করে আবার খুলুন।</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
  function fromCache() {
    return caches.match(req, { ignoreSearch: /\/news\.html$/.test(new URL(req.url).pathname) }).then(function (m) {
      if (m || req.mode !== 'navigate') return m || null;
      var p = new URL(req.url).pathname, root = new URL('./', location).pathname;
      return p === root || p === root + 'index.html' ? caches.match('./index.html') : offline();
    });
  }
  var net = fetch(req).then(function (r) {
    if (r && r.status === 200) { var k = r.clone(); caches.open(C).then(function (c) { return c.put(req, k); }).catch(function () {}); }
    return r;
  });
  var slow = new Promise(function (res) {
    setTimeout(function () { fromCache().then(function (m) { if (m) res(m); }); }, 4000);
  });
  e.respondWith(
    Promise.race([net, slow]).catch(function () {
      return fromCache().then(function (m) { return m || Response.error(); });
    })
  );
});

/* ---- background reminder (periodic sync) + notification click ---- */
var META = 'ep-meta';
function readMeta() {
  return caches.open(META).then(function (c) { return c.match('cfg'); }).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; });
}
function writeMeta(o) {
  return caches.open(META).then(function (c) { return c.put('cfg', new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } })); });
}
function today() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }

self.addEventListener('message', function (e) {
  var d = e.data;
  if (!d) return;
  if (d.t === 'warm') { e.waitUntil(warm()); return; }
  if (d.t === 'tkn') { e.waitUntil(readMeta().then(function (m) { m = m || {}; m.tk = d.n || 0; return writeMeta(m); })); return; }
  if (d.t !== 'cfg') return;
  e.waitUntil(readMeta().then(function (old) { d.sent = old && old.sent ? old.sent : ''; d.tk = old && old.tk ? old.tk : 0; return writeMeta(d); }));
});

self.addEventListener('periodicsync', function (e) {
  if (e.tag !== 'ep-remind') return;
  e.waitUntil(readMeta().then(function (m) {
    if (!m || !m.on || !m.rt) return;
    var n = new Date(), hm = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2), t = today();
    if (hm < m.rt || m.sent === t) return;
    var done = m.last === t, left = Math.round((new Date(m.exd + 'T00:00') - new Date(t + 'T00:00')) / 864e5);
    m.sent = t;
    return writeMeta(m).then(function () {
      return self.registration.showNotification('ExamPulse', {
        body: (done ? '✅ আজকের exam done! ' : '📝 আজ এখনো exam দাওনি। ') + (left >= 0 ? (m.exl || 'Exam') + '-এ বাকি ' + left + ' দিন' : '') + (m.tk ? ' · 📋 ' + m.tk + 'টা task বাকি' : '') + (m.bm ? ' · 📚 ' + m.bm + ' page বাকি' : '') + (m.rv ? ' · 🔁 ' + m.rv + 'টা revision' : ''),
        icon: './icon-192.png', badge: './icon-192.png', tag: 'ep-daily'
      });
    });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cl) {
    for (var i = 0; i < cl.length; i++) { if ('focus' in cl[i]) return cl[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
