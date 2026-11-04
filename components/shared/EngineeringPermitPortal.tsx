/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Book,
  CheckCircle,
  ClipboardList,
  FileSignature,
  FileText,
  Home,
  Landmark,
  MapPin,
  Ruler,
  Scroll,
  UploadCloud,
  User,
  Wallet,
  AlertCircle,
  Building2,
  CheckCircle2,
  Upload,
  Shield,
  UserCheck,
  Clock,
  CreditCard,
  QrCode,
  Receipt
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { configuredBarangays } from "@/lib/utils/lgu";
import { getCurrentUserResident, getSystemSettingAction } from "@/app/admin/transactions/actions";
import { getDownloadableForms, type DownloadableForm } from "@/app/admin/engineer/forms/actions";
import DocumentViewerModal from "@/components/shared/DocumentViewerModal";
import PremiumDocumentUpload from "@/components/shared/PremiumDocumentUpload";
import SecureIdleTimer from "@/components/shared/SecureIdleTimer";
import PrivacyTermsModal from "@/components/shared/PrivacyTermsModal";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const STEPS = [
  { id: "GUIDE", label: "Guide", icon: ClipboardList },
  { id: "PROFILE", label: "Profile", icon: User },
  { id: "DOCUMENTS", label: "Upload", icon: Upload },
  { id: "EVALUATION", label: "Evaluation", icon: Building2 },
  { id: "BFP", label: "Treasury", icon: Landmark },
  { id: "SUBMIT", label: "Submit", icon: CheckCircle2 },
];

export interface PermitGuideItem {
  id: number;
  title: string;
  office: string;
  icon: React.ReactNode;
  steps: string[];
  infoLabel: string;
  infoText: string;
}

export interface PermitDocumentSlot {
  key: string;
  label: string;
  required: boolean;
  agencyBadge: string;
  description: string;
}

export interface PermitCustomField {
  key: string;
  label: string;
  type: "text" | "number" | "select" | "textarea";
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
  helperText?: string;
}

export interface EngineeringPermitPortalProps {
  breadcrumbLabel: string;
  titleWord1: string;
  titleWord2: string;
  portalSubtitle: string;
  charterProcessTitle: string;
  charterComplianceQuote: string;
  guideRequirements: PermitGuideItem[];
  catalogAuthorities: { label: string; count: number }[];
  customFields: PermitCustomField[];
  documentSlots: PermitDocumentSlot[];
  storagePrefix: string;
}

