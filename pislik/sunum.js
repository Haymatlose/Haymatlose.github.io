const reverse = document.querySelector('#reverse');
const state = document.querySelector('#state');
const answer = document.querySelector('#answer');
let revolution = false;
reverse.addEventListener('click', () => {
  revolution = !revolution;
  reverse.setAttribute('aria-pressed', String(revolution));
  reverse.firstChild.textContent = revolution ? 'Normal sıraya dön ' : 'Devrim’i başlat ';
  state.textContent = revolution ? 'Devrim' : 'Normal sıra';
  answer.textContent = revolution ? 'Soytarı Devrim’i ilan etti! Şimdi küçük kartlar güçlü.' : 'Büyük kartlar yeniden güçlü. Bir kart seç.';
});
for (const card of document.querySelectorAll('[data-rank]')) {
  card.addEventListener('click', () => {
    const low = Number(card.dataset.rank) < 9;
    answer.textContent = revolution
      ? (low ? 'Doğru! Devrim’de 7, yerdeki 9’un üstüne oynanır.' : 'Devrim’de 9 veya daha küçük bir değer gerekir. 7’yi dene.')
      : (low ? 'Normal sırada 9 veya daha büyük bir değer gerekir. Kızı dene.' : 'Doğru! Kız, 9’dan büyük. Şimdi Devrim’i başlatıp tekrar dene.');
  });
}
const clipDialog = document.querySelector('#playclip');
const clip = document.querySelector('#clip');
document.querySelector('#watch').addEventListener('click', () => {
  clipDialog.showModal();
  clip.play().catch(() => {});
});
document.querySelector('#dismiss').addEventListener('click', () => clipDialog.close());
clipDialog.addEventListener('close', () => clip.pause());
