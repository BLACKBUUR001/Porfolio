/* ═════════ Blackbuur v3 · script commun des pages ═════════
   Injecte le logo (lion), l'en-tête, le menu et le pied de page,
   puis anime boutons, apparitions et compteurs. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  window.$ = $; window.$$ = $$;

  /* ───────── logo : 5 tracés du lion (contour, B, crinière, yeux) ───────── */
  const LP = ["M268.46,90.72c0,11.09-5.3,23.41-17.19,39.95-.06.08-.12.17-.18.26-2.76,3.69-6.34,7.95-10.93,12.99-.02.02-.03.04-.05.05-1.75,1.91-3.41,3.68-5.07,5.42-1.73,1.81-3.33,3.46-4.89,5.05-3.67,3.71-7.38,7.38-11.02,10.92-.77.75-1.54,1.5-2.33,2.25-2.09,2.01-4.87,4.67-7.84,7.44-2.31,2.19-4.74,4.46-7.22,6.76-.15.13-.29.27-.44.41,5.99,3.53,11.39,7.8,16.13,12.78.04.04.08.09.13.13,7.41,7.94,12.88,16.41,16.25,25.17,2.86,7.4,4.33,15.23,4.33,23.24,0,5.01-.88,10.4-2.71,16.47-.12.4-.25.78-.39,1.14l-.74,1.99c-1.7,7.06-5.96,14.5-13.29,23.29-.35.41-.7.8-1.07,1.18-.35.36-1.26,1.58-1.87,2.38l-.12.15c-7.88,10.62-22.41,22.37-45.7,36.97-16.97,10.72-29.4,17.78-39.11,22.23-.12.05-.24.1-.36.16-2.21.95-4.21,1.96-6.34,3.02l-.23.12c-11.74,6.09-22.65,9.05-33.32,9.05s-19.91-3.12-28.05-9.26c-16.73-11.62-20.25-26.11-20.25-36.25v-1.89c0-.75.05-1.51.13-2.25.89-7.31,2.58-13.05,5.15-17.54,3.29-5.73,8.16-9.66,13.85-11.33-.31-.22-.61-.45-.9-.7l-.52-.43c-2.47-2.04-5.26-4.35-7.98-7.1-6.72-6.84-12.26-14.01-16.56-21.39-4.99-.73-9.57-3.64-12.29-8.22-4.15-6.98-8.37-14.74-11.13-24.14-1.41-4.82-2.35-9.89-2.9-15.52,0-.02,0-.04,0-.06-.16-1.75-.27-3.47-.32-5.17-.48-.24-.95-.5-1.41-.78-4.89-3.02-7.93-8.27-8.14-13.98,0-.15-.02-.32-.02-.5-.47-10.67,2.16-24.16,6.55-34.27-4.39-2.74-7.4-7.38-7.97-12.73-.79-7.33,3.19-14.35,9.89-17.43,9.61-4.43,13.98-7.7,17.93-14.88-3.79-6.84-6.01-13.09-8.45-20.45-1.89-5.7-.66-11.98,3.24-16.55,1.44-1.69,3.09-3.33,4.83-4.9-.53-1.57-.83-3.25-.88-4.98-.22-7.74,4.77-14.67,12.18-16.92,4.03-1.23,7.8-2.19,11.4-2.93-.31-2.68,0-5.44.98-8.07,2.38-6.32,8.25-10.66,14.99-11.08,2.15-.14,4.34-.21,6.5-.21,10.71,0,21.42,1.7,31.61,4.99,2.17-4.02,4.05-8.38,5.6-13.03,1.8-5.39,6.16-9.54,11.63-11.08,1.53-.43,3.1-.64,4.65-.64,3.99,0,7.92,1.39,11.05,4.02,3.8,3.2,4.95,6.3,7.73,13.8.28.76.66,1.78.82,2.17.6,1.37,1.45,3,2.41,4.7,9.96-3.23,20.25-4.9,30.39-4.9,2.99,0,5.98.15,8.91.44,7.22.72,13.21,5.89,14.96,12.93.51,2.04.63,4.11.4,6.11,18.86.46,35.02,6.02,48.04,16.53.1.08.19.15.29.24,14.27,12.05,17.27,25.5,17.27,34.67Z","M182.31,247.02c-.04.08-1.27,1.62-1.82,2.23-.6.63-1.18,1.21-1.75,1.81-.05.05-.1.09-.15.13-1.54,1.16-8.33,8.73-11.09,10.7l-1.97,1.58s-.04.03-.06.05c-3.27,2.98-6.81,6.05-10.66,9.24-1.57,1.28-3.2,2.6-4.87,3.94-6.77,5.39-14.35,11.08-22.75,17.11-1.96,1.47-3.9,2.87-5.82,4.23-12.83,9.03-24.6,15.56-35.77,20.08-.76.31-1.64-.1-1.85-.88,0,0,0-.01,0-.02-.04-.14-.04-.29-.02-.44l.36-3.33c0-.06,0-.12,0-.18-.04-5.13-3.22-9.1-9.17-12.28-2-1.18-3.59-1.59-4.79-1.59-4.37,0-7.16,4.76-8.37,14.69,0,.06-.01.12-.01.18v1.89c0,8.79,4.4,16.35,13.17,22.34,5.18,4,11.17,5.99,17.96,5.99,7.97,0,16.35-2.41,25.53-7.18,2.41-1.2,4.79-2.41,7.58-3.61,9.58-4.38,21.94-11.56,37.11-21.14,20.37-12.76,34.31-23.55,41.1-32.72,1.19-1.57,2.38-3.17,3.55-4.35.03-.03.05-.05.07-.08,5.92-7.1,9.11-12.64,9.93-17.02.01-.07.03-.14.06-.21l1.13-3.03s.02-.06.03-.09c1.19-3.98,1.98-7.96,1.98-11.53,0-5.9-1.05-11.56-3.18-17.07-2.6-6.75-6.83-13.25-12.78-19.63-5.57-5.84-12.37-10.45-20.17-13.69-2.19-.93-4.48-1.73-6.85-2.42-1.84-.56-3.76-1.05-5.7-1.45-1.59-.39-2.39-.8-2.39-1.18s.36-1.11,1.06-1.51c.09-.05.18-.11.26-.18,1.84-1.65,3.62-3.26,5.39-4.84,2.23-2.04,4.4-4,6.52-5.94,2.39-2.17,4.69-4.31,6.94-6.4,2.46-2.27,4.83-4.48,7.12-6.65,2.72-2.54,5.3-5,7.76-7.37.76-.72,1.49-1.44,2.23-2.15,3.9-3.78,7.49-7.35,10.76-10.67,1.65-1.67,3.2-3.28,4.67-4.83,1.73-1.8,3.34-3.53,4.85-5.18,4.11-4.52,7.41-8.42,9.87-11.72,9.17-12.76,13.97-22.73,13.97-29.93,0-7.97-3.59-15.15-11.17-21.55-10.16-8.2-23-12.57-38.87-12.74-.35-.02-.68-.02-1.03-.02-4,0-8.38.41-12.78.8-3.9.42-7.81.99-11.75,1.65-.41.07-.77.32-.98.68l-14.8,25.6-4.45,7.17s-.03.06-.05.09c-11.28,21.34-23.26,45.4-33.18,67.36-1.45,3.22-2.87,6.4-4.25,9.52-3.26,7.49-6.21,14.63-8.75,21.2-.29.68-.58,1.34-.85,2-.62,1.45-1.22,2.87-1.8,4.23-.91,2.21-1.78,4.29-2.58,6.25-3.14,7.62-5.39,13.44-6.73,17.46l-1.59,4.6-3.8,11.04-2.35,7.46s-.02.06-.02.09c-.42,1.7-.26,1.53-.62,2.75-2,7.58-3.2,14.37-3.2,20.75,0,1.75.31,3.34.95,4.75.76,1.8,2.06,3.3,3.84,4.42,1.12.72,2.29,1.34,3.49,1.88,1.88.85,3.86,1.49,5.94,1.9,1.76.39,3.59.58,5.47.58.1.02.17.02.27.02h3.2c1.18,0,1.98,0,3.18-.39,1.2-.41,2-.8,2.41-2,.39-.8.8-1.61.8-2,0-1.54-.75-3.08-2.26-4.64-.1-.1-.21-.18-.33-.25-.67-.42-1-1.17-1-1.9v-.63c0-.11.01-.22.04-.33.38-1.54.77-3.09,1.14-5.02.41-2.17,1.18-5.24,2.42-9.1.64-2.02,1.42-4.25,2.31-6.69.83-2.29,1.78-4.73,2.85-7.35,1.6-3.97,2.78-7.16,3.98-9.94.01-.03.03-.06.04-.1.78-2.34,1.56-4.3,2.34-5.87.02-.04.04-.07.06-.11.96-1.66,2.54-3.26,3.75-4.35.96-.86,2.04-1.57,3.21-2.11l.55-.25s.06-.03.09-.04c.55-.3,1.08-.58,1.63-.85,1.96-1.03,3.94-1.96,5.94-2.81,1.18-.48,2.35-.95,3.55-1.38.08-.04.16-.08.25-.1,5.92-2.13,12.01-3.55,18.35-4.25,2.93-.33,5.92-.52,8.96-.54.39-.02.8-.02,1.18-.02.76,0,1.49,0,2.19.04,2.77.04,5.12.23,7.1.58,2.54.47,4.46,1.16,5.88,2.17,2.79,1.98,4,4.77,4,9.17,0,2.78-.33,4.46-1.21,8.35,0,.04-.02.09-.04.13l-.75,2.28c-2.23,5.86-3.65,9.74-7.25,13.93l-1.86,2.71ZM156.11,129.2c-1.05.52-2.21.6-3.41.6-.48,0-.99-.02-1.45-.02-1.38,0-2.7.1-3.78.87-2.93,3.24-4.38,7.93-5.33,12.12-.39-1.61-.7-3.18-.87-4.81-.48-4.56-.6-17.26,2.25-20.56,2.56-2.95,9.87-4.79,13.67-5.1h.29c1.63,0,3.08.31,4.67.74-3.96.85-7.99,1.98-11.46,4.15,3.98.12,10.59,1.01,13.58,3.94-2.62,2.15-5.43,6.73-8.15,8.07ZM205.36,105.81c-1.98,2.17-4.09,4.46-6.34,6.87-2.06,2.15-4.07,4.23-6.07,6.27-1.28,1.32-2.54,2.62-3.8,3.88-5.41,5.47-10.49,10.45-15.27,14.99-.08.08-.14.14-.21.19-7.45,7.45-11.77,10.96-12.96,11.37,0-1.18,2-5.59,5.97-13.97,2.89-5.57,5.68-11.42,8.46-17.59,1.47-3.24,2.95-6.58,4.42-10.01.33-.78.68-1.57,1.01-2.37,1.22-2.85,2.44-5.76,3.69-8.73l.39-2.79c0-1.59-.8-3.2-2.39-4.79-1.61-1.59-4-2.79-6.79-4-3.2-.8-5.59-1.59-7.18-2-2-.39-2.79-.39-3.2-.39,17.01-5.55,31.62-8.69,44.13-9.12,1.01-.04,2-.06,2.97-.06,9.17,0,13.97,1.18,13.97,3.18,0,4.19-7.02,13.87-20.79,29.06Z","M115.59,157.83c-2.25-.25-7.7,1.07-9.95,1.75.14.87.29,1.69.58,2.52,1.2,3.26,4.02,5.94,7.12,7.39.35-.7.81-1.75,1.4-2.46,1.22-2.79,2.48-5.64,3.8-8.52-1.11-.33-2.11-.58-2.95-.68ZM115.59,157.83c-2.25-.25-7.7,1.07-9.95,1.75.14.87.29,1.69.58,2.52,1.2,3.26,4.02,5.94,7.12,7.39.35-.7.81-1.75,1.4-2.46,1.22-2.79,2.48-5.64,3.8-8.52-1.11-.33-2.11-.58-2.95-.68ZM115.59,157.83c-2.25-.25-7.7,1.07-9.95,1.75.14.87.29,1.69.58,2.52,1.2,3.26,4.02,5.94,7.12,7.39.35-.7.81-1.75,1.4-2.46,1.22-2.79,2.48-5.64,3.8-8.52-1.11-.33-2.11-.58-2.95-.68ZM85.94,242.33l2.26-7.55,1.24-3.57c-2.77-5.86-5.02-12.1-6.42-16.93-2.85,4.36-5.51,8.88-7.23,13.85-.76-2.83-1.73-5.59-2.6-8.38-3.82-12.36-6.44-21.8-5.33-34.91-1.45.56-2.85,1.3-4.31,1.92-4.89,2.13-9.66,4.34-14.47,6.67,6.59-13.5,7.35-28.38,6.58-43.1-3.43,1.55-6.81,3.53-10.18,5.26-.02-.47,0-.93.06-1.4.47-4.83,1.69-9.43,3.2-14,3.88-11.77,9.99-22.85,19.67-30.82,4-3.24,8.2-5.88,12.69-8.38-2.85,2.79-5.57,5.7-8.13,8.73-9.33,10.86-14.41,20.54-18.91,34.08,3.34-1.24,6.89-2.06,10.36-2.75-.45,2.17-.87,4.34-1.12,6.56-1.03,9.48-.41,19.14-2.93,28.44-.6,2.31-1.55,4.42-2.44,6.61,2.77-1.75,5.43-3.74,8.15-5.57,4.6-3.06,9.29-5.78,14.31-8.07-1.2,2.31-2.44,4.66-3.32,7.12-3.86,10.86-3.01,23.57-.41,34.58,2.58-3.84,6.44-7.89,10.2-10.55.8,6.91,2.89,15.09,5.7,22.02l1.03-2.99c1.36-4.05,3.59-9.85,6.83-17.69.48-1.24,1.03-2.5,1.57-3.84l1.03-2.48.52-1.22c-.5.16-1.03.33-1.53.5-1.98-2.62-3.88-5.28-5.8-7.93-1.63-2.23-3.36-4.44-4.67-6.89l9.23-34.8c-2.99,6.52-6.4,12.84-9.48,19.3-3.14-6.17-6.03-12.47-9.14-18.64-2.87-5.74-6.05-11.42-8.63-17.3,2.44-6.96,5.33-13.6,9.02-20,.97-1.67,1.9-3.41,3.08-4.97,1.22-1.61,2.73-3.01,4.19-4.4,5.3-5.1,11.09-9.89,17.38-13.77,6.4,3.49,12.7,7.29,19.22,10.59,2.72-1.16,5.31-2.83,7.88-4.31l11.23-6.36c.29.16.58.33.87.52,2.06,1.34,4.05,2.81,5.99,4.34,1.16-2.21,2.33-4.36,3.47-6.5l.91-1.71,14.94-24.61.91-1.57s-3.2.56-6.03,1.32c3.67-6.09,8.48-11.87,14.18-16.12,1.63-1.22,3.37-2.21,5.06-3.34-14.99-1.49-30.47,1.8-43.97,8.46-4.07-4.77-9.31-13.23-11.85-19.09-.58-1.36-3.3-9.12-3.78-9.52-3.47,10.38-8.48,20.17-15.36,28.73-13.48-6.71-28.51-9.74-43.55-8.79.06.06.1.1.16.14,1.71,1.57,3.72,2.81,5.53,4.29,4.58,3.76,10.3,9.95,12.78,15.32-15.67-3.57-26.61-3.03-41.94,1.63,5.28,1.28,10.67,3.57,15.48,6.11-2.19,1.11-4.52,1.9-6.71,2.99-5.51,2.72-12.86,7.78-16.82,12.41,3.24,9.78,5.68,16.14,11.64,24.63-6.92,16.78-13.6,24.03-30.24,31.69,7.55,1.67,13.71,1.98,21.34.76-2.25,2.48-4.27,5.2-6.3,7.88-2.58,3.34-5.28,6.63-7.25,10.4-4.03,7.76-6.69,20.44-6.27,29.21,0,.16.02.31.02.47.04-.02.08-.06.1-.1,1.14-1.24,1.98-2.83,3.05-4.15,3.82-4.79,7.97-7.55,13.62-9.83-5.9,10.78-8.09,20.81-6.94,33.05.41,4.19,1.11,8.3,2.29,12.36,2.15,7.35,5.51,13.64,9.41,20.19-1.03-7.49-.62-15.52,3.76-21.92-.17,18.6,9.89,35.36,22.58,48.26,2.25,2.29,4.73,4.31,7.2,6.34-2.56-5.61-4.66-15.67-5.1-21.84-.21-3.05-.16-6.17.31-9.19,1.36,5.47,2.73,10.63,5.04,15.79,2,4.48,4.67,8.69,7.82,12.55.04-6.05,1.11-12.82,3.32-21.18l.8-3.02ZM115.59,157.83c-2.25-.25-7.7,1.07-9.95,1.75.14.87.29,1.69.58,2.52,1.2,3.26,4.02,5.94,7.12,7.39.35-.7.81-1.75,1.4-2.46,1.22-2.79,2.48-5.64,3.8-8.52-1.11-.33-2.11-.58-2.95-.68ZM115.59,157.83c-2.25-.25-7.7,1.07-9.95,1.75.14.87.29,1.69.58,2.52,1.2,3.26,4.02,5.94,7.12,7.39.35-.7.81-1.75,1.4-2.46,1.22-2.79,2.48-5.64,3.8-8.52-1.11-.33-2.11-.58-2.95-.68Z","M154.77,119.25c-.5-.39-1.34-.35-1.94-.39-1.67.16-2.99.43-4.11,1.8-.56.68-.99,1.57-1.36,2.39.87.45,1.73.74,2.68.97,1.51.08,2.58-.1,3.76-1.14.66-.6,1.47-1.65,1.45-2.6,0-.39-.17-.8-.48-1.03Z","M109.81,118.5c-1.34-2.64-6.23-4.38-8.88-5.2-2.35-.74-4.99-1.2-7.45-.99-1.44.14-2.81.29-4.19.74,4.09.41,8.17,1.8,11.75,3.82-4.6.14-8.92,1.84-12.82,4.17.93.8,1.84,1.59,2.68,2.52,1.77,1.96,3.34,4.46,5.8,5.61,3.32,1.53,7.16-.66,9.56,2.73,2.15,3.53,3.49,7.06,4.11,11.13,1.67-5.1,1.82-19.76-.56-24.54ZM105.15,122.75c-.33.52-.6.56-1.16.83-.39.12-.78.23-1.16.31-1.13.23-2.21.12-3.16-.56-.64-.47-1.2-1.18-1.28-2-.08-.93.19-1.8.78-2.52.58-.02,1.2-.06,1.78.02,1.4.17,2.97,1.24,3.8,2.35.41.52.48.93.41,1.57Z"];
  const ICONS = `
    <symbol id="arrow" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="arrow-l" viewBox="0 0 16 16"><path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="arrow-ur" viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="caret" viewBox="0 0 10 10"><path d="m3.5 2 3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>`;
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    ${LP.map((d, i) => `<path id="lp${i}" d="${d}"/>`).join('')}
    <clipPath id="lionClip"><use href="#lp0"/></clipPath>
    <linearGradient id="lionGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe07a"/><stop offset=".45" stop-color="#ffc61a"/><stop offset="1" stop-color="#e8a800"/></linearGradient>
    <linearGradient id="sheenGrad" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>${ICONS}</svg>`);

  const EYES = [{ cx: 151.3, cy: 121.2 }, { cx: 99.5, cy: 119.5 }];
  const lionFace = (base = '#ffffff', ink = '#0c0d0d') => `
    <use href="#lp0" fill="${base}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
    <use href="#lp1" fill="${ink}"/><use href="#lp2" fill="${ink}"/>
    <g class="eye"><use href="#lp3" fill="${ink}"/></g><g class="eye"><use href="#lp4" fill="${ink}"/></g>
    ${EYES.map(e => `<circle class="glint" cx="${e.cx}" cy="${e.cy}" r="1.7"/>`).join('')}`;
  const lionSvg = (cls = '') => `<svg class="lion ${cls}" viewBox="0 0 268.46 361.68" aria-hidden="true">${lionFace()}</svg>`;
  window.lionSvg = lionSvg;

  /* ───────── en-tête, menu, pied de page ───────── */
  const PAGES = [['projets.html', 'Projets'], ['apropos.html', 'À propos'], ['process.html', 'Process'], ['services.html', 'Services'], ['contact.html', 'Contact']];
  const here = document.body.dataset.page || '';
  const links = PAGES.map(([h, t]) => `<a href="${h}"${h === here ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="top" id="top">
      <div class="nav">
        <a class="brand" href="index.html" aria-label="Blackbuur, accueil">${lionSvg()}</a>
        <nav class="links">${links}</nav>
        <div class="nav-right">
          <div class="pill-glass time"><span class="k">Dakar</span><b id="clock">--:--</b><i class="sep"></i><b id="date"></b></div>
          <button class="pill-glass menu-btn" id="openMenu"><svg viewBox="0 0 16 16"><path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>MENU</button>
        </div>
      </div>
    </header>
    <div class="menu" id="menu" aria-hidden="true">
      <div class="mtop"><a class="brand" href="index.html" aria-label="Blackbuur, accueil">${lionSvg()}</a><button class="pill-glass menu-btn close" id="closeMenu">FERMER</button></div>
      <nav><a href="index.html">Accueil</a>${links}</nav>
    </div>`);
  const main = $('main');
  if (main && !document.body.hasAttribute('data-nofoot')) main.insertAdjacentHTML('beforeend', `
    <div class="wrap">
      <section class="cta rv">
        <h2>${document.body.dataset.cta || 'Un projet en tête&nbsp;?<br><em>Parlons-en.</em>'}</h2>
        <p>Décrivez votre besoin, je vous réponds rapidement.</p>
        <a class="btn btn-dark" href="contact.html">Démarrer un projet <span class="arr"><svg><use href="#arrow"/></svg></span></a>
      </section>
      <footer><span>© 2026 Blackbuur · Cheikh Ahmadou Fall</span><nav>${PAGES.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav></footer>
    </div>`);
  else if (main) main.insertAdjacentHTML('beforeend', `<div class="wrap"><footer><span>© 2026 Blackbuur · Cheikh Ahmadou Fall</span><nav>${PAGES.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav></footer></div>`);
  $$('[data-lion]').forEach(s => { s.outerHTML = lionSvg(s.getAttribute('class') || ''); });

  // menu
  const menu = $('#menu');
  const setMenu = on => { menu.classList.toggle('open', on); menu.setAttribute('aria-hidden', String(!on)); document.body.classList.toggle('lock', on); };
  $('#openMenu').onclick = () => setMenu(true);
  $('#closeMenu').onclick = () => setMenu(false);
  $$('#menu nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // horloge de Dakar
  const tz = 'Africa/Dakar';
  const tick = () => {
    const d = new Date();
    $$('#clock,[data-clock]').forEach(el => el.textContent = d.toLocaleTimeString('fr-FR', { timeZone: tz, hour: '2-digit', minute: '2-digit' }));
    const dt = $('#date'); if (dt) dt.textContent = d.toLocaleDateString('fr-FR', { timeZone: tz, day: 'numeric', month: 'long' });
  };
  tick(); setInterval(tick, 15000);

  // en-tête qui se fige au défilement + parallaxe du hero
  const top = $('#top'), ph = $('.ph');
  const onScroll = () => {
    top.classList.toggle('scrolled', scrollY > 10);
    if (ph && !reduce && scrollY < innerHeight * 1.2) ph.style.setProperty('--sy', scrollY.toFixed(1));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // reflets des yeux du lion qui suivent la souris
  if (fine && !reduce) addEventListener('pointermove', e => {
    $$('svg.lion').forEach(svg => {
      const r = svg.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const s = r.width / 268.46;
      $$('.glint', svg).forEach((g, i) => {
        const dx = e.clientX - (r.left + EYES[i].cx * s), dy = e.clientY - (r.top + EYES[i].cy * s), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300) * 2.2;
        g.setAttribute('transform', `translate(${(dx / d * k).toFixed(2)} ${(dy / d * k).toFixed(2)})`);
      });
    });
  }, { passive: true });

  /* ───────── boutons, cartes, apparitions, compteurs (à rappeler après un rendu) ───────── */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    const b = e.target.querySelector && e.target.querySelector('b[data-to]'); if (b) count(b);
  }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  function count(b) {
    const to = +b.dataset.to, suf = b.dataset.suffix || '', dur = reduce ? 1 : 1600, t0 = performance.now();
    (function step(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
  }
  window.enhance = (root = document) => {
    $$('.btn', root).forEach(b => {
      if (b._ok) return; b._ok = true;
      [...b.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => {
        const t = n.textContent.trim(), w = document.createElement('span');
        w.className = 'lbl'; w.innerHTML = `<span data-t="${t.replace(/"/g, '&quot;')}">${t}</span>`; n.replaceWith(w);
      });
      const at = e => { const r = b.getBoundingClientRect(); b.style.setProperty('--bx', e.clientX - r.left + 'px'); b.style.setProperty('--by', e.clientY - r.top + 'px'); };
      b.addEventListener('pointerenter', at); b.addEventListener('pointerleave', at);
    });
    $$('.card', root).forEach(c => {
      if (c._ok) return; c._ok = true;
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
    });
    $$('.rv,.stat', root).forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  };
  addEventListener('DOMContentLoaded', () => enhance());
  if (document.readyState !== 'loading') queueMicrotask(() => enhance());

  /* ───────── modale : prototype Figma ───────── */
  window.openProto = p => {
    let m = $('#modal');
    if (!m) {
      document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="modal" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="bd" data-close></div>
        <div class="box"><div class="mbar"><div><b id="mT"></b><small id="mS"></small></div>
          <div class="acts"><a id="mO" target="_blank" rel="noopener">Ouvrir dans Figma <svg width="12" height="12"><use href="#arrow-ur"/></svg></a><button data-close>Fermer</button></div></div>
          <iframe id="mF" title="Prototype Figma" allowfullscreen></iframe></div></div>`);
      m = $('#modal');
      const close = () => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); setTimeout(() => $('#mF').src = 'about:blank', 400); };
      $$('[data-close]', m).forEach(b => b.addEventListener('click', close));
      addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
    }
    $('#mT').textContent = p.name; $('#mS').textContent = `${p.type} · ${p.desc}`; $('#mO').href = p.url;
    $('#mF').src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(p.url)}`;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
  };
})();
