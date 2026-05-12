export type Effort = {
  id: number
  agency: string
  organization: string
  material: string
  machine: string
  process: string
  testType: string
  status: string
  estCompletion: string
}

export const efforts: Effort[] = [
  {
    id: 1,
    agency: 'Air Force',
    organization: 'AFRL – Materials and Manufacturing',
    material: 'Ti-6Al-4V (Titanium Grade 5)',
    machine: 'EOS M290',
    process: 'LPBF',
    testType: 'Tensile, Microstructure, Density',
    status: 'In Testing',
    estCompletion: '18 Jul 2026',
  },
  {
    id: 2,
    agency: 'Navy',
    organization: 'NAWCAD – Code 311 Additive Manufacturing',
    material: 'Inconel 718',
    machine: 'EOS M400-4',
    process: 'LPBF',
    testType: 'High Cycle Fatigue, Fractography',
    status: 'Assessment',
    estCompletion: '02 Aug 2026',
  },
  {
    id: 3,
    agency: 'Army',
    organization: 'ARL – Materials Science Directorate',
    material: '17-4 PH (Stainless Steel)',
    machine: 'Optomec LENS 850-R',
    process: 'DED',
    testType: 'Hardness, Microstructure, Residual Stress',
    status: 'Reporting',
    estCompletion: '28 Jun 2026',
  },
  {
    id: 4,
    agency: 'NASA',
    organization: 'NASA Glenn Research Center',
    material: 'ULTEM 9085 (PEI)',
    machine: 'Stratasys F900',
    process: 'FDM',
    testType: 'Thermal, DMA, TGA',
    status: 'Intake',
    estCompletion: '15 Aug 2026',
  },
  {
    id: 5,
    agency: 'DoE',
    organization: 'ORNL – Manufacturing Demonstration Facility',
    material: 'IM7/8552 (Carbon/Epoxy)',
    machine: 'AFP Cell 03 (BAE Systems)',
    process: 'AFP',
    testType: 'Compression, ILSS, Void Content',
    status: 'Awaiting Funding',
    estCompletion: '10 Sep 2026',
  },
  {
    id: 6,
    agency: 'Air Force',
    organization: 'Tinker AFB Aerospace Sustainment',
    material: 'AlSi10Mg (Aluminum)',
    machine: 'EOS M290',
    process: 'LPBF',
    testType: 'Shear, Porosity, CT Scan',
    status: 'In Testing',
    estCompletion: '12 Jul 2026',
  },
  {
    id: 7,
    agency: 'USMC',
    organization: 'MCWL – Manufacturing Technology Division',
    material: 'PEEK (Victrex 450G)',
    machine: 'Fortus 450mc',
    process: 'FDM',
    testType: 'Tensile, Compression, Moisture Absorption',
    status: 'Review',
    estCompletion: '05 Sep 2026',
  },
]

export const orgSummaries = [
  { name: 'Air Force', total: 24, metal: 9, polymer: 6, composite: 7, other: 2 },
  { name: 'Navy', total: 16, metal: 6, polymer: 5, composite: 4, other: 1 },
  { name: 'Army', total: 11, metal: 5, polymer: 3, composite: 2, other: 1 },
  { name: 'USMC', total: 7, metal: 3, polymer: 2, composite: 1, other: 1 },
  { name: 'NASA', total: 6, metal: 1, polymer: 1, composite: 3, other: 1 },
  { name: 'DoE', total: 5, metal: 2, polymer: 0, composite: 1, other: 2 },
]
