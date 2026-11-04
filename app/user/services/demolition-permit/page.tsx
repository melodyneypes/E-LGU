"use client";

import React from "react";
import {
  Ruler,
  FileText,
  Home,
  Wallet,
  Scroll,
  Zap,
  Users,
  Shield,
  FileSignature,
} from "lucide-react";
import EngineeringPermitPortal, {
  type PermitGuideItem,
  type PermitCustomField,
  type PermitDocumentSlot,
} from "@/components/shared/EngineeringPermitPortal";

const DEMOLITION_GUIDE_REQUIREMENTS: PermitGuideItem[] = [
  {
    id: 1,
    title: "Demolition Plan, Method Statement & Structural Shoring Plans signed by Civil Engineer",
    office: "Licensed Professionals",
    icon: <Ruler className="w-5 h-5 text-slate-500" />,
    steps: [
      "Hire a licensed Civil Engineer or Architect to inspect the structure to be demolished and prepare the Demolition Method Statement.",
      "Detail the step-by-step sequence of dismantling (top-down floor-by-floor removal), temporary shoring, and debris chutes.",
      "Ensure all plans are duly signed and sealed with valid PRC ID and current PTR details.",
      "Prepare 5 sets of plans and method statements for Engineering evaluation.",
    ],
    infoLabel: "Structural Safety",
    infoText: "Mechanical or heavy-equipment demolition requires engineered vibration and lateral stability safeguards for adjacent buildings.",
  },
  {
    id: 2,
    title: "Duly Accomplished & Notarized Demolition Permit Application Form",
    office: "Engineering Office / Notary",
    icon: <FileText className="w-5 h-5 text-slate-400" />,
    steps: [
      "Secure the official Demolition Permit Application Form from the Municipal Engineering Office.",
      "Have the form signed by the registered Property Owner and the Supervising Civil Engineer / Architect.",
      "Have the accomplished application form notarized before a Notary Public.",
    ],
    infoLabel: "Required Copies",
    infoText: "Submit 5 notarized copies to the Office of the Building Official.",
  },
  {
    id: 3,
    title: "Proof of Property Ownership (TCT) & Owner's Notarized Consent",
    office: "Register of Deeds",
    icon: <Home className="w-5 h-5 text-orange-400" />,
    steps: [
      "Secure a Certified True Copy of the Transfer Certificate of Title (TCT) covering the property.",
      "Verify that the building or structure to be demolished is within the titled parcel.",
      "If the applicant is a developer, buyer, or lessee, attach a Notarized Affidavit of Consent to Demolish signed by the registered owner.",
    ],
    infoLabel: "Important",
    infoText: "Also attach an Affidavit of Non-Tenancy certifying that no lawful tenants or occupants are arbitrarily displaced.",
  },
  {
    id: 4,
    title: "Real Property Tax (Amilyar) Clearance & Latest Official Receipt",
    office: "Assessor & Treasury Office",
    icon: <Wallet className="w-5 h-5 text-amber-500" />,
    steps: [
      "Obtain a Certified True Copy of the Building and Land Tax Declaration from the Municipal Assessor's Office.",
      "Settle all real property taxes up to the current quarter/year at the Municipal Treasury Office.",
      "Secure a Tax Clearance Certificate prior to permit issuance so the Assessor can update tax rolls after demolition.",
    ],
    infoLabel: "Tax Roll Update",
    infoText: "Once demolition is completed, present the certificate to the Assessor's Office to cancel the building's tax assessment.",
  },
  {
    id: 5,
    title: "Utility Disconnection Clearances (Electric, Water & Telecom)",
    office: "Utility Providers",
    icon: <Zap className="w-5 h-5 text-yellow-500" />,
    steps: [
      "Request official service disconnection and meter pull-out from the local Electric Cooperative / Utility Provider.",
      "Request main water line shut-off and meter disconnection from the Local Waterworks District.",
      "Obtain official Certificates of Disconnection to ensure zero live wires or pressurized pipes during demolition.",
    ],
    infoLabel: "Critical Safety Policy",
    infoText: "No demolition work may commence while electric power or water supply lines remain active inside the structure.",
  },
  {
    id: 6,
    title: "DOLE Construction Safety & Health Program (CSHP) & Perimeter Hoarding Plan",
    office: "DOLE / Safety Officer",
    icon: <Shield className="w-5 h-5 text-red-500" />,
    steps: [
      "Prepare a comprehensive Safety & Hazard Mitigation Program covering dust suppression, noise control, and PPE compliance.",
      "Include design details for a 2.40m perimeter board-up / protective hoarding and overhead pedestrian canopy.",
      "Secure DOLE CSHP concurrence for the demolition crew.",
    ],
    infoLabel: "Public Protection",
    infoText: "Mandatory under PD 1096 Rule III and Rule IX to protect passersby and neighboring properties from falling debris.",
  },
  {
    id: 7,
    title: "Written Notice to Adjoining Property Owners & Barangay Clearance",
    office: "Barangay Hall / Adjoining Owners",
    icon: <Users className="w-5 h-5 text-blue-500" />,
    steps: [
      "Serve written notice to all owners of immediately adjacent lots/structures at least 5–10 days before starting demolition.",
      "Secure signed acknowledgments from neighbors and present them to the Barangay Hall.",
      "Obtain a Barangay Demolition & Hauling Clearance covering debris truck schedules.",
    ],
    infoLabel: "Validity",
    infoText: "Barangay clearance is valid for 60 days. Ensure hauling hours comply with municipal traffic ordinances.",
  },
  {
    id: 8,
    title: "Valid PRC ID, PTR & Community Tax Certificate (Cedula)",
    office: "PRC / Treasury Office",
    icon: <FileSignature className="w-5 h-5 text-emerald-500" />,
    steps: [
      "Attach photocopies of the valid PRC ID and current year PTR of the supervising Civil Engineer or Architect.",
      "Include the applicant's current year Community Tax Certificate (Cedula) and valid Government ID.",
    ],
    infoLabel: "Processing Time",
    infoText: "Cedula is issued within 5–10 minutes at the Municipal Treasury Office.",
  },
];

