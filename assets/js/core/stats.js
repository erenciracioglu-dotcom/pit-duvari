// GoatCounter ziyaret sayacı (çerezsiz). Uygulama # ile gezindiği için sayfa görüntülemelerini
// yönlendirici sayar; index.html'de sayacın kendi açılış sayımı kapalı (no_onload).
// Profil aktarım bağlantıları (#profil=...) buraya hiç gelmez, profil kodu dışarı gitmez.
const queue = [];
let last = '';
let timer = 0;

function flush() {
  const gc = window.goatcounter;
  if (!gc || typeof gc.count !== 'function') return false;
  while (queue.length) gc.count(queue.shift());
  return true;
}

// Panelde sayfa sayısı şişmesin diye her görüntüleme bölümüne göre sayılır:
// #yaris/2026/22/hikaye -> /pit-duvari/#yaris. Başlık da bölümün adıdır.
export function countView(key, params = [], title = key) {
  const full = [key, ...params].join('/');
  if (full === last) return; // aynı sayfanın yeniden çizimi (ör. spoiler açma) sayılmaz
  last = full;
  queue.push({ path: location.pathname + '#' + key, title: title + ' · Pit Duvarı' });
  if (flush() || timer) return;
  // count.js async yükleniyor; hazır olana kadar bekle (engelleyici varsa 30 sn sonra vazgeç)
  let tries = 0;
  timer = setInterval(() => {
    if (flush() || ++tries > 150) { clearInterval(timer); timer = 0; queue.length = 0; }
  }, 200);
}
