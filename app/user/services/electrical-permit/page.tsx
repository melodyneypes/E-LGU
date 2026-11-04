"use client";

import React from "react";
import {
  Zap,
  Ruler,
  FileText,
  Home,
  ClipboardList,
  Wallet,
  Scroll,
  Flame,
  FileSignature,
} from "lucide-react";
import EngineeringPermitPortal, {
  type PermitGuideItem,
  type PermitCustomField,
  type PermitDocumentSlot,
} from "@/components/shared/EngineeringPermitPortal";

const ELECTRICAL_GUIDE_REQUIREMENTS: PermitGuideItem[] = [
  {
    id: 1,
    title: "Electrical Plans, Riser Diagram & Schedule of Loads signed & sealed by PEE / REE",
    office: "Licensed Professionals",
    icon: <Zap className="w-5 h-5 text-yellow-500" />,
    steps: [
      "Hire a Professional Electrical Engineer (PEE) or Registered Electrical Engineer (REE) to design the electrical layout.",
      "Ensure the plans include the Lighting & Power Layout, Single-Line Riser Diagram, Schedule of Loads, and Short-Circuit Calculations.",
      "Have all sheets signed and sealed by the PEE in accordance with the latest Philippine Electrical Code (PEC).",
      "Prepare 5 complete blueprint sets and digital PDF copies for evaluation.",
    ],
    infoLabel: "PEC Standard",
    infoText: "Installations exceeding 20 amperes or 4kW total connected load require full PEE design analysis and voltage drop computation.",
  },
  {
    id: 2,
    title: "Duly Accomplished DPWH / NBC Electrical Permit Application Form",
    office: "Engineering Office",
    icon: <FileText className="w-5 h-5 text-slate-500" />,
    steps: [
      "Download or secure the standard Electrical Permit Application Form from the Municipal Engineering Office.",
      "Have the form signed by the Building/Property Owner, the Designing Professional Electrical Engineer (PEE), and the Electrical Practitioner in-charge of installation (PEE / REE / RME).",
      "Have the form notarized if required for commercial or industrial installations.",
    ],
    infoLabel: "Important",
    infoText: "Both the Design Engineer and Supervising Electrical Practitioner must affix their signatures and valid PRC details.",
  },
  {
    id: 3,
    title: "Bill of Materials, Electrical Specifications & Cost Estimate",
    office: "Electrical Engineer",
    icon: <Ruler className="w-5 h-5 text-blue-500" />,
    steps: [
      "Prepare an itemized Bill of Materials listing all conduits, wires/cables (THHN/THWN), panelboards, circuit breakers, and grounding rods.",
      "Specify PS/ICC certified electrical devices and protective equipment.",
      "Have the cost estimate signed and sealed by the supervising Electrical Engineer.",
    ],
    infoLabel: "Fee Basis",
    infoText: "Electrical permit fees are assessed based on total connected load (kVA/kW) and number of outlets/fixtures.",
  },
  {
    id: 4,
    title: "Valid PRC ID & Current PTR of PEE / REE / RME",
    office: "PRC / Treasury",
    icon: <FileSignature className="w-5 h-5 text-emerald-500" />,
    steps: [
      "Photocopy the valid PRC License ID and current year Professional Tax Receipt (PTR) of the signing Electrical Engineer and Master Electrician.",
      "Provide 3 specimen signatures in blue or black ink on the photocopy.",
    ],
    infoLabel: "Verification",
    infoText: "Licenses must be active and valid at the time of application filing.",
  },
  {
    id: 5,
    title: "Proof of Property Ownership or Approved Building Permit Reference",
    office: "Register of Deeds / Engineering",
    icon: <Home className="w-5 h-5 text-orange-400" />,
    steps: [
      "Attach a copy of your existing Building Permit (if applying for an accessory permit) or Certified True Copy of Land Title (TCT).",
      "If the applicant is a tenant or lessee, include a notarized Affidavit of Consent / Contract of Lease from the building owner.",
    ],
    infoLabel: "Note",
    infoText: "Standalone electrical permits for existing structures require a valid Tax Declaration or Barangay Residency Certification.",
  },
  {
    id: 6,
    title: "Latest Real Property Tax (RPT) Receipt & Community Tax Certificate (Cedula)",
    office: "Treasury Office",
    icon: <Wallet className="w-5 h-5 text-amber-500" />,
    steps: [
      "Proceed to the Municipal Treasury Office to secure your current year Community Tax Certificate (Cedula).",
      "Attach the latest Official Receipt of Real Property Tax payment for the building or lot.",
    ],
    infoLabel: "Processing Time",
    infoText: "10–15 minutes at the Municipal Treasury Office.",
  },
  {
    id: 7,
    title: "Barangay Clearance for Electrical Installation / Service Connection",
    office: "Barangay Hall",
    icon: <Scroll className="w-5 h-5 text-stone-500" />,
    steps: [
      "Visit the Barangay Hall where the house or building is situated.",
      "Request a Barangay Clearance specifically for Electrical Permit / Electric Cooperative Service Connection (CEI).",
      "Pay the barangay clearance fee and claim the signed certificate.",
    ],
    infoLabel: "Utility Requirement",
    infoText: "Required by local electric distribution utilities prior to meter installation and energization.",
  },
  {
    id: 8,
    title: "BFP Fire Safety Electrical Clearance",
    office: "Bureau of Fire Protection (BFP)",
    icon: <Flame className="w-5 h-5 text-red-500" />,
    steps: [
      "Submit your electrical layout for Fire Code compliance review (short-circuit protection, emergency lighting, and fire alarm wiring).",
      "Pay the Fire Code Electrical Fee and secure the BFP Electrical Clearance endorsement.",
    ],
    infoLabel: "Safety Compliance",
    infoText: "Compliant with RA 9514 (Revised Fire Code of the Philippines) to prevent electrical fire hazards.",
  },
];

