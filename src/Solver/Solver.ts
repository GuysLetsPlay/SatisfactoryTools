import axios from 'axios';
import {IProductionToolResponse} from '@src/Tools/Production/IProductionToolResponse';
import {IProductionDataApiRequest} from '@src/Tools/Production/IProductionData';

export class Solver
{

	public static solveProduction(productionRequest: IProductionDataApiRequest, callback: (response: IProductionToolResponse|null, error?: string) => void): void
	{
		axios({
			method: 'post',
			url: 'http://localhost/SatisfactoryToolsApi/www/v2/solver',
			data: productionRequest,
		}).then((response) => {
			if (response && response.data && 'result' in response.data) {
				callback(response.data.result);
			} else {
				callback(null, 'Solver API returned an unexpected response.');
			}
		}).catch((error) => {
			if (error.response) {
				let message = 'Solver API error ' + error.response.status + ': ' + (error.response.statusText || 'unknown error');
				if (error.response.data && typeof error.response.data.error === 'string') {
					message += ' - ' + error.response.data.error;
				}
				callback(null, message);
			} else if (error.request) {
				callback(null, 'Network error: could not reach solver service. Check your internet connection.');
			} else {
				callback(null, 'Request error: ' + error.message);
			}
		});
	}

}
