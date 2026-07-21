import { animate, inView, stagger } from 'motion';

/**
 * Scroll-reveal actions built on the `motion` library.
 *
 * All animations are gated on prefers-reduced-motion: when a user opts out,
 * elements are shown immediately with no transform so content is never hidden.
 */

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
	);
}

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealOptions {
	direction?: RevealDirection;
	distance?: number;
	delay?: number;
	duration?: number;
	once?: boolean;
}

const offsets: Record<RevealDirection, { x: number; y: number }> = {
	up: { x: 0, y: 1 },
	down: { x: 0, y: -1 },
	left: { x: 1, y: 0 },
	right: { x: -1, y: 0 },
	none: { x: 0, y: 0 }
};

/** Reveal a single element when it scrolls into view. */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const { direction = 'up', distance = 24, delay = 0, duration = 0.6, once = true } = options;

	if (prefersReducedMotion()) {
		node.style.opacity = '1';
		return { destroy() {} };
	}

	const off = offsets[direction];
	const from = `translate(${off.x * distance}px, ${off.y * distance}px)`;
	node.style.opacity = '0';
	node.style.transform = from;
	node.style.willChange = 'opacity, transform';

	const stop = inView(
		node,
		() => {
			animate(
				node,
				{ opacity: [0, 1], transform: [from, 'translate(0px, 0px)'] },
				{ duration, delay, ease: [0.16, 1, 0.3, 1] }
			);
			if (once) return undefined;
			return () => {
				animate(node, { opacity: 0, transform: from }, { duration: duration * 0.6 });
			};
		},
		{ amount: 0.2 }
	);

	return { destroy: stop };
}

interface StaggerOptions {
	selector?: string;
	distance?: number;
	each?: number;
	duration?: number;
}

/** Reveal direct children (or a selector) with a stagger when the container enters view. */
export function revealStagger(node: HTMLElement, options: StaggerOptions = {}) {
	const { selector, distance = 24, each = 0.08, duration = 0.55 } = options;
	const targets = selector
		? Array.from(node.querySelectorAll<HTMLElement>(selector))
		: Array.from(node.children).filter((c): c is HTMLElement => c instanceof HTMLElement);

	if (targets.length === 0) return { destroy() {} };

	if (prefersReducedMotion()) {
		for (const t of targets) t.style.opacity = '1';
		return { destroy() {} };
	}

	for (const t of targets) {
		t.style.opacity = '0';
		t.style.transform = `translateY(${distance}px)`;
		t.style.willChange = 'opacity, transform';
	}

	const stop = inView(
		node,
		() => {
			animate(
				targets,
				{ opacity: [0, 1], transform: [`translateY(${distance}px)`, 'translateY(0px)'] },
				{ duration, delay: stagger(each), ease: [0.16, 1, 0.3, 1] }
			);
			return undefined;
		},
		{ amount: 0.15 }
	);

	return { destroy: stop };
}