const ELECTRICAL_CUSTOM_FIELDS: PermitCustomField[] = [
  {
    key: "electricalScope",
    label: "a. Scope of Electrical Work",
    type: "select",
    required: true,
    options: [
      { value: "New Electrical Installation & Service Entrance", label: "New Electrical Installation & Service Entrance" },
      { value: "Additional Load / Circuit Expansion", label: "Additional Load / Circuit Expansion" },
      { value: "Rewiring & Upgrade of Existing Electrical System", label: "Rewiring & Upgrade of Existing Electrical System" },
      { value: "Temporary Construction Power Connection", label: "Temporary Construction Power Connection" },
      { value: "Solar PV / Standby Generator Interconnection", label: "Solar PV / Standby Generator Interconnection" },
      { value: "Meter Relocation / Service Drop Upgrade", label: "Meter Relocation / Service Drop Upgrade" },
    ],
  },
  {
    key: "supplySystem",
    label: "b. Electric Supply & Phase Configuration",
    type: "select",
    required: true,
    options: [
      { value: "Single-Phase, 230V, 60Hz (2-Wire / 3-Wire)", label: "Single-Phase, 230V, 60Hz (2-Wire / 3-Wire)" },
      { value: "Three-Phase, 230V / 400V, 60Hz", label: "Three-Phase, 230V / 400V, 60Hz" },
      { value: "Solar Hybrid / Off-Grid System with Net Metering", label: "Solar Hybrid / Off-Grid System with Net Metering" },
    ],
  },
  {
    key: "totalConnectedLoad",
    label: "c. Total Connected Load (kVA / kW)",
    type: "number",
    placeholder: "e.g. 12.5",
    required: true,
    helperText: "Must match the Schedule of Loads on the signed Electrical Plan.",
  },
  {
    key: "mainBreakerRating",
    label: "d. Main Circuit Breaker Rating (Amperes - AT/AF)",
    type: "text",
    placeholder: "e.g. 100AT / 100AF, 2-Pole MCCB",
    required: true,
  },
  {
    key: "totalOutletsAndFixtures",
    label: "e. Total Number of Lighting & Convenience Outlets",
    type: "number",
    placeholder: "e.g. 45",
    required: true,
    helperText: "Total count of lighting fixtures, switches, convenience outlets, and special purpose outlets (ACU/WH).",
  },
  {
    key: "supervisingElectricalEngineer",
    label: "f. Supervising PEE / REE / RME Name & PRC License No.",
    type: "text",
    placeholder: "e.g. Engr. Roberto Reyes (PEE) - PRC #0054321",
    required: true,
  },
];

