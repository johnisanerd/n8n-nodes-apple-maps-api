import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

/**
 * Build the Apify Actor input from node parameters.
 * Only the real Actor inputs are sent; the Output / Fields parameters shape the
 * data we return, they are not part of the Actor input. Optional fields are only
 * sent when the user provides a value so the Actor keeps its own defaults.
 */
export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	const input: Record<string, any> = {
		...defaultInput,
		search_mode: 'search',
		query: context.getNodeParameter('query', itemIndex),
		sort: context.getNodeParameter('sort', itemIndex),
		max_results: context.getNodeParameter('max_results', itemIndex),
	};

	const location = context.getNodeParameter('location', itemIndex, '') as string;
	const locale = context.getNodeParameter('locale', itemIndex, '') as string;

	if (location) input.location = location;
	if (locale) input.locale = locale;

	return input;
}

const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Place',
				value: 'place',
			},
		],
		default: 'place',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['place'],
			},
		},
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search places',
				description: 'Search Apple Maps and return one item per place',
			},
		],
		default: 'search',
	},
];

const actorProperties: INodeProperties[] = [
	{
		displayName: 'Search Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. coffee shops in Austin',
		description: 'What to search Apple Maps for',
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: '',
		placeholder: 'e.g. Austin, TX',
		description: 'Location to center the search on. Optional.',
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
	},
	{
		displayName: 'Locale',
		name: 'locale',
		type: 'string',
		default: '',
		placeholder: 'e.g. en-US',
		description: 'Locale for the results, for example en-US. Optional.',
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
	},
	{
		displayName: 'Sort',
		name: 'sort',
		type: 'string',
		default: 'default',
		placeholder: 'default',
		description: 'How to sort the results',
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
	},
	{
		displayName: 'Maximum Results',
		name: 'max_results',
		type: 'number',
		default: 20,
		typeOptions: { minValue: 1 },
		description: 'How many places to return',
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
	},
];

const outputProperties: INodeProperties[] = [
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['place'], operation: ['search'] } },
		options: [
			{
				name: 'Raw',
				value: 'raw',
				description: 'Return every field the API produces for each place',
			},
			{
				name: 'Selected Fields',
				value: 'selected',
				description: 'Choose exactly which fields to return',
			},
			{
				name: 'Simplified',
				value: 'simplified',
				description: 'Return a compact set of the most useful place fields',
			},
		],
		default: 'simplified',
		description: 'How much data to return for each place',
	},
	{
		displayName: 'Fields to Include',
		name: 'fields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['place'], operation: ['search'], output: ['selected'] },
		},
		options: [
			{ name: 'Address', value: 'address' },
			{ name: 'Amenities', value: 'amenities' },
			{ name: 'GPS Coordinates', value: 'gps_coordinates' },
			{ name: 'Images', value: 'images' },
			{ name: 'Link', value: 'link' },
			{ name: 'Max Rating', value: 'max_rating' },
			{ name: 'Open State', value: 'open_state' },
			{ name: 'Phone', value: 'phone' },
			{ name: 'Phone Formatted', value: 'phone_formatted' },
			{ name: 'Place ID', value: 'place_id' },
			{ name: 'Position', value: 'position' },
			{ name: 'Rating', value: 'rating' },
			{ name: 'Reviews', value: 'reviews' },
			{ name: 'Structured Address', value: 'structured_address' },
			{ name: 'Timezone', value: 'timezone' },
			{ name: 'Title', value: 'title' },
			{ name: 'Type', value: 'type' },
			{ name: 'Types', value: 'types' },
			{ name: 'Website', value: 'website' },
			{ name: 'Weekly Hours', value: 'weekly_hours' },
		],
		default: ['position', 'title', 'rating', 'address', 'phone'],
		description: 'Which fields to return when Output is set to Selected Fields',
	},
];

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const properties: INodeProperties[] = [
	...resourceProperties,
	...actorProperties,
	...outputProperties,
	...authenticationProperties,
];
