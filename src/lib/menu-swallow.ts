// Cierre del menú de Lydia: la boca se convierte en una transición negra.
// La función solo anima el menú móvil; conserva el componente del footer.
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

function mouthPosition(mouth: SVGGraphicsElement | null) {
  if (mouth) {
    const svg = mouth.ownerSVGElement;
    const matrix = svg?.getScreenCTM();
    const cx = Number(mouth.getAttribute('cx'));
    const cy = Number(mouth.getAttribute('cy'));
    if (matrix && Number.isFinite(cx) && Number.isFinite(cy)) {
      const p = new DOMPoint(cx, cy).matrixTransform(matrix);
      return { x: p.x, y: p.y };
    }
  }
  return { x: innerWidth, y: innerHeight * .7 };
}

export async function swallowMenu(menu: HTMLElement, onCovered: () => void) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof Element.prototype.animate !== 'function') {
    onCovered();
    return;
  }

  const mascot = menu.querySelector<HTMLElement>('.menu-critter');
  const peek = mascot?.querySelector<HTMLElement>('.peek');
  const mouth = mascot?.querySelector<SVGGraphicsElement>('.critter-mouth') ?? null;
  const previousOverflow = mascot?.style.overflow ?? '';
  const previousInert = menu.inert;
  const effects: Animation[] = [];
  const paused: Animation[] = [];
  let shield: HTMLDivElement | undefined;
  let covered = false;
  const close = () => {
    if (covered) return;
    covered = true;
    onCovered();
  };

  try {
    // La capa transparente impide pulsaciones accidentales durante el cierre.
    shield = document.createElement('div');
    shield.className = 'menu-swallow';
    shield.setAttribute('aria-hidden', 'true');
    Object.assign(shield.style, {
      position: 'fixed', inset: '0', zIndex: '2147483000',
      pointerEvents: 'auto', overflow: 'hidden'
    });
    document.body.appendChild(shield);
    menu.inert = true;

    if (peek && mascot && mouth) {
      // Congela el movimiento de entrada y deja que la cabeza se asome un poco más.
      for (const anim of peek.getAnimations()) {
        if (anim.playState === 'running') {
          anim.pause();
          paused.push(anim);
        }
      }
      const from = getComputedStyle(peek).transform;
      const pos = mouthPosition(mouth);
      const box = mascot.getBoundingClientRect();
      // Si la boca está fuera del borde derecho, la hacemos entrar primero.
      const desiredX = Math.min(innerWidth - 24, Math.max(18, pos.x - Math.min(20, box.width * .15)));
      const desiredY = Math.min(innerHeight - 30, Math.max(30, pos.y));
      const dx = desiredX - pos.x;
      const dy = desiredY - pos.y;
      mascot.style.overflow = 'visible';
      const lean = peek.animate(
        [{ transform: from }, { transform: `translate(${dx}px,${dy}px) ${from === 'none' ? '' : from}` }],
        { duration: 170, easing: 'ease-out', fill: 'forwards' }
      );
      effects.push(lean);
      const open = mouth.animate(
        [{ opacity: 0, transform: 'scale(.25, .15)' }, { opacity: 1, transform: 'scale(1.35, 1.25)' }],
        { delay: 85, duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }
      );
      effects.push(open);
      await Promise.all([lean.finished, open.finished]);
    }

    const p = mouthPosition(mouth);
    const x = Math.max(0, Math.min(innerWidth, p.x));
    const y = Math.max(0, Math.min(innerHeight, p.y));
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 24;
    const mouthBox = mouth?.getBoundingClientRect();
    const rx = Math.max(3, Math.min(30, (mouthBox?.width ?? 8) / 2));
    const ry = Math.max(4, Math.min(40, (mouthBox?.height ?? 10) / 2));

    const black = document.createElement('div');
    black.className = 'menu-swallow-black';
    const initial = `ellipse(${rx}px ${ry}px at ${x}px ${y}px)`;
    const full = `ellipse(${radius}px ${radius}px at ${x}px ${y}px)`;
    Object.assign(black.style, { position: 'absolute', inset: '0', background: '#000', clipPath: initial });
    shield.appendChild(black);

    const grow = black.animate([{ clipPath: initial }, { clipPath: full }], {
      duration: 490, easing: 'cubic-bezier(.52,.02,.4,1)', fill: 'forwards'
    });
    effects.push(grow);
    await grow.finished;

    // La pantalla ya está completamente negra: recién ahora se oculta el menú.
    black.style.clipPath = 'none';
    grow.cancel();
    close();
    await wait(75);

    const reveal = shield.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 230, easing: 'ease-out', fill: 'forwards'
    });
    effects.push(reveal);
    await reveal.finished;
  } catch {
    // El menú debe poder cerrarse incluso si la animación se interrumpe.
    close();
  } finally {
    for (const anim of effects) anim.cancel();
    for (const anim of paused) anim.play();
    if (mascot) mascot.style.overflow = previousOverflow;
    menu.inert = previousInert;
    shield?.remove();
  }
}
