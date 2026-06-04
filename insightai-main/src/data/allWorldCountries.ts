import { Country } from './countries';
import { allWorldCountriesSystematic } from './allWorldCountriesSystematic';

// Export the systematic organization of all 195 countries
export const allWorldCountries: Country[] = allWorldCountriesSystematic;

// Regional access
export { countryRegions, continentStats } from './allWorldCountriesSystematic';