const ELECTRICAL_DOCUMENT_SLOTS: PermitDocumentSlot[] = [
  {
    key: "electricalPlans",
    label: "Signed & Sealed Electrical Plans, Riser Diagram & Schedule of Loads",
    required: true,
    agencyBadge: "PEE / REE",
    description: "Complete electrical plans, single-line diagram, load schedule, and design analysis signed and sealed by a PEE/REE.",
  },
  {
    key: "electricalApplicationForm",
    label: "Accomplished Electrical Permit Application Form",
    required: true,
    agencyBadge: "Engineering Office",
    description: "Standard DPWH/NBC Electrical Permit form signed by the Owner, Designing PEE, and Supervising Electrical Practitioner.",
  },
  {
    key: "billOfMaterials",
    label: "Electrical Bill of Materials & Technical Specifications",
    required: true,
    agencyBadge: "PEE / REE",
    description: "Itemized list of wires, conduits, panelboards, breakers, and grounding materials with cost estimate.",
  },
  {
    key: "prcAndPtr",
    label: "Valid PRC ID & Current PTR of PEE / REE / RME",
    required: true,
    agencyBadge: "PRC / Professional",
    description: "Photocopy of valid PRC licenses and current year PTRs with 3 specimen signatures.",
  },
  {
    key: "proofOfOwnership",
    label: "Proof of Property Ownership (TCT / Tax Dec / Building Permit)",
    required: true,
    agencyBadge: "Registry / Assessor",
    description: "Certified True Copy of TCT, Tax Declaration, or approved Building Permit for the structure.",
  },
  {
    key: "rptAndCedula",
    label: "Latest Real Property Tax Receipt & Cedula",
    required: true,
    agencyBadge: "Treasury Office",
    description: "Current year Real Property Tax Official Receipt and Community Tax Certificate (Cedula).",
  },
  {
    key: "barangayClearance",
    label: "Barangay Clearance for Electrical Installation",
    required: true,
    agencyBadge: "Barangay Hall",
    description: "Barangay certification for electrical wiring and utility service connection.",
  },
  {
    key: "shortCircuitAnalysis",
    label: "Short-Circuit & Voltage Drop Calculations (Optional)",
    required: false,
    agencyBadge: "PEE",
    description: "Required for commercial, industrial, or high-load installations exceeding 20kVA.",
  },
  {
    key: "utilityLoadApproval",
    label: "Electric Cooperative / Utility Service Pole Clearance (Optional)",
    required: false,
    agencyBadge: "Electric Utility",
    description: "Attach if applying for a dedicated transformer or three-phase primary line extension.",
  },
];

export default function ElectricalPermitPage() {
  return (
    <EngineeringPermitPortal
      breadcrumbLabel="Electrical Permit"
      titleWord1="ELECTRICAL"
      titleWord2="PERMIT"
      portalSubtitle="Electrical Installation & Load Compliance Portal"
      charterProcessTitle="Based on Municipal Electrical Permit & Certificate of Final Electrical Inspection (CFEI) Process"
      charterComplianceQuote="Compliant with RA 7920 (New Electrical Engineering Law), the Philippine Electrical Code (PEC), PD 1096 (National Building Code), and RA 11032 (EODB Act). Ensure all plans and load schedules are duly signed and sealed by an authorized Electrical Practitioner."
      guideRequirements={ELECTRICAL_GUIDE_REQUIREMENTS}
      catalogAuthorities={[
        { label: "Professional / Registered Electrical Engineer", count: 3 },
        { label: "PRC / Professional Licenses", count: 1 },
        { label: "Register of Deeds / Assessor", count: 1 },
        { label: "Treasury Office", count: 1 },
        { label: "Barangay Hall", count: 1 },
        { label: "Bureau of Fire Protection (BFP)", count: 1 },
      ]}
      customFields={ELECTRICAL_CUSTOM_FIELDS}
      documentSlots={ELECTRICAL_DOCUMENT_SLOTS}
      storagePrefix="electrical_permit"
    />
  );
}

