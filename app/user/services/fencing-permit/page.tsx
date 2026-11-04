"use client";

import React from "react";
import {
  Ruler,
  FileText,
  Home,
  Wallet,
  Scroll,
  MapPin,
  Shield,
  Compass,
} from "lucide-react";
import EngineeringPermitPortal, {
  type PermitGuideItem,
  type PermitCustomField,
  type PermitDocumentSlot,
} from "@/components/shared/EngineeringPermitPortal";

const FENCING_GUIDE_REQUIREMENTS: PermitGuideItem[] = [
  {
    id: 1,
    title: "Architectural & Structural Fencing Plans signed & sealed by Civil Engineer / Architect",
    office: "Licensed Professionals",
    icon: <Ruler className="w-5 h-5 text-slate-500" />,
    steps: [
      "Hire a licensed Civil Engineer or Architect to prepare the complete fencing plans (site development layout, elevations, footing & foundation sections, and lintel beam details).",
      "Ensure solid masonry walls along road frontages do not exceed 1.50 meters without semi-open grilles for street visibility.",
      "Have all sheets signed and sealed with valid PRC ID and current PTR details.",
      "Prepare 5 sets of plans alongside the itemized Bill of Materials and Cost Estimate.",
    ],
    infoLabel: "Height & Setback Rule",
    infoText: "Corner lots must incorporate a standard chaflan / corner cutoff to maintain clear sight distance for traffic.",
  },
  {
    id: 2,
    title: "Certified Lot Plan & Boundary Survey with Vicinity Map",
    office: "Geodetic Engineer",
    icon: <Compass className="w-5 h-5 text-blue-500" />,
    steps: [
      "Engage a licensed Geodetic Engineer to verify lot monuments (mojón) and property boundary lines.",
      "Obtain a Certified Lot Plan with Vicinity Map signed and sealed by the Geodetic Engineer.",
      "Confirm zero encroachment on adjacent lots, municipal sidewalks, or road right-of-way (RROW).",
    ],
    infoLabel: "Important",
    infoText: "Under no circumstances may any fence footing or column encroach upon the Road Right-of-Way (RROW).",
  },
  {
    id: 3,
    title: "Certified True Copy of Land Title (TCT / OCT) or Proof of Ownership",
    office: "Register of Deeds",
    icon: <Home className="w-5 h-5 text-orange-400" />,
    steps: [
      "Secure a Certified True Copy of the Transfer Certificate of Title (TCT) from the Registry of Deeds.",
      "If the applicant is not the registered title owner, attach a Notarized Deed of Absolute Sale, Contract of Lease, or Special Power of Attorney (SPA).",
    ],
    infoLabel: "Note",
    infoText: "For untitled parcels, an approved Cadastral Survey Plan with Tax Declaration is accepted.",
  },
  {
    id: 4,
    title: "Certified True Copy of Tax Declaration & Latest RPT Official Receipt",
    office: "Assessor & Treasury Office",
    icon: <Wallet className="w-5 h-5 text-amber-500" />,
    steps: [
      "Request a Certified True Copy of the Real Property Tax Declaration from the Municipal Assessor's Office.",
      "Pay the current calendar year Real Property Tax (Amilyar) at the Municipal Treasury Office.",
      "Secure the Official Receipt and Tax Clearance Certificate.",
    ],
    infoLabel: "Processing Time",
    infoText: "1–2 hours at the Municipal Hall. Bring a valid government ID.",
  },
  {
    id: 5,
    title: "Barangay Construction Clearance (Fencing)",
    office: "Barangay Hall",
    icon: <Scroll className="w-5 h-5 text-stone-500" />,
    steps: [
      "Visit the Barangay Hall where the property is located.",
      "Request a Barangay Construction Clearance for Fencing certifying the absence of boundary or neighborhood disputes.",
      "Pay the barangay clearance fee and claim the signed certification.",
    ],
    infoLabel: "Validity",
    infoText: "Valid for 60 days from issuance. Processed within 1 working day.",
  },
  {
    id: 6,
    title: "Locational / Zoning Clearance",
    office: "Zoning Office / MPDC",
    icon: <MapPin className="w-5 h-5 text-red-500" />,
    steps: [
      "Submit your Lot Plan, Vicinity Map, and Proof of Ownership to the Municipal Planning & Development Coordinator (MPDC).",
      "The Zoning Officer verifies road setback compliance and easement protection.",
      "Pay the zoning fee at the Treasury Office and claim the Locational Clearance.",
    ],
    infoLabel: "Setback Compliance",
    infoText: "Properties fronting National Highways require an additional DPWH Right-of-Way Clearance.",
  },
  {
    id: 7,
    title: "Itemized Bill of Materials & Cost Estimate",
    office: "Civil Engineer / Architect",
    icon: <FileText className="w-5 h-5 text-emerald-500" />,
    steps: [
      "Have your supervising Civil Engineer or Architect prepare the itemized Bill of Materials and Cost Estimate.",
      "Include linear meter length, maximum fence height, footing dimensions, and material specifications.",
      "Ensure the document is duly signed and sealed.",
    ],
    infoLabel: "Fee Basis",
    infoText: "Fencing permit fees are computed based on total linear length (meters) and fence height.",
  },
  {
    id: 8,
    title: "Valid Government ID, Cedula & DOLE CSHP",
    office: "Treasury Office / DOLE",
    icon: <Shield className="w-5 h-5 text-slate-500" />,
    steps: [
      "Secure a current year Community Tax Certificate (Cedula) from the Municipal Treasury Office.",
      "Provide clear copies of valid government-issued photo IDs of the applicant and supervising engineer.",
      "For electrified security fences, attach an Electrical Plan signed by a Professional Electrical Engineer (PEE).",
    ],
    infoLabel: "Safety Standard",
    infoText: "Barbed wire must be installed at least 2.00m above grade; electrified fences must use regulated non-lethal pulsed DC energizers.",
  },
];

