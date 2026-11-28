import type { Component } from 'svelte';

/**
 * Playground experiments. Each one is a folder in src/lib/experiments/<slug>/ with:
 *   meta.ts            export default { title, description, date, tags? }
 *   Experiment.svelte  the experiment itself (full width, any size)
 * New folders show up in the gallery automatically.
 */
export type ExperimentMeta = {
	title: string;
	description: string;
	date: string; // YYYY-MM-DD
	tags?: string[];
	draft?: boolean;
};

export type Experiment = ExperimentMeta & { slug: string };

const metas = import.meta.glob<ExperimentMeta>('./*/meta.ts', { eager: true, import: 'default' });
const components = import.meta.glob<Component>('./*/Experiment.svelte', { import: 'default' });

const slugOf = (path: string) => path.split('/')[1];

export const experiments: Experiment[] = Object.entries(metas)
	.map(([path, meta]) => ({ ...meta, slug: slugOf(path) }))
	.filter((e) => !e.draft || import.meta.env.DEV)
	.sort((a, b) => b.date.localeCompare(a.date));

export const findExperiment = (slug: string) => experiments.find((e) => e.slug === slug);

export const loadExperiment = (slug: string) => components[`./${slug}/Experiment.svelte`]?.();
