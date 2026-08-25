import * as angular from 'angular';
import {StateService} from 'angular-ui-router';
import {DataStorageService} from '@src/Module/Services/DataStorageService';
import {IProductionSettings} from '@src/Tools/Production/IProductionSettings';
import {IRootScope} from '@src/Types/IRootScope';

export class ProductionSettingsController
{
	public settings: IProductionSettings = {
		productionCostMultiplier: 1,
	};

	public static $inject = ['DataStorageService', '$state', '$rootScope'];

	public constructor(
		private readonly dataStorageService: DataStorageService,
		private readonly $state: StateService,
		private readonly $rootScope: IRootScope,
	)
	{
		const loaded = this.dataStorageService.loadData('productionSettings', null);
		if (loaded && typeof loaded.productionCostMultiplier === 'number') {
			this.settings = loaded;
		}
	}

	public save(): void
	{
		this.dataStorageService.saveData('productionSettings', this.settings);
		this.$rootScope.productionSettings = this.settings;
	}

	public continue(): void
	{
		this.save();
		this.$state.go('production', {version: this.$rootScope.version});
	}
}