const DEMOLITION_CUSTOM_FIELDS: PermitCustomField[] = [
  {
    key: "demolitionType",
    label: "a. Scope & Nature of Demolition",
    type: "select",
    required: true,
    options: [
      { value: "Total / Complete Demolition of Building", label: "Total / Complete Demolition of Building" },
      { value: "Partial / Selective Interior & Structural Demolition", label: "Partial / Selective Interior & Structural Demolition" },
      { value: "Removal of Dilapidated / Condemned Structure", label: "Removal of Dilapidated / Condemned Structure" },
      { value: "Site Clearing for New Construction", label: "Site Clearing for New Construction" },
      { value: "Dismantling of Warehouse / Industrial Shed / Ancillary Structure", label: "Dismantling of Warehouse / Industrial Shed / Ancillary Structure" },
    ],
  },
  {
    key: "demolitionMethod",
    label: "b. Primary Demolition Methodology",
    type: "select",
    required: true,
    options: [
      { value: "Manual Top-Down Dismantling (Hand Tools & Oxy-Acetylene)", label: "Manual Top-Down Dismantling (Hand Tools & Oxy-Acetylene)" },
      { value: "Combined Manual & Mechanical (Backhoe / Hydraulic Breaker)", label: "Combined Manual & Mechanical (Backhoe / Hydraulic Breaker)" },
      { value: "Full Mechanical / Heavy Equipment Demolition", label: "Full Mechanical / Heavy Equipment Demolition" },
    ],
  },
  {
    key: "totalFloorArea",
    label: "c. Total Floor Area to be Demolished (Square Meters - m²)",
    type: "number",
    placeholder: "e.g. 180",
    required: true,
    helperText: "Used to compute regulatory demolition fees per square meter.",
  },
  {
    key: "numberOfStoreys",
    label: "d. Number of Storeys of Structure to be Demolished",
    type: "number",
    placeholder: "e.g. 2",
    required: true,
  },
  {
    key: "supervisingEngineer",
    label: "e. Supervising Civil Engineer / Architect & PRC License No.",
    type: "text",
    placeholder: "e.g. Engr. Marco Villanueva - PRC #0098765",
    required: true,
  },
  {
    key: "debrisDisposalSite",
    label: "f. Designated Debris & Salvage Hauling / Disposal Site",
    type: "text",
    placeholder: "e.g. Accredited private material recovery & fill facility",
    required: true,
  },
];

