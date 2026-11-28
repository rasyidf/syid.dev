import { error } from '@sveltejs/kit';
import { findExperiment, loadExperiment } from '#lib/experiments/index.ts';

export const load = async ({ params }) => {
	const experiment = findExperiment(params.slug);
	const component = experiment && (await loadExperiment(params.slug));
	if (!experiment || !component) error(404, `No experiment called “${params.slug}”`);
	return { experiment, component };
};
