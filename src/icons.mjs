// Cut-paper pictograms, 96 x 96. a = main, b = accent, c = light. Colours come from CSS.
const i = {
  research: `<circle class="a" cx="42" cy="42" r="34"/><circle class="c" cx="42" cy="42" r="25"/><path class="b" d="M28 44h7v13h-7zM39 34h7v24h-7zM50 27h7v28h-7z"/><path class="a" d="M64 70l8-8 20 20-8 8z"/>`,
  plan: `<path class="a" d="M6 22l28-10v62L6 84z"/><path class="c" d="M34 12l28 10v62L34 74z"/><path class="a" d="M62 22l28-10v62L62 84z"/><path class="b" d="M48 26c-8 0-13 6-13 13 0 9 13 21 13 21s13-12 13-21c0-7-5-13-13-13z"/><circle class="c" cx="48" cy="39" r="5"/>`,
  brand: `<path class="a" d="M8 8h38v38H8z"/><path class="b" d="M88 46a38 38 0 0 0-38-38v38z"/><circle class="c" cx="27" cy="69" r="19"/><path class="a" d="M50 88V50l38 38z"/><circle class="c" cx="27" cy="27" r="8"/>`,
  web: `<path class="a" d="M4 14h88v66H4z"/><path class="c" d="M12 32h72v40H12z"/><circle class="b" cx="15" cy="23" r="4"/><circle class="c" cx="27" cy="23" r="4"/><path class="a" d="M20 40h26v8H20zM20 54h18v6H20z"/><path class="b" d="M54 42l34 16-14 5-6 14z"/>`,
  app: `<path class="a" d="M24 4h48v88H24z"/><path class="c" d="M31 14h34v62H31z"/><path class="b" d="M36 20h11v11H36zM50 36h11v11H50z"/><path class="a" d="M50 20h11v11H50zM36 36h11v11H36zM36 55h25v13H36z"/><circle class="c" cx="48" cy="84" r="4"/>`,
  shop: `<path class="a" d="M12 30h72l6 60H6z"/><path class="b" d="M30 40V26a18 18 0 0 1 36 0v14h-8V26a10 10 0 0 0-20 0v14z"/><path class="c" d="M30 60h36v8H30zM38 73h20v6H38z"/>`,
  auto: `<path class="a" d="M22 30h52v8H22zM44 34h8v36h-8z"/><path class="c" d="M8 20h28v28H8z"/><path class="b" d="M74 14l20 20-20 20-20-20z"/><circle class="a" cx="48" cy="74" r="18"/><path class="c" d="M43 65l14 9-14 9z"/>`,
  video: `<path class="a" d="M6 38h84v50H6z"/><path class="b" d="M4 24L84 6l3 13L7 37z"/><path class="c" d="M22 20l12-3-5 14-12 3zM46 14.500l12-3-5 14-12 3zM68 9.700l12-3-5 14-12 3z"/><path class="c" d="M40 49l22 14-22 14z"/>`,
  social: `<path class="a" d="M4 10h60v44H28L14 68V54H4z"/><path class="b" d="M36 34h56v40H82v16L68 74H36z"/><path class="c" d="M64 66S51 58 51 50c0-7 9-9 13-3 4-6 13-4 13 3 0 8-13 16-13 16z"/>`,
  write: `<path class="a" d="M10 6h46l18 18v66H10z"/><path class="c" d="M56 6l18 18H56zM20 34h36v6H20zM20 48h28v6H20zM20 62h18v6H20z"/><path class="b" d="M82 34l12 12-34 34-16 6 5-17z"/>`,
  influence: `<path class="b" d="M48 2a46 46 0 0 1 46 46H82a34 34 0 0 0-68 0H2A46 46 0 0 1 48 2z"/><circle class="c" cx="48" cy="44" r="16"/><path class="a" d="M14 92a34 30 0 0 1 68 0z"/><path class="c" d="M48 68l4 8 9 1-7 6 2 9H40l2-9-7-6 9-1z"/>`,
  perform: `<circle class="a" cx="42" cy="54" r="38"/><circle class="c" cx="42" cy="54" r="27"/><circle class="a" cx="42" cy="54" r="16"/><path class="b" d="M39 51L70 20V8L82 2v12l12 1-7 11H76L45 57z"/>`,
  seo: `<path class="a" d="M4 8h88v22H4z"/><path class="c" d="M12 16h44v6H12z"/><circle class="b" cx="78" cy="19" r="7"/><path class="a" d="M4 64h24v26H4zM68 72h24v18H68z"/><path class="b" d="M34 40h28v50H34z"/><path class="c" d="M44 50h8v18h-8z"/>`,
  leads: `<circle class="b" cx="18" cy="12" r="8"/><circle class="c" cx="48" cy="10" r="8"/><circle class="b" cx="78" cy="12" r="8"/><path class="a" d="M4 28h88L58 62v18l-20 12V62z"/><path class="c" d="M22 36h52l-8 8H30z"/>`,
  mail: `<path class="a" d="M4 26h72v52H4z"/><path class="c" d="M4 26h72L40 56z"/><path class="b" d="M68 6a24 24 0 1 1-10 46l-12 4 4-11A24 24 0 0 1 68 6z"/><path class="c" d="M58 24h20v5H58zM58 34h13v5H58z"/>`,
  shield: `<path class="a" d="M48 2l38 12v32c0 24-16 39-38 48C26 85 10 70 10 46V14z"/><path class="b" d="M48 2l38 12v32c0 24-16 39-38 48z"/><path class="c" d="M48 24l7 15 16 2-12 11 3 17-14-8-14 8 3-17-12-11 16-2z"/>`,
};

export const icon = (name) => `<svg class="pic" viewBox="0 0 96 96" aria-hidden="true">${i[name]}</svg>`;
export const mark = `<svg class="mark" viewBox="0 0 48 48" aria-hidden="true"><path class="mb" d="M8 21h8v11H8zM20 13h8v19h-8zM32 4h8v28h-8z"/><path class="ma" d="M3 35c8-3 16-2 21 3 5-5 13-6 21-3v7c-8-3-16-2-21 3-5-5-13-6-21-3z"/></svg>`;
export const arrow = `<svg class="arr" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.500L16.500 10 11 15.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