const DEMOLITION_DOCUMENT_SLOTS: PermitDocumentSlot[] = [
  {
    key: "demolitionMethodPlan",
    label: "Signed & Sealed Demolition Plan & Method Statement",
    required: true,
    agencyBadge: "Civil Engineer",
    description: "Sequence of demolition, structural shoring plans, debris management, and dust/noise suppression signed and sealed by a Civil Engineer.",
  },
  {
    key: "demolitionApplicationForm",
    label: "Notarized Demolition Permit Application Form",
    required: true,
    agencyBadge: "Engineering / Notary",
    description: "Duly accomplished official demolition form signed by the Owner and Supervising Engineer.",
  },
  {
    key: "proofOfOwnership",
    label: "Certified True Copy of TCT & Affidavit of Non-Tenancy",
    required: true,
    agencyBadge: "Registry / Notary",
    description: "Proof of property ownership plus notarized Owner's Consent (if lessee) and Affidavit of Non-Tenancy.",
  },
  {
    key: "taxClearance",
    label: "Real Property Tax (Amilyar) Clearance & Tax Declaration",
    required: true,
    agencyBadge: "Assessor / Treasury",
    description: "Current fiscal year tax clearance and official receipt covering the building to be demolished.",
  },
  {
    key: "utilityDisconnection",
    label: "Electric & Water Utility Disconnection Certificates",
    required: true,
    agencyBadge: "Electric & Water Utilities",
    description: "Official clearance confirming that electric power and water lines have been safely disconnected.",
  },
  {
    key: "safetyProgram",
    label: "Safety & Hazard Mitigation Program (DOLE CSHP & Hoarding Plan)",
    required: true,
    agencyBadge: "DOLE / Safety",
    description: "Public safety plan, perimeter board-up details, pedestrian canopy, and DOLE CSHP.",
  },
  {
    key: "barangayAndNeighborNotice",
    label: "Barangay Demolition Clearance & Notice to Adjacent Owners",
    required: true,
    agencyBadge: "Barangay Hall",
    description: "Barangay clearance and signed proof of written notice served to immediately adjacent property owners.",
  },
  {
    key: "prcAndPtr",
    label: "Valid PRC ID & Current PTR of Supervising Civil Engineer",
    required: true,
    agencyBadge: "PRC / Professional",
    description: "Photocopy of valid PRC ID and current PTR with 3 specimen signatures.",
  },
  {
    key: "denrClearance",
    label: "DENR / Asbestos & Hazardous Material Handling Plan (Optional)",
    required: false,
    agencyBadge: "DENR / MENRO",
    description: "Required only if the old structure contains asbestos roofing/insulation or industrial chemical tanks.",
  },
  {
    key: "heritageClearance",
    label: "Cultural / Heritage Clearance for Structures Over 50 Years Old (Optional)",
    required: false,
    agencyBadge: "NCCA / Tourism",
    description: "Applicable only to vintage structures built more than 50 years ago under RA 10066.",
  },
];

export default function DemolitionPermitPage() {
  return (
    <EngineeringPermitPortal
      breadcrumbLabel="Demolition Permit"
      titleWord1="DEMOLITION"
      titleWord2="PERMIT"
      portalSubtitle="Structure Removal & Safety Compliance Portal"
      charterProcessTitle="Based on Municipal Demolition & Structure Removal Permit Process"
      charterComplianceQuote="Compliant with PD 1096 (National Building Code Rule III & Rule IX), DOLE Department Order No. 13 (CSHP), RA 11032 (EODB Act), and RA 10173 (Data Privacy Act). Ensure all utility disconnections and safety hoardings are verified prior to work."
      guideRequirements={DEMOLITION_GUIDE_REQUIREMENTS}
      catalogAuthorities={[
        { label: "Licensed Civil Engineer / Architect", count: 2 },
        { label: "Register of Deeds / Notary Public", count: 2 },
        { label: "Assessor & Treasury Office", count: 1 },
        { label: "Electric & Water Utility Providers", count: 1 },
        { label: "DOLE / Safety & Hoarding", count: 1 },
        { label: "Barangay Hall & Adjoining Owners", count: 1 },
      ]}
      customFields={DEMOLITION_CUSTOM_FIELDS}
      documentSlots={DEMOLITION_DOCUMENT_SLOTS}
      storagePrefix="demolition_permit"
    />
  );
}
