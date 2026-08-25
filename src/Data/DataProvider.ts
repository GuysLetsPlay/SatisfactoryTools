import rawData08 from '@data/data.json';
import rawData10 from '@data/data1.0.json';
import rawData10Ficsmas from '@data/data1.0-ficsmas.json';
import rawData125x from '@data/data1_25x.json';
import rawData15x from '@data/data1_5x.json';
import rawData175x from '@data/data1_75x.json';
import rawData2x from '@data/data2x.json';
import {IJsonSchema} from '@src/Schema/IJsonSchema';
import model from '@src/Data/Model';

export class DataProvider
{

	public static version: string;
	private static data: IJsonSchema;

	public static get(): IJsonSchema
	{
		return DataProvider.data;
	}

	public static change(version: string)
	{
		DataProvider.version = version;
		if (version === '0.8') {
			DataProvider.data = rawData08;
		} else if (version === '1.0') {
			DataProvider.data = rawData10;
		} else if (version === '1.0-ficsmas') {
			DataProvider.data = rawData10Ficsmas;
		} else if (version === '1.25x') {
			DataProvider.data = rawData125x;
		} else if (version === '1.5x') {
			DataProvider.data = rawData15x;
		} else if (version === '1.75x') {
			DataProvider.data = rawData175x;
		} else if (version === '2.0x') {
			DataProvider.data = rawData2x;
		}

		model.change(DataProvider.data);
	}

}