export default function EngineeringPermitPortal({
  breadcrumbLabel,
  titleWord1,
  titleWord2,
  portalSubtitle,
  charterProcessTitle,
  charterComplianceQuote,
  guideRequirements,
  catalogAuthorities,
  customFields,
  documentSlots,
  storagePrefix,
}: EngineeringPermitPortalProps) {
  const router = useRouter();
  const [themeColor, setThemeColor] = useState("var(--primary-theme)");
  const [currentStep, setCurrentStep] = useState("GUIDE");
  const [maxStepIdx, setMaxStepIdx] = useState(0);
  const [hasReadGuide, setHasReadGuide] = useState(true);
  const [loading, setLoading] = useState(true);
  const [residentData, setResidentData] = useState<any>(null);
  const [downloadableForms, setDownloadableForms] = useState<DownloadableForm[]>([]);

  // Form & Profile State
  const [idChoice, setIdChoice] = useState<"PROFILE" | "UPLOAD">("PROFILE");
  const [newIdFile, setNewIdFile] = useState<File | null>(null);
  const [newIdFileBack, setNewIdFileBack] = useState<File | null>(null);
  const [siteHouseNo, setSiteHouseNo] = useState("");
  const [siteStreet, setSiteStreet] = useState("");
  const [siteBarangay, setSiteBarangay] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [isLotOwner, setIsLotOwner] = useState("Yes");
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  // Uploads State
  const [activeDocTab, setActiveDocTab] = useState<"REQUIREMENTS" | "PERMITS">("REQUIREMENTS");
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File | null>>({});
  const [previewUrls, setPreviewUrls] = useState<Record<string, string | null>>({});
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Viewer Modal State
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerFile, setViewerFile] = useState<File | null>(null);
  const [viewerUrl, setViewerUrl] = useState<string | null>(null);
  const [viewerTitle, setViewerTitle] = useState("");

  useEffect(() => {
    const idx = STEPS.findIndex((s) => s.id === currentStep);
    if (idx > maxStepIdx) {
      setMaxStepIdx(idx);
    }
  }, [currentStep, maxStepIdx]);

  useEffect(() => {
    async function init() {
      try {
        const [themeRes, resData, formsRes] = await Promise.all([
          getSystemSettingAction("theme_color"),
          getCurrentUserResident(),
          getDownloadableForms(),
        ]);

        if (themeRes.success && themeRes.data) {
          setThemeColor(themeRes.data);
        }
        if (resData.success && resData.data) {
          setResidentData(resData.data);
          if (resData.data.barangay) setSiteBarangay(resData.data.barangay);
          if (resData.data.street) setSiteStreet(resData.data.street);
          if (resData.data.houseNumber) setSiteHouseNo(String(resData.data.houseNumber));
        }
        if (formsRes.success && formsRes.data) {
          setDownloadableForms(formsRes.data);
        }

        // Restore draft if available
        try {
          const saved = localStorage.getItem(`${storagePrefix}_draft`);
          if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.siteHouseNo) setSiteHouseNo(parsed.siteHouseNo);
            if (parsed.siteStreet) setSiteStreet(parsed.siteStreet);
            if (parsed.siteBarangay) setSiteBarangay(parsed.siteBarangay);
            if (parsed.estimatedCost) setEstimatedCost(parsed.estimatedCost);
            if (parsed.isLotOwner) setIsLotOwner(parsed.isLotOwner);
            if (parsed.fieldValues) setFieldValues(parsed.fieldValues);
          }
        } catch {
          // ignore localStorage errors
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [storagePrefix]);

  // Save draft to localStorage
  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(
        `${storagePrefix}_draft`,
        JSON.stringify({
          siteHouseNo,
          siteStreet,
          siteBarangay,
          estimatedCost,
          isLotOwner,
          fieldValues,
        })
      );
    } catch {
      // ignore
    }
  }, [siteHouseNo, siteStreet, siteBarangay, estimatedCost, isLotOwner, fieldValues, loading, storagePrefix]);

  const handleFileSelect = (key: string, file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setUploadedFiles((prev) => ({ ...prev, [key]: file }));
    setPreviewUrls((prev) => ({ ...prev, [key]: objectUrl }));
    toast.success("Document attached successfully!");
  };

  const handleClearFile = (key: string) => {
    setUploadedFiles((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setPreviewUrls((prev) => {
      const next = { ...prev };
      if (next[key]) URL.revokeObjectURL(next[key]!);
      delete next[key];
      return next;
    });
  };

  const handleViewDocument = (key: string, label: string) => {
    const file = uploadedFiles[key] || null;
    const url = previewUrls[key] || null;
    if (file || url) {
      setViewerFile(file);
      setViewerUrl(url);
      setViewerTitle(label);
      setViewerOpen(true);
    }
  };

  const mandatorySlots = documentSlots.filter((s) => s.required);
  const optionalSlots = documentSlots.filter((s) => !s.required);
  const uploadedMandatoryCount = mandatorySlots.filter((s) => !!uploadedFiles[s.key]).length;

  const handleProceedFromProfile = () => {
    setShowValidationErrors(true);
    if (idChoice === "UPLOAD" && !newIdFile) {
      toast.error("Please upload the Front Side of your Valid Government ID.");
      return;
    }
    if (!siteBarangay) {
      toast.error("Please select the Barangay for the project location.");
      return;
    }
    if (!siteStreet.trim()) {
      toast.error("Please enter the Street / Purok for the project location.");
      return;
    }
    if (!estimatedCost.trim()) {
      toast.error("Please enter the Estimated Project Cost.");
      return;
    }
    for (const field of customFields) {
      if (field.required && !fieldValues[field.key]?.trim()) {
        toast.error(`Please fill in "${field.label}".`);
        return;
      }
    }
    setShowValidationErrors(false);
    setCurrentStep("DOCUMENTS");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitApplication = () => {
    if (uploadedMandatoryCount < mandatorySlots.length) {
      setShowValidationErrors(true);
      toast.error(`Please upload all ${mandatorySlots.length} required documents before submitting.`);
      return;
    }
    if (!privacyAccepted) {
      setIsPrivacyModalOpen(true);
      return;
    }
    finalizeSubmission();
  };

  const finalizeSubmission = () => {
    const refId = `ENG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setSubmittedRef(refId);
    setMaxStepIdx(5);
    toast.success(`${breadcrumbLabel} application submitted for Engineering Evaluation!`);
    setCurrentStep("EVALUATION");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCatalogDocs = catalogAuthorities.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-0 pb-8 space-y-12 pb-32 font-sans">
      <SecureIdleTimer />
      <PrivacyTermsModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        onAccept={() => {
          setPrivacyAccepted(true);
          setIsPrivacyModalOpen(false);
          finalizeSubmission();
        }}
        onDecline={() => {
          setIsPrivacyModalOpen(false);
          toast.info("Data Privacy agreement is required to submit permit applications.");
        }}
        themeColor={themeColor}
      />
      <DocumentViewerModal
        isOpen={viewerOpen}
        onClose={() => {
          setViewerOpen(false);
          setViewerFile(null);
          setViewerUrl(null);
        }}
        file={viewerFile}
        fileUrl={viewerUrl}
        title={viewerTitle}
        themeColor="var(--primary-theme)"
      />

      {/* Header / Breadcrumb */}
      <div className="space-y-4 md:space-y-10">
        <div className="sticky top-[64px] sm:top-[80px] z-40 md:static -mx-4 md:mx-0 px-4 md:px-0 pt-2 md:pt-0">
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap whitespace-nowrap overflow-x-auto scrollbar-none max-w-full bg-white/80 dark:bg-white/5 backdrop-blur-md px-4 md:px-6 py-2 md:py-2.5 rounded-xl md:rounded-2xl border border-slate-200 dark:border-white/10 w-fit shadow-sm">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors italic">
                    <Home className="w-3.5 h-3.5 mb-0.5" />
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-slate-300 dark:text-white/10" />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/user/services" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors italic">
                    Services
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-slate-300 dark:text-white/10" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest italic text-primary">
                  {breadcrumbLabel}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 px-1 md:px-0">
          <div className="space-y-1 md:space-y-2">
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none select-none">
              {titleWord1}{" "}
              <span className="text-primary underline decoration-[6px] md:decoration-8 decoration-primary/20 underline-offset-[6px] md:underline-offset-[12px]">
                {titleWord2}
              </span>
            </h1>
            <p className="text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em] ml-1 md:ml-2 italic">
              {portalSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* 6-Step Progress Stepper */}
      <div className="grid grid-cols-6 gap-1.5 md:gap-4 relative px-1 md:px-2">
        {STEPS.map((step, idx) => {
          const isActive = currentStep === step.id;
          const isCompleted = idx <= Math.max(maxStepIdx, 5);
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              onClick={() => {
                if (isCompleted) {
                  setCurrentStep(step.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={cn(
                "flex flex-col items-center gap-2 md:gap-3 relative z-10 font-black cursor-pointer group",
                !isCompleted && "cursor-not-allowed opacity-50"
              )}
            >
              <div
                className={cn(
                  "w-11 h-11 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 border-2",
                  isActive
                    ? "bg-primary text-white border-primary shadow-[0_0_20px_rgba(var(--primary),0.3)] scale-105 md:scale-110"
                    : "bg-slate-100 dark:bg-white/5 text-slate-400 border-transparent group-hover:border-primary/30"
                )}
                style={
                  idx < STEPS.findIndex((s) => s.id === currentStep) && !isActive
                    ? {
                        backgroundColor: themeColor.startsWith("#") ? `${themeColor}1a` : "rgba(var(--primary), 0.1)",
                        color: themeColor,
                        borderColor: themeColor.startsWith("#") ? `${themeColor}4d` : "rgba(var(--primary), 0.3)",
                      }
                    : undefined
                }
              >
                <Icon className="w-4 h-4 md:w-7 md:h-7" />
              </div>
              <span
                className={cn(
                  "text-[7px] md:text-[10px] uppercase tracking-widest text-center italic hidden sm:block",
                  isActive ? "text-primary opacity-100 font-black" : "opacity-40 group-hover:opacity-100 transition-opacity"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="mt-4 md:mt-8 md:bg-white md:dark:bg-[#11131a] md:rounded-[2.5rem] md:border md:border-slate-200 md:dark:border-white/10 p-0 md:p-12 md:shadow-2xl relative md:overflow-hidden group/container min-h-[400px] md:min-h-[500px] flex flex-col">
        {/* STEP 1: GUIDE */}
        {currentStep === "GUIDE" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Citizen's Charter Reference */}
            <div className="bg-primary/5 border border-primary/20 p-6 rounded-[2rem] flex flex-col md:flex-row gap-4 md:items-center justify-between shadow-sm mb-12">
              <div className="space-y-1.5 text-left w-full">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest font-sans">
                  <Book className="w-3 h-3" /> Citizen's Charter
                </span>
                <h4 className="text-sm font-black tracking-widest text-slate-700 dark:text-white italic">
                  {charterProcessTitle}
                </h4>
                <div className="text-xs text-primary dark:text-primary/90 font-bold bg-primary/[0.02] border border-primary/10 p-4 rounded-xl mt-2 italic font-sans leading-relaxed">
                  &quot;{charterComplianceQuote}&quot;
                </div>
              </div>
            </div>

            {/* Requirements Guide Content */}
            <div className="space-y-3 md:space-y-4 text-center mb-8">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter leading-tight">
                Requirements <span className="text-primary italic">Guide</span>
              </h2>
              <p className="text-slate-500 font-medium italic text-xs md:text-lg uppercase tracking-widest max-w-2xl mx-auto">
                Review each requirement to see detailed step-by-step instructions.
              </p>
            </div>

            <div
              className="space-y-6 max-h-[600px] overflow-y-auto pr-2 md:pr-4 custom-scrollbar"
              onScroll={(e) => {
                const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
                if (Math.ceil(scrollTop + clientHeight) >= scrollHeight - 5) {
                  setHasReadGuide(true);
                }
              }}
            >
              {guideRequirements.map((req) => (
                <div
                  key={req.id}
                  className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm relative group hover:border-primary/30 transition-all duration-300"
                >
                  {/* Left Accent Border */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-50 group-hover:opacity-100 transition-opacity" />

                  <div className="p-6 md:p-8 pl-8 md:pl-10">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center">
                          {req.icon}
                        </div>
                        <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter italic text-lg md:text-xl">
                          {req.title}
                        </h3>
                      </div>
                      <div className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 font-bold text-[10px] uppercase tracking-widest px-4 py-2 rounded-full w-fit">
                        {req.office}
                      </div>
                    </div>

                    {/* Steps */}
                    <div className="space-y-4 mb-6">
                      {req.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex gap-4 items-start border-b border-dashed border-slate-200 dark:border-white/10 pb-4 last:border-0 last:pb-0"
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-black mt-0.5">
                            {idx + 1}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 font-medium text-sm leading-relaxed pt-0.5">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Info Footer */}
                    <div className="bg-primary/[0.03] rounded-xl p-4 flex items-start gap-3 border border-primary/10">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        <span className="font-bold text-primary uppercase tracking-wider text-[10px] mr-2">
                          {req.infoLabel}:
                        </span>
                        <span className="italic">{req.infoText}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Downloadable Forms Section */}
            {downloadableForms.length > 0 && (
              <div className="mt-8 mb-4">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-red-500" />
                  <h3 className="text-lg font-black uppercase tracking-widest text-slate-800 dark:text-white">
                    Downloadable Forms
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {downloadableForms.map((form) => (
                    <a
                      key={form.id}
                      href={form.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 bg-white dark:bg-[#1a1f2e] border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm hover:border-red-500 hover:shadow-md transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                          {form.name}
                        </p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">
                          Click to download
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Document Catalog Summary */}
            <div className="mt-8 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-[2rem] p-6 md:p-8">
              <div className="mb-6">
                <h3 className="flex items-center gap-2 font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg md:text-xl italic">
                  <Book className="w-5 h-5 text-primary" />
                  Document Catalog Summary
                </h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Total requirements: {totalCatalogDocs} documents from various issuing authorities
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm font-medium text-slate-700 dark:text-slate-300">
                {catalogAuthorities.map((auth, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" /> {auth.label} ({auth.count})
                  </div>
                ))}
              </div>

              {/* Valid ID Guidelines Callout Card */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col gap-4 text-left">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest font-sans">
                    <Shield className="w-3 h-3" /> Valid IDs Guidelines
                  </span>
                  <h4 className="text-sm font-black tracking-widest text-slate-800 dark:text-white italic">
                    Accepted Government-Issued IDs
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    When uploading your ID or bringing it to the municipal offices, make sure it is one of the following valid documents:
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">• Philippine National ID (PhilID / ePhilID)</div>
                  <div className="flex items-center gap-2">• Philippine Passport</div>
                  <div className="flex items-center gap-2">• Driver's License</div>
                  <div className="flex items-center gap-2">• UMID Card (SSS / GSIS)</div>
                  <div className="flex items-center gap-2">• PRC License</div>
                  <div className="flex items-center gap-2">• Postal ID</div>
                  <div className="flex items-center gap-2">• Voter's ID / Certificate</div>
                  <div className="flex items-center gap-2">• TIN Card</div>
                  <div className="flex items-center gap-2">• PhilHealth ID</div>
                  <div className="flex items-center gap-2">• Senior Citizen ID</div>
                  <div className="flex items-center gap-2">• PWD ID</div>
                  <div className="flex items-center gap-2">• Barangay Certification (with photo)</div>
                </div>
              </div>
            </div>

            {/* Next Button Action */}
            <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
              <button
                disabled={!hasReadGuide}
                onClick={() => {
                  setCurrentStep("PROFILE");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={cn(
                  "px-8 py-4 rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-3 transition-all w-full md:w-auto ml-auto cursor-pointer",
                  hasReadGuide
                    ? "bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/20"
                    : "bg-slate-300 text-slate-500 cursor-not-allowed dark:bg-white/10 dark:text-slate-400"
                )}
              >
                Proceed to Profile & Purpose
                <span className="text-xl leading-none">→</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PROFILE */}
        {currentStep === "PROFILE" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Header */}
            <div className="space-y-3 md:space-y-4 text-center mb-8">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter leading-tight flex items-center justify-center gap-4">
                <UserCheck className="w-10 h-10 md:w-12 md:h-12 text-slate-800 dark:text-white" />
                <span className="text-slate-800 dark:text-white">
                  Profile <span className="text-primary italic">Evaluation</span>
                </span>
              </h2>
              <p className="text-slate-500 font-medium italic text-xs md:text-lg uppercase tracking-widest max-w-2xl mx-auto">
                Verify your identity and provide the necessary project details. Fields marked with{" "}
                <span className="text-red-500 font-bold text-lg">*</span> are required.
              </p>
            </div>

            {/* Your Profile Card */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-2xl md:rounded-[2rem] p-6 md:p-8 relative group hover:border-primary/30 transition-all duration-300">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-50 group-hover:opacity-100 transition-opacity rounded-l-2xl" />
              <div className="flex items-center gap-2 mb-6">
                <Book className="w-5 h-5 text-primary" />
                <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg md:text-xl italic">
                  Your Profile (from Digital Data Gathering)
                </h3>
              </div>

              <div className="bg-blue-500/10 text-blue-700 dark:text-blue-400 text-xs py-3 px-4 rounded-xl flex items-start gap-2 border border-blue-500/20 mb-6">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  <b>Data Import Notice:</b> Your information was imported from the Digital Data Gathering module. Updates to your profile must be made through the separate Digital Data Gathering system.
                </p>
              </div>

              <div className="bg-white dark:bg-black/20 rounded-xl border border-slate-100 dark:border-white/5 p-6 relative overflow-hidden shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                    <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-md italic">
                      Personal Information
                    </h4>
                  </div>
                  <div className="bg-emerald-500/10 text-emerald-600 font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1 w-fit">
                    <CheckCircle2 className="w-3 h-3" /> Imported from your registration
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 uppercase text-sm">
                      {residentData?.firstName ? `${residentData.firstName} ${residentData.lastName || ""}` : "Juan Dela Cruz"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Age / Date of Birth</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 uppercase text-sm">
                      {residentData?.dateOfBirth
                        ? `${new Date().getFullYear() - new Date(residentData.dateOfBirth).getFullYear()} years old / ${new Date(residentData.dateOfBirth).toLocaleDateString()}`
                        : "Verified Resident"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 text-sm">
                      {residentData?.contactNumber || "0917-000-0000"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 text-sm">
                      {residentData?.user?.email || "resident@portal.gov.ph"}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Complete Address</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 uppercase text-sm">
                      {residentData?.barangay
                        ? `#${residentData.houseNumber || "1"} ${residentData.street || ""}, Brgy. ${residentData.barangay}, Municipality of E-LGU`
                        : "Poblacion, Municipality of E-LGU"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Government ID Card */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-2xl md:rounded-[2rem] p-6 md:p-8 mt-6 relative group hover:border-primary/30 transition-all duration-300">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-50 group-hover:opacity-100 transition-opacity rounded-l-2xl" />
              <div className="flex items-center gap-2 mb-4">
                <Book className="w-5 h-5 text-primary" />
                <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg md:text-xl italic">
                  Government ID <span className="text-red-500 text-xl">*</span>
                </h3>
              </div>

              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">
                You have an ID uploaded in your profile. Choose an option:
              </p>

              <div className="flex bg-slate-100 dark:bg-black/40 p-1 rounded-xl w-full md:w-fit mb-6 shadow-inner border border-slate-200 dark:border-white/5">
                <button
                  type="button"
                  onClick={() => setIdChoice("PROFILE")}
                  className={cn(
                    "flex items-center justify-center gap-2 flex-1 md:px-6 py-2.5 rounded-lg text-xs md:text-sm font-black uppercase tracking-widest transition-all cursor-pointer",
                    idChoice === "PROFILE"
                      ? "bg-white dark:bg-white/10 text-primary shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5"
                  )}
                >
                  <CheckCircle className="w-4 h-4" /> Use Profile ID
                </button>
                <button
                  type="button"
                  onClick={() => setIdChoice("UPLOAD")}
                  className={cn(
                    "flex items-center justify-center gap-2 flex-1 md:px-6 py-2.5 rounded-lg text-xs md:text-sm font-black uppercase tracking-widest transition-all cursor-pointer",
                    idChoice === "UPLOAD"
                      ? "bg-white dark:bg-white/10 text-primary shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5"
                  )}
                >
                  <Upload className="w-4 h-4" /> Upload New ID
                </button>
              </div>

              {idChoice === "PROFILE" ? (
                <div className="bg-white dark:bg-black/20 rounded-xl border border-slate-100 dark:border-white/5 p-5 flex flex-col gap-2 shadow-sm">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">
                    ID on file: <span className="font-medium text-slate-600">{residentData?.idType || "Philippine ID / Profile ID"}</span>
                  </p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">
                    Verified: <span className="font-bold text-emerald-500">Yes</span>
                  </p>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <PremiumDocumentUpload
                      label="Front Side"
                      required={true}
                      file={newIdFile}
                      onFileSelect={(file) => setNewIdFile(file)}
                      onClear={() => setNewIdFile(null)}
                      onView={() => {
                        if (newIdFile) {
                          setViewerFile(newIdFile);
                          setViewerTitle("Government ID - Front");
                          setViewerOpen(true);
                        }
                      }}
                      error={showValidationErrors && idChoice === "UPLOAD" && !newIdFile}
                      infoText="Upload Front Side (PDF/JPG/PNG)"
                    />
                  </div>
                  <div className="flex-1">
                    <PremiumDocumentUpload
                      label="Back Side (Optional)"
                      required={false}
                      file={newIdFileBack}
                      onFileSelect={(file) => setNewIdFileBack(file)}
                      onClear={() => setNewIdFileBack(null)}
                      onView={() => {
                        if (newIdFileBack) {
                          setViewerFile(newIdFileBack);
                          setViewerTitle("Government ID - Back");
                          setViewerOpen(true);
                        }
                      }}
                      infoText="Upload Back Side (PDF/JPG/PNG)"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Additional Information / Project Specifications */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-2xl md:rounded-[2rem] p-6 md:p-8 mt-6 relative group hover:border-primary/30 transition-all duration-300">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-50 group-hover:opacity-100 transition-opacity rounded-l-2xl" />
              <div className="flex items-center gap-2 mb-6">
                <Book className="w-5 h-5 text-primary" />
                <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg md:text-xl italic">
                  Additional Information & Technical Specifications
                </h3>
              </div>

              <div className="space-y-6">
                {/* Custom Permit Specific Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {customFields.map((field) => (
                    <div key={field.key} className={cn(field.type === "textarea" && "md:col-span-2")}>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        {field.label} {field.required && <span className="text-red-500 text-lg">*</span>}
                      </label>
                      {field.type === "select" && field.options ? (
                        <Select
                          value={fieldValues[field.key] || ""}
                          onValueChange={(val) => setFieldValues((prev) => ({ ...prev, [field.key]: val }))}
                        >
                          <SelectTrigger
                            className={cn(
                              "w-full !h-14 bg-white dark:bg-black/20 border rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer",
                              showValidationErrors && field.required && !fieldValues[field.key]
                                ? "border-red-500"
                                : "border-slate-200 dark:border-white/10"
                            )}
                          >
                            <SelectValue placeholder={field.placeholder || `Select ${field.label}`} />
                          </SelectTrigger>
                          <SelectContent className="bg-white dark:bg-[#11131a] border-slate-200 dark:border-white/10 rounded-xl">
                            {field.options.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : field.type === "textarea" ? (
                        <textarea
                          rows={3}
                          placeholder={field.placeholder}
                          value={fieldValues[field.key] || ""}
                          onChange={(e) => setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className={cn(
                            "w-full bg-white dark:bg-black/20 border rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none",
                            showValidationErrors && field.required && !fieldValues[field.key]
                              ? "border-red-500"
                              : "border-slate-200 dark:border-white/10"
                          )}
                        />
                      ) : (
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={fieldValues[field.key] || ""}
                          onChange={(e) => setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className={cn(
                            "w-full !h-14 bg-white dark:bg-black/20 border rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none",
                            showValidationErrors && field.required && !fieldValues[field.key]
                              ? "border-red-500"
                              : "border-slate-200 dark:border-white/10"
                          )}
                        />
                      )}
                      {field.helperText && (
                        <p className="text-[11px] text-slate-400 mt-1.5 italic">{field.helperText}</p>
                      )}
                    </div>
                  ))}

                  {/* Estimated Cost */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Estimated Project / Works Cost (PHP) <span className="text-red-500 text-lg">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 85,000"
                      value={estimatedCost}
                      onChange={(e) => setEstimatedCost(e.target.value)}
                      className={cn(
                        "w-full !h-14 bg-white dark:bg-black/20 border rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none",
                        showValidationErrors && !estimatedCost.trim()
                          ? "border-red-500"
                          : "border-slate-200 dark:border-white/10"
                      )}
                    />
                  </div>

                  {/* Lot Owner */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Is the applicant the registered owner of the lot? <span className="text-red-500 text-lg">*</span>
                    </label>
                    <Select value={isLotOwner} onValueChange={setIsLotOwner}>
                      <SelectTrigger className="w-full !h-14 bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer">
                        <SelectValue placeholder="Select Yes or No" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-[#11131a] border-slate-200 dark:border-white/10 rounded-xl">
                        <SelectItem value="Yes">Yes (Registered Lot Owner)</SelectItem>
                        <SelectItem value="No">No (Authorized Representative / Lessee)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Location of Construction */}
                <div className="pt-4 border-t border-slate-200/60 dark:border-white/10">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                    Location of Project / Works <span className="text-red-500 text-lg">*</span>
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 sm:flex-[0.25]">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        House / Lot No.
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 123"
                        value={siteHouseNo}
                        onChange={(e) => setSiteHouseNo(e.target.value)}
                        className="w-full !h-14 bg-white dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                      />
                    </div>
                    <div className="flex-1 sm:flex-[0.45]">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Street / Purok <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Bonifacio St."
                        value={siteStreet}
                        onChange={(e) => setSiteStreet(e.target.value)}
                        className={cn(
                          "w-full !h-14 bg-white dark:bg-black/20 border rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none",
                          showValidationErrors && !siteStreet.trim()
                            ? "border-red-500"
                            : "border-slate-200 dark:border-white/10"
                        )}
                      />
                    </div>
                    <div className="flex-1 sm:flex-[0.3]">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Barangay <span className="text-red-500">*</span>
                      </label>
                      <Select value={siteBarangay} onValueChange={setSiteBarangay}>
                        <SelectTrigger
                          className={cn(
                            "w-full !h-14 bg-white dark:bg-black/20 border rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer",
                            showValidationErrors && !siteBarangay
                              ? "border-red-500"
                              : "border-slate-200 dark:border-white/10"
                          )}
                        >
                          <SelectValue placeholder="Select Barangay" />
                        </SelectTrigger>
                        <SelectContent className="bg-white dark:bg-[#11131a] border-slate-200 dark:border-white/10 rounded-xl max-h-64">
                          {configuredBarangays.map((brgy) => (
                            <SelectItem key={brgy} value={brgy}>
                              {brgy}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
              <button
                type="button"
                onClick={() => {
                  setCurrentStep("GUIDE");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 px-5 py-2.5 border-2 border-slate-200 dark:border-white/20 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                ← Back to Requirements
              </button>
              <button
                type="button"
                onClick={handleProceedFromProfile}
                className="px-8 py-4 rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-3 transition-all w-full md:w-auto text-white hover:opacity-90 shadow-xl cursor-pointer"
                style={{
                  backgroundColor: themeColor,
                  boxShadow: themeColor.startsWith("#") ? `0 20px 25px -5px ${themeColor}30` : "0 20px 25px -5px rgba(var(--primary), 0.2)",
                }}
              >
                Next: Upload Requirements & Documents
                <span className="text-xl leading-none">→</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DOCUMENTS (UPLOAD) */}
        {currentStep === "DOCUMENTS" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-3 md:space-y-4 mb-8">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter leading-tight flex items-center gap-4">
                <UploadCloud className="w-10 h-10 md:w-12 md:h-12 text-slate-800 dark:text-white" />
                <span className="text-slate-800 dark:text-white">Upload Requirements & Documents</span>
              </h2>
              <p className="text-slate-500 font-medium text-xs md:text-sm uppercase tracking-widest">
                Upload all required technical plans and clearances. Files must be PDF, JPG, or PNG (max 15MB each).
              </p>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <div className="bg-slate-100/50 dark:bg-white/5 border-l-4 border-slate-800 dark:border-white p-4 rounded-r-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-slate-800 dark:text-white shrink-0" />
                <p className="text-xs md:text-sm font-medium text-slate-700 dark:text-slate-300">
                  <b>File Upload Rules:</b> Max 15MB per file · Allowed: .pdf, .jpg, .jpeg, .png only · Progress: {uploadedMandatoryCount} of {mandatorySlots.length} Mandatory Uploaded
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <button
                type="button"
                onClick={() => setActiveDocTab("REQUIREMENTS")}
                className={cn(
                  "flex-1 py-4 px-6 rounded-full font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-3 transition-all border w-full cursor-pointer",
                  activeDocTab === "REQUIREMENTS"
                    ? "text-white shadow-xl"
                    : "bg-white dark:bg-white/5 text-slate-500 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"
                )}
                style={
                  activeDocTab === "REQUIREMENTS"
                    ? {
                        backgroundColor: themeColor,
                        borderColor: themeColor,
                      }
                    : undefined
                }
              >
                <FileText className="w-4 h-4" />
                Mandatory Requirements ({mandatorySlots.length} items)
              </button>
              <button
                type="button"
                onClick={() => setActiveDocTab("PERMITS")}
                className={cn(
                  "flex-1 py-4 px-6 rounded-full font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-3 transition-all border w-full cursor-pointer",
                  activeDocTab === "PERMITS"
                    ? "text-white shadow-xl"
                    : "bg-white dark:bg-white/5 text-slate-500 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"
                )}
                style={
                  activeDocTab === "PERMITS"
                    ? {
                        backgroundColor: themeColor,
                        borderColor: themeColor,
                      }
                    : undefined
                }
              >
                <FileSignature className="w-4 h-4" />
                Supplementary Clearances ({optionalSlots.length} items)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeDocTab === "REQUIREMENTS" ? mandatorySlots : optionalSlots).map((slot) => {
                const file = uploadedFiles[slot.key] || null;
                const previewUrl = previewUrls[slot.key] || null;
                const isMissing = showValidationErrors && slot.required && !file;
                return (
                  <div key={slot.key} className="space-y-1.5">
                    <PremiumDocumentUpload
                      label={slot.label}
                      required={slot.required}
                      file={file}
                      previewUrl={previewUrl}
                      onFileSelect={(selectedFile) => handleFileSelect(slot.key, selectedFile)}
                      onClear={() => handleClearFile(slot.key)}
                      onView={() => handleViewDocument(slot.key, slot.label)}
                      error={isMissing ? "This document is required" : false}
                      infoText={`${slot.agencyBadge} • PDF/IMAGE`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Footer Buttons */}
            <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 pt-6 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setCurrentStep("PROFILE");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 px-5 py-2.5 border-2 border-slate-200 dark:border-white/20 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                ← Back to Profile
              </button>
              <button
                type="button"
                onClick={handleSubmitApplication}
                className="px-8 py-4 rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-3 transition-all w-full md:w-auto text-white hover:opacity-90 shadow-xl cursor-pointer"
                style={{
                  backgroundColor: themeColor,
                  boxShadow: themeColor.startsWith("#") ? `0 20px 25px -5px ${themeColor}30` : "0 20px 25px -5px rgba(var(--primary), 0.2)",
                }}
              >
                Submit for Engineering Evaluation
                <span className="text-xl leading-none">→</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: EVALUATION */}
        {currentStep === "EVALUATION" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-white dark:bg-black/20 rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-3">
                  <ClipboardList className="w-6 h-6 text-primary" />
                  Evaluation Status {submittedRef && <span className="text-primary font-mono text-sm">({submittedRef})</span>}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-500 w-fit">
                  {submittedRef ? "FOR EVALUATION" : "PENDING SUBMISSION"}
                </span>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-slate-700 dark:text-slate-300">Engineering Department Review</h3>
                  <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-slate-800 dark:text-white text-sm">
                        {submittedRef ? "Documents Under Engineering Review" : "Awaiting Document Submission"}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {submittedRef
                          ? `Your ${breadcrumbLabel} plans, safety clearances, and technical documents are being evaluated by the Municipal Engineering Office.`
                          : "Complete the Profile and Upload steps to queue your application for Municipal Engineering evaluation."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-slate-700 dark:text-slate-300">MPDC Zoning & Safety Verification</h3>
                  <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-500 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-slate-800 dark:text-white text-sm">Concurrent Departmental Verification</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Setback compliance, right-of-way clearances, and safety safeguards are verified in parallel with Engineering assessment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => setCurrentStep("DOCUMENTS")}
                className="bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 px-5 py-2.5 border-2 border-slate-200 dark:border-white/20 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                ← Back to Upload Documents
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep("BFP")}
                className="px-8 py-4 rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-3 transition-all text-white hover:opacity-90 shadow-xl cursor-pointer"
                style={{ backgroundColor: themeColor }}
              >
                Proceed to Treasury & Assessment →
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: TREASURY (BFP) */}
        {currentStep === "BFP" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-white dark:bg-black/20 rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-3 mb-6">
                <Landmark className="w-6 h-6 text-primary" />
                Treasury Status / Payment Processing
              </h2>

              <div className="border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <Receipt className="w-6 h-6 text-slate-700 dark:text-slate-300" />
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">Regulatory Order of Payment</h3>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">
                    Assessment Breakdown ({breadcrumbLabel})
                  </span>
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600 dark:text-slate-400">
                    <span>Engineering Processing & Filing Fee</span>
                    <span className="font-mono">Assessed upon Ocular Review</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600 dark:text-slate-400">
                    <span>Inspection & Safety Regulatory Fee</span>
                    <span className="font-mono">Per NBC Schedule of Fees</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/[0.03] space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-black text-sm uppercase italic text-slate-900 dark:text-white">Online Payment</h5>
                        <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                          QRPh / GCash / Maya
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Once the Municipal Engineer endorses your Order of Payment, you can pay digitally via QRPh, GCash, or Maya.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl border-2 border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-black text-sm uppercase italic text-slate-900 dark:text-white">Walk-In Treasury</h5>
                        <span className="text-[8px] font-black uppercase tracking-widest text-primary">
                          Municipal Hall Counter
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Generate a Walk-In Queue Ticket to pay directly at the Municipal Treasury Office window.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => setCurrentStep("EVALUATION")}
                className="bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 px-5 py-2.5 border-2 border-slate-200 dark:border-white/20 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                ← Back to Evaluation
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep("SUBMIT")}
                className="px-8 py-4 rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-3 transition-all text-white hover:opacity-90 shadow-xl cursor-pointer"
                style={{ backgroundColor: themeColor }}
              >
                Proceed to Permit Release Status →
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: SUBMIT / RELEASE */}
        {currentStep === "SUBMIT" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-white dark:bg-black/20 rounded-2xl border border-slate-200 dark:border-white/10 p-10 shadow-sm text-center">
              <div className="w-20 h-20 bg-[#1e293b] dark:bg-white text-white dark:text-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">Application Status</h2>
              <p className="text-slate-500 text-sm font-medium mb-8 max-w-xl mx-auto">
                Your {breadcrumbLabel} application is processed through the Municipal Engineering Office. Once approved and paid, your official signed E-Copy will be available here for download.
              </p>

              <div className="max-w-2xl mx-auto border-2 border-dashed border-[#1e293b] dark:border-white/50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-center gap-4 bg-slate-50/50 dark:bg-white/5 mb-6">
                <div className="w-10 h-10 bg-[#1e293b] dark:bg-white text-white dark:text-slate-900 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-bold">Digital Copy</span> of your {breadcrumbLabel} will be available here upon release
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    You can view and download your approved permit directly from this page or under My Applications.
                  </p>
                </div>
              </div>

              <div className="max-w-2xl mx-auto bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg p-4 flex items-start gap-3 text-left">
                <Shield className="w-5 h-5 text-slate-600 dark:text-slate-400 shrink-0 mt-0.5" />
                <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    RA 10173 (Data Privacy Act of 2012) Compliance:
                  </span>{" "}
                  Your personal information is collected for engineering permit processing only and will not be shared with third parties without your consent.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
              <button
                type="button"
                onClick={() => {
                  setCurrentStep("BFP");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 px-5 py-2.5 border-2 border-slate-200 dark:border-white/20 rounded-full transition-colors shadow-sm cursor-pointer"
              >
                ← Back to Treasury & Zoning
              </button>
              <Button
                onClick={() => router.push("/user/services/requests")}
                className="rounded-full px-8 py-4 font-black uppercase tracking-widest text-xs text-white"
                style={{ backgroundColor: themeColor }}
              >
                Go to My Applications
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

