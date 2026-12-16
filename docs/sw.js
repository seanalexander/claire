// Newest version when online, the saved copy when not.
const CACHE = 'catch-my-friends-images';
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([
  "./",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "images/bluey/bluey.webp",
  "images/bluey/bingo.webp",
  "images/bluey/bandit.webp",
  "images/bluey/chilli.webp",
  "images/bluey/muffin.webp",
  "images/bluey/socks.webp",
  "images/bluey/rusty.webp",
  "images/bluey/lucky.webp",
  "images/bluey/indy.webp",
  "images/bluey/snickers.webp",
  "images/bluey/coco.webp",
  "images/bluey/honey.webp",
  "images/bluey/winton.webp",
  "images/bluey/jack.webp",
  "images/bluey/alfie.webp",
  "images/bluey/aunt-trixie.webp",
  "images/bluey/aunty-brandy.webp",
  "images/bluey/bentley.webp",
  "images/bluey/bob-bilby.webp",
  "images/bluey/buddy.webp",
  "images/bluey/chattermax.webp",
  "images/bluey/chloe.webp",
  "images/bluey/doreen.webp",
  "images/bluey/dougie.webp",
  "images/bluey/frisky.webp",
  "images/bluey/grandpa-bob.webp",
  "images/bluey/janelle.webp",
  "images/bluey/jean-luc.webp",
  "images/bluey/judo.webp",
  "images/bluey/lila.webp",
  "images/bluey/luckys-dad.webp",
  "images/bluey/mackenzie.webp",
  "images/bluey/missy.webp",
  "images/bluey/mrs-retriever.webp",
  "images/bluey/nana.webp",
  "images/bluey/pom-pom.webp",
  "images/bluey/the-terriers.webp",
  "images/bluey/uncle-rad.webp",
  "images/bluey/uncle-stripe.webp",
  "images/bluey/wendy.webp",
  "images/bluey/winnie.webp",
  "images/peppa/peppa-pig.webp",
  "images/peppa/george-pig.webp",
  "images/peppa/mummy-pig.webp",
  "images/peppa/daddy-pig.webp",
  "images/peppa/suzy-sheep.webp",
  "images/peppa/rebecca-rabbit.webp",
  "images/peppa/danny-dog.webp",
  "images/peppa/candy-cat.webp",
  "images/peppa/pedro-pony.webp",
  "images/peppa/zoe-zebra.webp",
  "images/peppa/emily-elephant.webp",
  "images/peppa/freddy-fox.webp",
  "images/peppa/evie-pig.webp",
  "images/peppa/gerald-giraffe.webp",
  "images/peppa/grandpa-pig.webp",
  "images/peppa/granny-pig.webp",
  "images/peppa/mandy-mouse.webp",
  "images/peppa/molly-mole.webp",
  "images/guppies/molly.webp",
  "images/guppies/gil.webp",
  "images/guppies/goby.webp",
  "images/guppies/deema.webp",
  "images/guppies/oona.webp",
  "images/guppies/nonny.webp",
  "images/guppies/zooli.webp",
  "images/guppies/bubble-puppy.webp"
])));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
    }
    return response;
  }).catch(() => caches.match(e.request)));
});
