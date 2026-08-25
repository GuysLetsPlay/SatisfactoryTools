import {IRootScopeService} from 'angular';
import {IProductionSettings} from '@src/Tools/Production/IProductionSettings';

export interface IRootScope extends IRootScopeService
{

	version: string;
	productionSettings?: IProductionSettings;

}