const FENCING_CUSTOM_FIELDS: PermitCustomField[] = [
  {
    key: "fenceType",
    label: "a. Primary Fence Material / Design Type",
    type: "select",
    required: true,
    options: [
      { value: "Concrete Hollow Block (CHB) & Steel Grille", label: "Concrete Hollow Block (CHB) & Steel Grille" },
      { value: "Full Solid Reinforced Concrete / Masonry", label: "Full Solid Reinforced Concrete / Masonry" },
      { value: "Cyclone Wire Mesh & Galvanized Iron (GI) Post", label: "Cyclone Wire Mesh & Galvanized Iron (GI) Post" },
      { value: "Wrought Iron / Ornamental Architectural Metal", label: "Wrought Iron / Ornamental Architectural Metal" },
      { value: "Pre-cast Concrete Panel & Column Fencing", label: "Pre-cast Concrete Panel & Column Fencing" },
      { value: "Perimeter Wooden / Composite Interlink Fencing", label: "Perimeter Wooden / Composite Interlink Fencing" },
    ],
  },
  {
    key: "fenceSecurityFeature",
    label: "b. Perimeter Security Add-on (Electrified / Barbed Wire)",
    type: "select",
    required: true,
    options: [
      { value: "NONE", label: "Standard Perimeter (None / Plain Top)" },
      { value: "BARBED_WIRE", label: "Barbed Wire / Concertina Razor Wire (Min. 2.00m Height)" },
      { value: "ELECTRIFIED", label: "Electrified Security Fence (Pulsed DC Energizer)" },
      { value: "BOTH", label: "Both Barbed Wire & Electrified Security Fence" },
    ],
  },
  {
    key: "fenceLength",
    label: "c. Total Fencing Length (Linear Meters)",
    type: "number",
    placeholder: "e.g. 45",
    required: true,
    helperText: "Total perimeter length of the fence to be constructed.",
  },
  {
    key: "fenceHeight",
    label: "d. Maximum Fence Height (Meters)",
    type: "number",
    placeholder: "e.g. 1.8",
    required: true,
    helperText: "Solid walls along road frontages exceeding 1.50m require semi-open grilles.",
  },
  {
    key: "supervisingEngineer",
    label: "e. Supervising Civil Engineer / Architect & PRC License No.",
    type: "text",
    placeholder: "e.g. Engr. Carlos Mendoza - PRC #0076543",
    required: true,
  },
  {
    key: "lotPlanGeodeticEngineer",
    label: "f. Geodetic Engineer (Boundary Survey) & PRC License No.",
    type: "text",
    placeholder: "e.g. Engr. Elena Ramos (GE) - PRC #0011223",
    required: true,
  },
];

