import React, { useMemo, useState } from 'react';
import { Building2, Globe, MapPin, Search, Waves, X } from 'lucide-react';
import { formatLatLon } from '../physics/terrainSampler';
import type { CityTarget } from '../types/v2Contracts';

export interface CitySearchBarProps {
  cities: CityTarget[];
  selectedCity: CityTarget | null;
  onSelectCity: (city: CityTarget) => void;
  bordersEnabled: boolean;
  onToggleBorders: () => void;
}

const ICONIC_CITY_NAMES = [
  'Chennai',
  'Mumbai',
  'Delhi',
  'New York',
  'London',
  'Tokyo',
  'Paris',
  'Dubai',
  'Sydney',
  'Cairo',
] as const;

/**
 * Dark-glass global city target search bar with instant filtering by name,
 * country, or region, iconic quick-pick chips, and a country borders toggle.
 */
export const CitySearchBar: React.FC<CitySearchBarProps> = ({
  cities,
  selectedCity,
  onSelectCity,
  bordersEnabled,
  onToggleBorders,
}) => {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const iconicCities = useMemo(() => {
    const byName = new Map<string, CityTarget>();
    for (const city of cities) {
      byName.set(city.name.toLowerCase(), city);
    }
    const matched: CityTarget[] = [];
    for (const targetName of ICONIC_CITY_NAMES) {
      const found = byName.get(targetName.toLowerCase());
      if (found) matched.push(found);
    }
    return matched;
  }, [cities]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cities.slice(0, 12);
    return cities
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [cities, query]);

  const handlePickCity = (city: CityTarget) => {
    onSelectCity(city);
    setQuery('');
    setDropdownOpen(false);
  };

  return (
    <div className="space-y-2 rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
      {/* Header row + Country Borders toggle */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-300 uppercase">
          <MapPin className="h-3.5 w-3.5 text-sky-400" />
          <span>City Target Lock</span>
        </div>
        <button
          type="button"
          onClick={onToggleBorders}
          title="Toggle Country Border Vector Lines"
          className={`flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
            bordersEnabled
              ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
              : 'border-slate-700/80 bg-slate-900/80 text-slate-400 hover:border-slate-600 hover:text-slate-200'
          }`}
        >
          <Globe className="h-3 w-3" />
          <span>{bordersEnabled ? 'Borders ON' : 'Borders OFF'}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onFocus={() => setDropdownOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setDropdownOpen(true);
          }}
          placeholder="Search city, country, or region..."
          aria-label="Search city target"
          className="w-full rounded-lg border border-slate-700/70 bg-slate-950/80 py-1.5 pl-8 pr-7 text-[11px] text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400/70 focus:ring-1 focus:ring-sky-500/30"
        />
        {(query.length > 0 || dropdownOpen) && (
          <button
            type="button"
            onClick={() => {
              if (query.length > 0) {
                setQuery('');
              } else {
                setDropdownOpen(false);
              }
            }}
            aria-label="Clear or close city search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Filtered Dropdown List */}
      {dropdownOpen && (
        <div className="tf-scroll max-h-40 overflow-y-auto rounded-lg border border-slate-700/60 bg-slate-950/95 p-1 shadow-xl">
          {filteredCities.length === 0 ? (
            <div className="px-2.5 py-2 text-center text-[11px] text-slate-500">
              No matching cities found
            </div>
          ) : (
            filteredCities.map((city) => {
              const isSelected = selectedCity?.id === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handlePickCity(city)}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition ${
                    isSelected
                      ? 'bg-sky-500/20 text-sky-200'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 truncate text-[11px] font-medium">
                      <span>{city.name}</span>
                      <span className="text-[10px] text-slate-400">· {city.country}</span>
                    </div>
                    <div className="truncate font-mono text-[9px] text-slate-500">
                      {city.region} · {city.populationM.toFixed(1)}M pop
                    </div>
                  </div>
                  <div className="ml-2 flex shrink-0 items-center gap-1">
                    {city.isCoastal && (
                      <Waves className="h-3 w-3 text-cyan-400" aria-label="Coastal city" />
                    )}
                    <Building2 className="h-3 w-3 text-slate-500" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* Iconic Quick-Pick Chips */}
      {iconicCities.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {iconicCities.map((city) => {
            const active = selectedCity?.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => handlePickCity(city)}
                title={`${city.name}, ${city.country} (${formatLatLon(city.lat, city.lon)})`}
                className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium transition ${
                  active
                    ? 'border-sky-400/70 bg-sky-500/20 text-sky-200'
                    : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Active Selected City Readout */}
      {selectedCity && (
        <div className="flex items-center justify-between rounded-lg border border-sky-500/25 bg-sky-950/25 px-2.5 py-1.5 text-[10px]">
          <div className="min-w-0">
            <div className="truncate font-semibold text-sky-200">
              {selectedCity.name}, {selectedCity.country}
            </div>
            <div className="font-mono text-[9px] text-slate-400">
              {formatLatLon(selectedCity.lat, selectedCity.lon)} · {selectedCity.skylineStyle}
            </div>
          </div>
          <span
            className={`ml-2 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase ${
              selectedCity.isCoastal
                ? 'bg-cyan-500/20 text-cyan-300'
                : 'bg-emerald-500/20 text-emerald-300'
            }`}
          >
            {selectedCity.isCoastal ? 'Coastal' : 'Inland'}
          </span>
        </div>
      )}
    </div>
  );
};
