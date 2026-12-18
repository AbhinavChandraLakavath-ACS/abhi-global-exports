export interface CertificationItem {
  name: string;
  authority: string;
  scope: string;
  certNumber: string;
  validUntil: string;
  description: string;
}

export const certificates: CertificationItem[] = [
  {
    name: 'ISO 22000:2018',
    authority: 'SGS International Certification',
    scope: 'Food Safety Management Systems (FSMS)',
    certNumber: 'IN/FSMS-9874/22000',
    validUntil: 'December 2027',
    description:
      'Guarantees that all cleaning, grinding, stem removal, sorting, and packaging procedures comply with worldwide food safety standards.',
  },
  {
    name: 'HACCP Compliance',
    authority: 'TUV Nord Group',
    scope: 'Hazard Analysis Critical Control Point',
    certNumber: 'HACCP-IND-8574/2026',
    validUntil: 'November 2027',
    description:
      'Enforces rigorous hazard analysis controls at every stage of dried chilli processing, from cold warehouse receipt to container sealing.',
  },
  {
    name: 'APEDA Registration',
    authority: 'Ministry of Commerce, Govt of India',
    scope: 'Agricultural & Processed Food Products Export',
    certNumber: 'APEDA-REG-108742/2025',
    validUntil: 'Active Permanent Registration',
    description:
      'Enables official licensing for international shipment and verifies quality authenticity of agricultural exports from India.',
  },
  {
    name: 'Spice Board of India License',
    authority: 'Spices Board, Ministry of Commerce',
    scope: 'Exporter of Spices & Chilli Products (RCMC)',
    certNumber: 'SB-LIC-CH-57421/2024',
    validUntil: 'March 2028',
    description:
      'Verifies the exporter profile and authorizes testing approvals at Spice Board laboratories prior to vessel loading.',
  },
  {
    name: 'FSSAI License',
    authority: 'Food Safety and Standards Authority of India',
    scope: 'Food Manufacturer & Exporter Category',
    certNumber: 'FSSAI-10024011000574',
    validUntil: 'October 2028',
    description:
      'National benchmark license confirming sanitary manufacturing, warehouse hygienic standards, and clean staff testing.',
  },
  {
    name: 'Halal Certified',
    authority: 'Jamiat Ulama-i-Hind Halal Trust',
    scope: 'Global Halal Compliance for Food Products',
    certNumber: 'JUH-HALAL-7854/2026',
    validUntil: 'August 2027',
    description:
      'Attests that our processing plant operates entirely free of non-halal raw materials, suitable for GCC and Southeast Asian importers.',
  },
  {
    name: 'Kosher Certified',
    authority: 'Star-K Kosher Certification',
    scope: 'Kosher Food Quality Standards',
    certNumber: 'KSH-STAR-9685/2026',
    validUntil: 'September 2027',
    description:
      'Confirms processing purity and absolute absence of cross-contamination in grinding and packaging, approved for Kosher consumers.',
  },
  {
    name: 'FDA Registration',
    authority: 'U.S. Food and Drug Administration',
    scope: 'Foreign Facility Registration',
    certNumber: 'FDA-REG-198756431',
    validUntil: 'December 2027',
    description:
      'Compliance registration enabling direct export and customs clearances of dried red chillies and spice powders into the United States.',
  },
];
