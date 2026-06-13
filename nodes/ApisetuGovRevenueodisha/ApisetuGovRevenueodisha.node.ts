import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovRevenueodisha implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Revenueodisha',
                name: 'N8nDevApisetuGovRevenueodisha',
                icon: { light: 'file:./apisetu-gov-revenueodisha.svg', dark: 'file:./apisetu-gov-revenueodisha.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Odisha Revenue Dept provides registered deed copies (2010+) and RoR.',
                defaults: { name: 'Apisetu Gov Revenueodisha' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovRevenueodishaApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
