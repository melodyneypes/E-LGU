"use client";

import React from "react";
import {
  Ruler,
  FileText,
  Home,
  ClipboardList,
  Wallet,
  Scroll,
  MapPin,
  Shield,
  Users,
  FileSignature,
} from "lucide-react";
import EngineeringPermitPortal, {
  type PermitGuideItem,
  type PermitCustomField,
  type PermitDocumentSlot,
} from "@/components/shared/EngineeringPermitPortal";

const EXCAVATION_GUIDE_REQUIREMENTS: PermitGuideItem[] = [
  {
    id: 1,
    title: "Excavation, Trenching & Shoring Plans signed & sealed by licensed Civil Engineer",
    office: "Licensed Professionals",
    icon: <Ruler className="w-5 h-5 text-slate-500" />,
    steps: [
      "Engage a licensed Civil Engineer or Geotechnical Engineer to prepare the excavation and ground preparation plans.",
      "Include detailed cross-sections, trenching depths, slope protection, and sheet piling/shoring details.",
      "Ensure all plan sheets bear the engineer's signature, dry seal, valid PRC ID, and current PTR.",
      "Prepare 5 complete blueprint or high-resolution digital sets for submission.",
    ],
    infoLabel: "Safety Standard",
    infoText: "Excavations deeper than 1.50 meters require engineered shoring and lateral earth support details.",
  },
  {
    id: 2,
    title: "Certified True Copy of Land Title (TCT) or Approved Survey Plan",
    office: "Register of Deeds",
    icon: <Home className="w-5 h-5 text-orange-400" />,
    steps: [
      "Secure a Certified True Copy of the Transfer Certificate of Title (TCT) from the Registry of Deeds.",
      "Verify that the lot boundaries match the proposed excavation and earthworks layout.",
      "If the applicant is not the registered lot owner, attach a notarized Deed of Sale, Lease Contract, or Owner's Consent.",
    ],
    infoLabel: "Note",
    infoText: "For untitled parcels, an approved Cadastral / Geodetic Survey Plan signed by a Geodetic Engineer is accepted.",
  },
  {
    id: 3,
    title: "Certified True Copy of Tax Declaration & Latest RPT Receipt",
    office: "Assessor & Treasury Office",
    icon: <Wallet className="w-5 h-5 text-amber-500" />,
    steps: [
      "Request a Certified True Copy of the Real Property Tax Declaration from the Municipal Assessor's Office.",
      "Proceed to the Municipal Treasury Office to verify and settle current year Real Property Tax (Amilyar).",
      "Secure the Official Receipt and Real Property Tax Clearance.",
    ],
    infoLabel: "Processing Time",
    infoText: "1–2 hours at the Municipal Hall. Bring a valid government ID.",
  },
  {
    id: 4,
    title: "Underground Utility & Right-of-Way Clearance",
    office: "Engineering / Waterworks / Telecom",
    icon: <MapPin className="w-5 h-5 text-red-500" />,
    steps: [
      "Verify that proposed trenching or excavation will not damage existing municipal water mains, drainage culverts, or power/telecom cables.",
      "For road right-of-way (RROW) or sidewalk trenching, secure a Road Restoration Undertaking from the Municipal Engineering Office.",
      "Specify the stockpiling and spoil disposal site for excavated soil and earth materials.",
    ],
    infoLabel: "Important",
    infoText: "Excavated soil and debris must never obstruct public sidewalks, roadways, or drainage canals.",
  },
  {
    id: 5,
    title: "Barangay Clearance for Excavation & Earthworks",
    office: "Barangay Hall",
    icon: <Scroll className="w-5 h-5 text-stone-500" />,
    steps: [
      "Visit the Barangay Hall having jurisdiction over the project site.",
      "Submit project details including hauling schedule and truck routing for excavated soil.",
      "Pay the corresponding barangay clearance fee and claim the signed certification.",
    ],
    infoLabel: "Validity",
    infoText: "Valid for 60 days from issuance. Processed within 1 working day.",
  },
  {
    id: 6,
    title: "Notice to Adjoining Property Owners & Safety Barricade Plan",
    office: "Adjoining Owners / DOLE",
    icon: <Users className="w-5 h-5 text-blue-500" />,
    steps: [
      "Serve written notice to all adjacent lot owners at least 10 days before starting excavation works.",
      "Prepare a Construction Safety & Health Program (CSHP) detailing warning signs, night lighting, and perimeter barricades.",
      "Have the Undertaking and Adjoining Owner Confirmation notarized by a Notary Public.",
    ],
    infoLabel: "Legal Requirement",
    infoText: "Mandated under PD 1096 Rule IX (Protection and Safety Requirements for Construction and Excavation).",
  },
  {
    id: 7,
    title: "Community Tax Certificate (Cedula) & Valid Government ID",
    office: "Treasury Office",
    icon: <ClipboardList className="w-5 h-5 text-red-400" />,
    steps: [
      "Secure a current year Community Tax Certificate (Cedula) from the Municipal Treasury Office.",
      "Prepare clear copies of valid government-issued IDs of the applicant and supervising Civil Engineer.",
    ],
    infoLabel: "Processing Time",
    infoText: "5–10 minutes at the Municipal Treasury Office.",
  },
  {
    id: 8,
    title: "Geotechnical / Soil Boring Investigation Report (For Deep Excavations)",
    office: "Geotechnical Testing Lab",
    icon: <FileSignature className="w-5 h-5 text-emerald-500" />,
    steps: [
      "Required for structures with basements, deep foundations, or excavations exceeding 3.0 meters in depth.",
      "Conduct standard penetration testing (SPT) and soil bearing capacity analysis through an accredited laboratory.",
      "Attach the signed and sealed Geotechnical Evaluation Report.",
    ],
    infoLabel: "Conditional Requirement",
    infoText: "Mandatory for multi-storey buildings (3 storeys and above) and deep basement excavations.",
  },
];

