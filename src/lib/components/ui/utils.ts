export function cn(...classes: Array<string | false | null | undefined>) {
	return classes.filter(Boolean).join(' ');
}

export function descriptionIds(...ids: Array<string | undefined>) {
	return ids.filter(Boolean).join(' ') || undefined;
}
