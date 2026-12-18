'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Globe, MapPin, Anchor, Compass, Info } from 'lucide-react';

const CobeTradeGlobe = dynamic(() => import('@/components/3d/CobeTradeGlobe'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center text-xs text-gray-400 font-bold">
      Initializing 3D Trade Globe...
    </div>
  ),
});

export interface RouteDestination {
  id: string;
  name: string;
  country: string;
  flag: string;
  port: string;
  transitDays: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  carriers: string[];
  incoterms: string[];
  routeType: 'Ocean Freight' | 'Air Courier' | 'Dual multimodal';
}

export const defaultExportDestinations: RouteDestination[] = [
  {
    id: 'us-ny',
    name: 'New York / NJ',
    country: 'United States',
    flag: 'US',
    port: 'Port of New York & New Jersey',
    transitDays: '26 - 30 Days',
    lat: 40.7128,
    lng: -74.006,
    x: 235,
    y: 160,
    carriers: ['Maersk Line', 'MSC', 'ONE', 'Hapag-Lloyd'],
    incoterms: ['FOB', 'CIF', 'CNF', 'DDP'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'nl-rot',
    name: 'Rotterdam',
    country: 'Netherlands (Europe Hub)',
    flag: 'NL',
    port: 'Port of Rotterdam',
    transitDays: '22 - 25 Days',
    lat: 51.9244,
    lng: 4.4777,
    x: 485,
    y: 115,
    carriers: ['CMA CGM', 'Maersk', 'MSC', 'Evergreen'],
    incoterms: ['FOB', 'CIF', 'CNF', 'DDP'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'ae-dxb',
    name: 'Dubai / Jebel Ali',
    country: 'United Arab Emirates',
    flag: 'AE',
    port: 'Jebel Ali Port, Dubai',
    transitDays: '7 - 10 Days',
    lat: 25.2048,
    lng: 55.2708,
    x: 575,
    y: 210,
    carriers: ['DP World', 'MSC', 'OOCL', 'COSCO'],
    incoterms: ['FOB', 'CIF', 'CNF', 'DDP'],
    routeType: 'Dual multimodal',
  },
  {
    id: 'sg-sin',
    name: 'Singapore Port',
    country: 'Singapore',
    flag: 'SG',
    port: 'Port of Singapore Authority',
    transitDays: '5 - 7 Days',
    lat: 1.3521,
    lng: 103.8198,
    x: 770,
    y: 295,
    carriers: ['PIL', 'ONE', 'CMA CGM', 'Maersk'],
    incoterms: ['FOB', 'CIF', 'CNF', 'DDP'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'jp-tyo',
    name: 'Tokyo / Yokohama',
    country: 'Japan',
    flag: 'JP',
    port: 'Port of Tokyo',
    transitDays: '12 - 15 Days',
    lat: 35.6762,
    lng: 139.6503,
    x: 865,
    y: 175,
    carriers: ['ONE', 'NYK', 'MOL'],
    incoterms: ['FOB', 'CIF', 'CNF'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'de-ham',
    name: 'Hamburg',
    country: 'Germany',
    flag: 'DE',
    port: 'Port of Hamburg',
    transitDays: '23 - 26 Days',
    lat: 53.5511,
    lng: 9.9937,
    x: 505,
    y: 108,
    carriers: ['Hapag-Lloyd', 'Maersk', 'MSC'],
    incoterms: ['FOB', 'CIF', 'DDP'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'uk-lon',
    name: 'London Gateway',
    country: 'United Kingdom',
    flag: 'UK',
    port: 'London Gateway / Felixstowe',
    transitDays: '21 - 24 Days',
    lat: 51.5074,
    lng: -0.1278,
    x: 465,
    y: 112,
    carriers: ['Maersk', 'MSC', 'CMA CGM'],
    incoterms: ['FOB', 'CIF', 'DDP'],
    routeType: 'Ocean Freight',
  },
  {
    id: 'au-syd',
    name: 'Sydney / Melbourne',
    country: 'Australia',
    flag: 'AU',
    port: 'Port Botany, Sydney',
    transitDays: '16 - 19 Days',
    lat: -33.8688,
    lng: 151.2093,
    x: 875,
    y: 390,
    carriers: ['ANL', 'Maersk', 'Pacific Forum Line'],
    incoterms: ['FOB', 'CIF', 'CNF'],
    routeType: 'Ocean Freight',
  },
];

const originTelangana = {
  name: 'India, Telangana',
  lat: 17.385,
  lng: 78.4867,
  x: 665,
  y: 230,
};

export default function ExportRouteMap() {
  const [selectedDest, setSelectedDest] = useState<RouteDestination>(defaultExportDestinations[0]);
  const [viewMode, setViewMode] = useState<'3d-globe' | '2d-vector'>('3d-globe');

  return (
    <div className="obsidian-stage text-white p-6 sm:p-8 rounded-[28px] border border-white/15 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 liquid-glass-dark text-brand-accent text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-2">
            <Globe className="h-4 w-4 text-brand-accent animate-spin" /> 3D Global Chilli Trade Globe
          </div>
          <h2 className="text-2xl sm:text-3xl font-black display-futuristic text-white">
            Shipping Corridors from <span className="text-brand-accent">Telangana &amp; Gateway Ports</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl">
            Click any global destination to rotate the 3D Earth Globe and inspect container transit durations, ocean carriers, and supported Incoterms.
          </p>
        </div>

        {/* 3D / 2D Toggle */}
        <div className="flex items-center gap-1.5 p-1.5 liquid-glass-dark rounded-2xl shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('3d-globe')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
              viewMode === '3d-globe' ? 'bg-brand-primary text-white shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            3D WebGL Globe
          </button>
          <button
            type="button"
            onClick={() => setViewMode('2d-vector')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
              viewMode === '2d-vector' ? 'bg-brand-primary text-white shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            2D Trade Map
          </button>
        </div>
      </div>

      {/* Destination Port Pills */}
      <div className="flex flex-wrap gap-2">
        {defaultExportDestinations.map((dest) => {
          const isSelected = selectedDest.id === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => setSelectedDest(dest)}
              className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all border ${
                isSelected
                  ? 'bg-brand-accent text-brand-dark border-brand-accent shadow-lg'
                  : 'liquid-glass-dark text-gray-200 border-white/15 hover:border-brand-accent/50'
              }`}
            >
              {dest.name}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Globe/Map + Liquid Glass Telemetry Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          {viewMode === '3d-globe' ? (
            <div className="relative rounded-[28px] bg-black/40 border border-white/10 p-4 flex flex-col items-center justify-center overflow-hidden">
              <CobeTradeGlobe
                origin={[originTelangana.lat, originTelangana.lng]}
                destinations={defaultExportDestinations.map((d) => ({
                  id: d.id,
                  name: d.name,
                  lat: d.lat,
                  lng: d.lng,
                }))}
                selectedId={selectedDest.id}
              />

              <div className="w-full liquid-glass-dark px-4 py-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-200 mt-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-accent animate-pulse" />
                  <strong className="text-brand-accent">Origin:</strong> Telangana / Chennai &amp; Krishnapatnam
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-secondary" />
                  <span>Active Sea &amp; Air Arcs ({defaultExportDestinations.length} Hubs)</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative w-full aspect-[2/1] bg-[#141821] rounded-[24px] overflow-hidden border border-white/15 shadow-2xl p-2">
              <img
                src="/images/world-map-vector.png"
                alt="Vector World Map Backdrop"
                className="absolute inset-0 w-full h-full object-fill opacity-85"
              />
              <svg viewBox="0 0 1000 500" className="w-full h-full relative z-10 select-none">
                {defaultExportDestinations.map((dest) => {
                  const isSelected = selectedDest.id === dest.id;
                  const startX = originTelangana.x;
                  const startY = originTelangana.y;
                  const controlX = (startX + dest.x) / 2;
                  const controlY = Math.min(startY, dest.y) - Math.abs(startX - dest.x) * 0.28;
                  return (
                    <g key={dest.id} className="cursor-pointer" onClick={() => setSelectedDest(dest)}>
                      <path
                        d={`M ${startX},${startY} Q ${controlX},${controlY} ${dest.x},${dest.y}`}
                        fill="none"
                        stroke={isSelected ? '#FFC107' : '#E53935'}
                        strokeWidth={isSelected ? '3' : '1.5'}
                        strokeDasharray={isSelected ? 'none' : '4,4'}
                        opacity={isSelected ? 1 : 0.55}
                      />
                      <circle
                        cx={dest.x}
                        cy={dest.y}
                        r={isSelected ? '7' : '4.5'}
                        fill={isSelected ? '#FFC107' : '#E53935'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
                <circle cx={originTelangana.x} cy={originTelangana.y} r="16" className="fill-red-500/35 animate-ping" />
                <circle
                  cx={originTelangana.x}
                  cy={originTelangana.y}
                  r="6"
                  fill="#B71C1C"
                  stroke="#FFC107"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          )}

          <div className="flex items-start gap-3 p-4 liquid-glass-dark rounded-2xl text-xs leading-relaxed text-gray-300">
            <Info className="h-4 w-4 text-brand-accent shrink-0 mt-0.5" />
            <span>
              <strong className="text-brand-accent">Telangana Logistics Framework:</strong> Airfreight 1 kg evaluation kits dispatch from{' '}
              <strong>Hyderabad Int. Airport (HYD)</strong>; FCL ocean containers sail via <strong>Chennai &amp; Krishnapatnam</strong> ports.
            </span>
          </div>
        </div>

        {/* Liquid Glass Route Telemetry Card */}
        <div className="lg:col-span-5 liquid-glass-dark rounded-[28px] p-6 space-y-5">
          <div className="border-b border-white/15 pb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-brand-accent font-black uppercase tracking-widest bg-brand-primary/30 px-2.5 py-0.5 rounded-full">
                Route Telemetry
              </span>
              <span className="text-xs font-black text-gray-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                {selectedDest.flag}
              </span>
            </div>
            <h3 className="text-2xl font-black text-white mt-1.5">{selectedDest.name}</h3>
            <span className="text-xs font-bold text-gray-400 block">
              Destination Country: {selectedDest.country}
            </span>
          </div>

          <div className="space-y-3.5 text-xs tabular-nums">
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-gray-400 font-bold flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand-secondary" /> Dispatch Origin
              </span>
              <span className="font-black text-brand-accent">Telangana / Chennai Port</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-gray-400 font-bold flex items-center gap-1.5">
                <Anchor className="h-4 w-4 text-blue-400" /> Entry Port
              </span>
              <span className="font-extrabold text-white text-right">{selectedDest.port}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-gray-400 font-bold flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-emerald-400" /> Transit Duration
              </span>
              <span className="font-black text-emerald-400">{selectedDest.transitDays}</span>
            </div>

            <div>
              <span className="text-[10px] text-gray-400 font-black uppercase block mb-2">
                Approved Marine Shipping Lines
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedDest.carriers.map((c) => (
                  <span
                    key={c}
                    className="bg-white/10 text-gray-100 font-bold px-2.5 py-1 rounded-xl border border-white/15"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] text-gray-400 font-black uppercase block mb-2">
                Supported Trade Incoterms
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedDest.incoterms.map((term) => (
                  <span
                    key={term}
                    className="bg-brand-primary/30 border border-brand-primary/50 text-brand-accent font-extrabold px-2.5 py-0.5 rounded-lg text-[10px]"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/#rfq-section"
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-3.5 rounded-2xl text-center text-xs block shadow-lg shadow-brand-primary/30 transition-all uppercase tracking-wider"
          >
            Book Freight Rate for {selectedDest.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