const EXCAVATION_CUSTOM_FIELDS: PermitCustomField[] = [
  {
    key: "excavationPurpose",
    label: "a. Purpose / Scope of Excavation & Ground Works",
    type: "select",
    required: true,
    options: [
      { value: "Building Foundation & Footing Excavation", label: "Building Foundation & Footing Excavation" },
      { value: "Basement & Underground Structure Excavation", label: "Basement & Underground Structure Excavation" },
      { value: "Site Grading, Leveling & Ground Preparation", label: "Site Grading, Leveling & Ground Preparation" },
      { value: "Utility Trenching (Water, Drainage, Power, Telecom)", label: "Utility Trenching (Water, Drainage, Power, Telecom)" },
      { value: "Swimming Pool / Cistern / Septic Vault Excavation", label: "Swimming Pool / Cistern / Septic Vault Excavation" },
      { value: "Road Right-of-Way / Culvert Excavation", label: "Road Right-of-Way / Culvert Excavation" },
    ],
  },
  {
    key: "soilClassification",
    label: "b. Predominant Soil / Ground Classification",
    type: "select",
    required: true,
    options: [
      { value: "Soft Clay / Alluvial Soil", label: "Soft Clay / Alluvial Soil" },
      { value: "Sandy Loam / Compacted Earth", label: "Sandy Loam / Compacted Earth" },
      { value: "Gravel & Dense Sand", label: "Gravel & Dense Sand" },
      { value: "Weathered Rock / Adobe / Hardpan", label: "Weathered Rock / Adobe / Hardpan" },
    ],
  },
  {
    key: "excavationVolume",
    label: "c. Total Volume to be Excavated (Cubic Meters - m³)",
    type: "number",
    placeholder: "e.g. 120",
    required: true,
    helperText: "Used by the Municipal Engineering Office to compute excavation fees per cubic meter.",
  },
  {
    key: "maxDepth",
    label: "d. Maximum Depth of Excavation (Meters)",
    type: "number",
    placeholder: "e.g. 2.5",
    required: true,
    helperText: "Excavations exceeding 1.50m require engineered shoring and bracing plans.",
  },
  {
    key: "supervisingEngineer",
    label: "e. Supervising Civil / Geotechnical Engineer & PRC No.",
    type: "text",
    placeholder: "e.g. Engr. Juan Santos - PRC #0123456",
    required: true,
  },
  {
    key: "spoilDisposalSite",
    label: "f. Designated Spoil / Excavated Earth Disposal Location",
    type: "text",
    placeholder: "e.g. On-site backfilling / Designated private fill area",
    required: true,
  },
];

