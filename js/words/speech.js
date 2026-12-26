/** Reading aloud with the speech synthesis of the browser. */

/** Can this browser speak? */
const TTS = 'speechSynthesis' in window;

/** Best voice per language. Voices stored on the device are preferred, they work offline. */
let voice = {};

/** Chooses the voices again; browsers load the list late. */
const voices = () => {
  if (!TTS) return;
  for (const l of ['de', 'uk', 'en']) {
    const v = speechSynthesis.getVoices().filter((x) => x.lang.toLowerCase().startsWith(l));
    voice[l] = v.find((x) => x.localService) || v[0];
  }
};
if (TTS) {
  voices();
  speechSynthesis.addEventListener?.('voiceschanged', voices);
}

/**
 * Speaks a text. With end the text is queued and end() runs afterwards, otherwise it interrupts what is being said.
 */
function speak(text, slow, lang = 'de', end) {
  if (!TTS) {
    end && end();
    return;
  }
  if (!end) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = { de: 'de-DE', uk: 'uk-UA', en: 'en-GB' }[lang];
  if (voice[lang]) u.voice = voice[lang];
  u.rate = slow ? 0.55 : 0.92;
  if (end) u.onend = u.onerror = () => end();
  speechSynthesis.speak(u);
}

/** Loudspeaker button. Holding it down speaks slowly (see js/words/actions.js). */
function sayBtn(id) {
  return TTS
    ? `<button class="ico say-b" data-act="say" data-w="${esc(id)}" aria-label="${t('Послухати')}">${ic('vol')}</button>`
    : '';
}