const FENCING_DOCUMENT_SLOTS: PermitDocumentSlot[] = [
  {
    key: "proofOfOwnership",
    label: "Proof of Land Ownership (TCT / OCT / Deed of Sale)",
    required: true,
    agencyBadge: "Registry of Deeds",
    description: "Certified True Copy of Transfer Certificate of Title (TCT/OCT), Notarized Deed of Sale, or Lease Contract.",
  },
  {
    key: "taxDeclaration",
    label: "Tax Declaration of Real Property",
    required: true,
    agencyBadge: "Municipal Assessor",
    description: "Latest Certified True Copy of the Real Property Tax Declaration for the subject land parcel.",
  },
  {
    key: "rptReceipt",
    label: "Current RPT Official Receipt & Tax Clearance",
    required: true,
    agencyBadge: "Municipal Treasury",
    description: "Official Receipt of Real Property Tax (Amilyar) payment for the current calendar year.",
  },
  {
    key: "lotPlan",
    label: "Certified Lot Plan & Boundary Survey",
    required: true,
    agencyBadge: "Geodetic Engineer",
    description: "Lot Plan with Vicinity Map signed and sealed by a licensed Geodetic Engineer certifying no encroachment.",
  },
  {
    key: "fencingPlans",
    label: "Architectural & Structural Fencing Plans",
    required: true,
    agencyBadge: "Civil Engineer / Architect",
    description: "Complete drawings (site layout, elevations, footing & lintel beam details) signed and sealed by a Civil Engineer or Architect.",
  },
  {
    key: "billOfMaterials",
    label: "Itemized Bill of Materials & Cost Estimate",
    required: true,
    agencyBadge: "Civil Engineer / Architect",
    description: "Detailed specification and cost estimates for materials and labor signed and sealed by a licensed professional.",
  },
  {
    key: "barangayClearance",
    label: "Barangay Construction Clearance (Fencing)",
    required: true,
    agencyBadge: "Barangay Hall",
    description: "Barangay Clearance certifying no boundary disputes with neighboring lot owners.",
  },
  {
    key: "governmentId",
    label: "Valid Government ID, Cedula & Professional PRC/PTR",
    required: true,
    agencyBadge: "PRC / Treasury",
    description: "Valid photo-bearing government ID, current Cedula, and supervising engineer's PRC ID & PTR.",
  },
  {
    key: "zoningClearance",
    label: "Locational / Zoning Clearance (Optional)",
    required: false,
    agencyBadge: "MPDC / Zoning",
    description: "Zoning / Locational clearance issued by the Municipal Planning & Development Office.",
  },
  {
    key: "electricalPlan",
    label: "Electrical Layout & Energizer Specification (Optional)",
    required: false,
    agencyBadge: "PEE",
    description: "Required for electrified fences: Wiring diagram, non-lethal pulsed energizer specs, and warning sign layout.",
  },
];

export default function FencingPermitPage() {
  return (
    <EngineeringPermitPortal
      breadcrumbLabel="Fencing Permit"
      titleWord1="FENCING"
      titleWord2="PERMIT"
      portalSubtitle="Perimeter Enclosure & Boundary Compliance Portal"
      charterProcessTitle="Based on Municipal Fencing & Perimeter Enclosure Permit Process"
      charterComplianceQuote="Compliant with PD 1096 (National Building Code), RA 11032 (EODB Act), and RA 10173 (Data Privacy Act). Ensure all boundary surveys, structural plans, and clearances are duly signed and notarized where applicable."
      guideRequirements={FENCING_GUIDE_REQUIREMENTS}
      catalogAuthorities={[
        { label: "Civil Engineer / Architect", count: 2 },
        { label: "Geodetic Engineer", count: 1 },
        { label: "Register of Deeds", count: 1 },
        { label: "Assessor & Treasury Office", count: 2 },
        { label: "Barangay Hall", count: 1 },
        { label: "Zoning / MPDC", count: 1 },
      ]}
      customFields={FENCING_CUSTOM_FIELDS}
      documentSlots={FENCING_DOCUMENT_SLOTS}
      storagePrefix="fencing_permit"
    />
  );
}