const EXCAVATION_DOCUMENT_SLOTS: PermitDocumentSlot[] = [
  {
    key: "excavationPlans",
    label: "Signed & Sealed Excavation, Trenching & Shoring Plans",
    required: true,
    agencyBadge: "Civil Engineer",
    description: "Detailed excavation layout, cross-sections, depth profiles, and shoring/slope protection signed and sealed by a Civil Engineer.",
  },
  {
    key: "proofOfOwnership",
    label: "Certified True Copy of TCT / Proof of Lot Ownership",
    required: true,
    agencyBadge: "Registry of Deeds",
    description: "Transfer Certificate of Title (TCT), Deed of Absolute Sale, or approved Cadastral Survey Plan.",
  },
  {
    key: "taxDeclarationAndReceipt",
    label: "Tax Declaration & Latest Real Property Tax Receipt",
    required: true,
    agencyBadge: "Assessor / Treasury",
    description: "Certified Tax Declaration and current year Official Receipt of Real Property Tax (Amilyar).",
  },
  {
    key: "billOfMaterials",
    label: "Itemized Bill of Materials & Earthworks Cost Estimate",
    required: true,
    agencyBadge: "Civil Engineer",
    description: "Detailed volume computation and cost estimate for excavation, hauling, and shoring works.",
  },
  {
    key: "safetyAndBarricadePlan",
    label: "Excavation Safety, Barricade & Traffic Management Plan",
    required: true,
    agencyBadge: "DOLE / Engineering",
    description: "Safety enclosure layout, warning signage, and protection for pedestrians and adjacent properties.",
  },
  {
    key: "barangayClearance",
    label: "Barangay Clearance for Excavation & Earthworks",
    required: true,
    agencyBadge: "Barangay Hall",
    description: "Barangay certification interposing no objection to the excavation and soil hauling activities.",
  },
  {
    key: "ptrPrcId",
    label: "Valid PRC ID & Current PTR of Supervising Civil Engineer",
    required: true,
    agencyBadge: "PRC / Professional",
    description: "Clear copy of the supervising engineer's PRC license and Professional Tax Receipt with 3 specimen signatures.",
  },
  {
    key: "adjoiningOwnersNotice",
    label: "Notarized Notice / Consent of Adjoining Lot Owners",
    required: true,
    agencyBadge: "Notary Public",
    description: "Proof of written notification and safety undertaking for adjacent property owners.",
  },
  {
    key: "soilTestReport",
    label: "Geotechnical / Soil Boring Investigation Report (Optional)",
    required: false,
    agencyBadge: "Geotechnical Lab",
    description: "Required for deep excavations (over 3.0m) or multi-storey building foundations.",
  },
  {
    key: "utilityClearance",
    label: "Underground Utility / Road Restoration Clearance (Optional)",
    required: false,
    agencyBadge: "Waterworks / DPWH",
    description: "Required if trenching crosses or adjoins municipal roads, sidewalks, or water/power utility lines.",
  },
];

export default function ExcavationPermitPage() {
  return (
    <EngineeringPermitPortal
      breadcrumbLabel="Excavation and Ground Permit"
      titleWord1="EXCAVATION & GROUND"
      titleWord2="PERMIT"
      portalSubtitle="Earthworks, Trenching & Ground Compliance Portal"
      charterProcessTitle="Based on Municipal Excavation and Ground Preparation Permit Process"
      charterComplianceQuote="Compliant with PD 1096 (National Building Code Rule IX - Excavation & Foundation), RA 11032 (EODB Act), and RA 10173 (Data Privacy Act). Ensure all plans and safety undertakings are duly signed and notarized where applicable."
      guideRequirements={EXCAVATION_GUIDE_REQUIREMENTS}
      catalogAuthorities={[
        { label: "Licensed Civil / Geotechnical Engineers", count: 2 },
        { label: "Registry of Deeds", count: 1 },
        { label: "Assessor & Treasury Office", count: 2 },
        { label: "Barangay Hall", count: 1 },
        { label: "Notary Public / Adjoining Owners", count: 1 },
        { label: "DOLE / Utility Clearances", count: 1 },
      ]}
      customFields={EXCAVATION_CUSTOM_FIELDS}
      documentSlots={EXCAVATION_DOCUMENT_SLOTS}
      storagePrefix="excavation_permit"
    />
  );
}

