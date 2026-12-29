import * as React from "react";

export interface GovIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export type GovIconCategory =
  | "governance"
  | "academic"
  | "documents"
  | "accessibility"
  | "workflow"
  | "interface";

function createGovIcon(displayName: string, body: React.ReactNode) {
  const Icon = React.forwardRef<SVGSVGElement, GovIconProps>(
    ({ size = 20, strokeWidth = 1.75, className, ...props }, ref) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={props["aria-label"] ? undefined : true}
        className={className}
        {...props}
      >
        {body}
      </svg>
    ),
  );
  Icon.displayName = displayName;
  return Icon;
}

/* Governance & Public Institutions (14) */
export const GovBuildingIcon = createGovIcon(
  "GovBuildingIcon",
  <>
    <path d="M3 21h18" />
    <path d="M5 21V9" />
    <path d="M9 21V9" />
    <path d="M15 21V9" />
    <path d="M19 21V9" />
    <path d="M2 9h20L12 3 2 9Z" />
  </>,
);

export const GovEmblemIcon = createGovIcon(
  "GovEmblemIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m12 6.5 1.55 3.15 3.45.5-2.5 2.45.6 3.45L12 14.4l-3.1 1.65.6-3.45-2.5-2.45 3.45-.5L12 6.5Z" />
  </>,
);

export const OfficialSealIcon = createGovIcon(
  "OfficialSealIcon",
  <>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" strokeDasharray="2 2" />
    <path d="M12 9.5v5" />
    <path d="M9.5 12h5" />
  </>,
);

export const CourthouseIcon = createGovIcon(
  "CourthouseIcon",
  <>
    <path d="M12 3v18" />
    <path d="M5 7h14" />
    <path d="M8 21h8" />
    <path d="M5 7 3 13h4L5 7Z" />
    <path d="m19 7-2 6h4l-2-6Z" />
  </>,
);

export const GavelIcon = createGovIcon(
  "GavelIcon",
  <>
    <path d="m14 13-7.5 7.5a1.5 1.5 0 0 1-2.12-2.12L11.88 11" />
    <path d="m16 16 4-4-8-8-4 4 8 8Z" />
    <path d="M14 21h7" />
  </>,
);

export const ShieldCheckIcon = createGovIcon(
  "ShieldCheckIcon",
  <>
    <path d="M12 3 4 6.5v5.5c0 5 3.4 8.5 8 9.8 4.6-1.3 8-4.8 8-9.8V6.5L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </>,
);

export const ShieldAlertIcon = createGovIcon(
  "ShieldAlertIcon",
  <>
    <path d="M12 3 4 6.5v5.5c0 5 3.4 8.5 8 9.8 4.6-1.3 8-4.8 8-9.8V6.5L12 3Z" />
    <path d="M12 8.5v4" />
    <path d="M12 16h.01" />
  </>,
);

export const VneidCardIcon = createGovIcon(
  "VneidCardIcon",
  <>
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <circle cx="8.5" cy="11" r="2" />
    <path d="M5.5 16c.8-1.5 2-2 3-2s2.2.5 3 2" />
    <path d="M14 9.5h4.5" />
    <path d="M14 13h4.5" />
    <path d="M14 16h3" />
  </>,
);

export const CitizenUserIcon = createGovIcon(
  "CitizenUserIcon",
  <>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </>,
);

export const DepartmentGroupIcon = createGovIcon(
  "DepartmentGroupIcon",
  <>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 19a6 6 0 0 1 12 0" />
    <circle cx="17" cy="9" r="2.2" />
    <path d="M16.5 14.5c2 0 4.5 1.1 4.5 4.5" />
  </>,
);

export const PublicPortalIcon = createGovIcon(
  "PublicPortalIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18" />
    <path d="M12 3a14 14 0 0 0 0 18" />
  </>,
);

export const HotlinePhoneIcon = createGovIcon(
  "HotlinePhoneIcon",
  <>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </>,
);

export const MegaphoneNoticeIcon = createGovIcon(
  "MegaphoneNoticeIcon",
  <>
    <path d="m3 11 14-5v12L3 13v-2Z" />
    <path d="M17 9a3 3 0 0 1 0 6" />
    <path d="M6.5 14.2 8 19h3l-1.5-4.3" />
  </>,
);

export const LandmarkFlagIcon = createGovIcon(
  "LandmarkFlagIcon",
  <>
    <path d="M5 21V4" />
    <path d="M5 4h12l-2 4.5L17 13H5" />
  </>,
);

/* Academic & University (12) */
export const UniversityIcon = createGovIcon(
  "UniversityIcon",
  <>
    <path d="M2 10 12 5l10 5-10 5-10-5Z" />
    <path d="M6 12v5c0 1.6 2.7 3 6 3s6-1.4 6-3v-5" />
    <path d="M22 10v6" />
  </>,
);

export const DiplomaIcon = createGovIcon(
  "DiplomaIcon",
  <>
    <rect x="3" y="4" width="18" height="13" rx="1.5" />
    <path d="M7 8.5h10" />
    <path d="M7 12h6" />
    <circle cx="16.5" cy="14" r="2.2" />
    <path d="M15.5 16v4l1-1 1 1v-4" />
  </>,
);

export const BookLibraryIcon = createGovIcon(
  "BookLibraryIcon",
  <>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
    <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 1.5v-16Z" />
  </>,
);

export const TimetableIcon = createGovIcon(
  "TimetableIcon",
  <>
    <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
    <path d="M8 2.5v4" />
    <path d="M16 2.5v4" />
    <path d="M3 9.5h18" />
    <path d="M8 13h2v2H8z" />
    <path d="M14 13h2v2h-2z" />
    <path d="M8 17h8" />
  </>,
);

export const TranscriptIcon = createGovIcon(
  "TranscriptIcon",
  <>
    <path d="M6 3h9l4 4v14H6V3Z" />
    <path d="M15 3v4h4" />
    <path d="M9 11h6" />
    <path d="M9 14.5h6" />
    <path d="M9 18h4" />
  </>,
);

export const TuitionFeeIcon = createGovIcon(
  "TuitionFeeIcon",
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18" />
    <path d="M7 15h4" />
    <path d="M15 15h2" />
  </>,
);

export const ResearchLabIcon = createGovIcon(
  "ResearchLabIcon",
  <>
    <path d="M9 3h6" />
    <path d="M10 3v5.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 8.5V3" />
    <path d="M7.5 14h9" />
  </>,
);

export const ScholarshipIcon = createGovIcon(
  "ScholarshipIcon",
  <>
    <circle cx="12" cy="9" r="5" />
    <path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5" />
  </>,
);

export const LectureHallIcon = createGovIcon(
  "LectureHallIcon",
  <>
    <rect x="3" y="4" width="18" height="11" rx="1.5" />
    <path d="M8 20h8" />
    <path d="M12 15v5" />
    <path d="M7 9.5h10" />
  </>,
);

export const CreditCalculatorIcon = createGovIcon(
  "CreditCalculatorIcon",
  <>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 7h8" />
    <path d="M8 11.5h2" />
    <path d="M14 11.5h2" />
    <path d="M8 15.5h2" />
    <path d="M14 15.5h2" />
  </>,
);

export const AdvisorAiIcon = createGovIcon(
  "AdvisorAiIcon",
  <>
    <rect x="4" y="6" width="16" height="12" rx="3" />
    <path d="M12 3v3" />
    <circle cx="9" cy="12" r="1.2" />
    <circle cx="15" cy="12" r="1.2" />
    <path d="M9.5 15.5h5" />
  </>,
);

export const CampusMapIcon = createGovIcon(
  "CampusMapIcon",
  <>
    <path d="M12 21s6.5-5.6 6.5-11A6.5 6.5 0 1 0 5.5 10c0 5.4 6.5 11 6.5 11Z" />
    <circle cx="12" cy="10" r="2.2" />
  </>,
);

/* Official Documents, Decree 30 & Digital Signatures (12) */
export const DecreeDocIcon = createGovIcon(
  "DecreeDocIcon",
  <>
    <path d="M6 3h9l4 4v14H6V3Z" />
    <path d="M15 3v4h4" />
    <path d="M9 9.5h6" />
    <path d="M9 13h6" />
    <path d="M9 16.5h3" />
    <circle cx="15.5" cy="17" r="1.8" />
  </>,
);

export const DigitalSignIcon = createGovIcon(
  "DigitalSignIcon",
  <>
    <path d="M4 19h16" />
    <path d="M5 15c2-3 4-3 5 0s3-3 5-1" />
    <path d="m14 5 4 4-6.5 6.5H7.5v-4L14 5Z" />
  </>,
);

export const DossierIcon = createGovIcon(
  "DossierIcon",
  <>
    <path d="M3 7a2 2 0 0 1 2-2h4.5l2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    <path d="M8 13h8" />
    <path d="M8 16h5" />
  </>,
);

export const ArchiveBoxIcon = createGovIcon(
  "ArchiveBoxIcon",
  <>
    <rect x="3" y="4" width="18" height="4" rx="1" />
    <path d="M4.5 8h15v11a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V8Z" />
    <path d="M9.5 12.5h5" />
  </>,
);

export const PrintA4Icon = createGovIcon(
  "PrintA4Icon",
  <>
    <path d="M7 8V3h10v5" />
    <rect x="3" y="8" width="18" height="8" rx="1.5" />
    <rect x="7" y="13" width="10" height="8" />
  </>,
);

export const StampVerifyIcon = createGovIcon(
  "StampVerifyIcon",
  <>
    <path d="M5 20h14" />
    <path d="M6 17h12v-2.5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 6 14.5V17Z" />
    <path d="M10 13V9.5a2 2 0 1 1 4 0V13" />
  </>,
);

export const AttachmentClipIcon = createGovIcon(
  "AttachmentClipIcon",
  <>
    <path d="m20.5 11.5-8.2 8.2a5 5 0 1 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-8.8 8.8a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
  </>,
);

export const UploadFileIcon = createGovIcon(
  "UploadFileIcon",
  <>
    <path d="M12 16V5" />
    <path d="m7.5 9.5 4.5-4.5 4.5 4.5" />
    <path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3" />
  </>,
);

export const DownloadFileIcon = createGovIcon(
  "DownloadFileIcon",
  <>
    <path d="M12 4v11" />
    <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
    <path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3" />
  </>,
);

export const DispatchInIcon = createGovIcon(
  "DispatchInIcon",
  <>
    <path d="M4 13h5l1.5 2.5h3L15 13h5v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-6Z" />
    <path d="M12 4v7" />
    <path d="m9 8 3 3 3-3" />
  </>,
);

export const DispatchOutIcon = createGovIcon(
  "DispatchOutIcon",
  <>
    <path d="M4 13h5l1.5 2.5h3L15 13h5v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-6Z" />
    <path d="M12 11V4" />
    <path d="m9 7 3-3 3 3" />
  </>,
);

export const AuditLogIcon = createGovIcon(
  "AuditLogIcon",
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 2.5L7 14" />
    <path d="M12 14h5" />
  </>,
);

/* Accessibility & Controls (10) */
export const FontScalePlusIcon = createGovIcon(
  "FontScalePlusIcon",
  <>
    <path d="m4 18 4.5-12L13 18" />
    <path d="M5.7 14h5.6" />
    <path d="M17.5 8v6" />
    <path d="M14.5 11h6" />
  </>,
);

export const FontScaleMinusIcon = createGovIcon(
  "FontScaleMinusIcon",
  <>
    <path d="m4 18 4.5-12L13 18" />
    <path d="M5.7 14h5.6" />
    <path d="M15 11h5.5" />
  </>,
);

export const ContrastIcon = createGovIcon(
  "ContrastIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none" />
  </>,
);

export const AccessibilityIcon = createGovIcon(
  "AccessibilityIcon",
  <>
    <circle cx="12" cy="5.5" r="2" />
    <path d="M5 9.5h14" />
    <path d="M12 9.5V15" />
    <path d="m9 20 3-5 3 5" />
  </>,
);

export const AudioReadIcon = createGovIcon(
  "AudioReadIcon",
  <>
    <path d="M4 10v4h4l5 4V6L8 10H4Z" />
    <path d="M16.5 9a4 4 0 0 1 0 6" />
    <path d="M19 6.5a7.5 7.5 0 0 1 0 11" />
  </>,
);

export const SunModeIcon = createGovIcon(
  "SunModeIcon",
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2" />
    <path d="M12 19.5v2" />
    <path d="M4.9 4.9l1.4 1.4" />
    <path d="M17.7 17.7l1.4 1.4" />
    <path d="M2.5 12h2" />
    <path d="M19.5 12h2" />
    <path d="M4.9 19.1l1.4-1.4" />
    <path d="M17.7 6.3l1.4-1.4" />
  </>,
);

export const MoonModeIcon = createGovIcon(
  "MoonModeIcon",
  <>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
  </>,
);

export const LanguageIcon = createGovIcon(
  "LanguageIcon",
  <>
    <path d="M4 6h10" />
    <path d="M9 4v2" />
    <path d="M6 6c0 4 2.5 7 6 9" />
    <path d="M12 6c-.5 3.5-3 6.5-6 8.5" />
    <path d="m14 19 3-8 3 8" />
    <path d="M15 16.5h4" />
  </>,
);

export const KeyboardFocusIcon = createGovIcon(
  "KeyboardFocusIcon",
  <>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <path d="M6 10h2" />
    <path d="M10 10h2" />
    <path d="M14 10h4" />
    <path d="M7 14h10" />
  </>,
);

export const EyeInspectIcon = createGovIcon(
  "EyeInspectIcon",
  <>
    <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
    <circle cx="12" cy="12" r="2.8" />
  </>,
);

/* Workflow, Data & UI Navigation (20) */
export const SearchIcon = createGovIcon(
  "SearchIcon",
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>,
);

export const CheckCircleIcon = createGovIcon(
  "CheckCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.3 2.3 4.7-4.8" />
  </>,
);

export const AlertTriangleIcon = createGovIcon(
  "AlertTriangleIcon",
  <>
    <path d="M12 3 2.5 19.5h19L12 3Z" />
    <path d="M12 9.5v4.5" />
    <path d="M12 17h.01" />
  </>,
);

export const InfoCircleIcon = createGovIcon(
  "InfoCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 10.5v5.5" />
    <path d="M12 7.5h.01" />
  </>,
);

export const XCircleIcon = createGovIcon(
  "XCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 9 6 6" />
    <path d="m15 9-6 6" />
  </>,
);

export const ClockSlaIcon = createGovIcon(
  "ClockSlaIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </>,
);

export const WorkflowRouteIcon = createGovIcon(
  "WorkflowRouteIcon",
  <>
    <circle cx="5.5" cy="6.5" r="2.5" />
    <circle cx="18.5" cy="17.5" r="2.5" />
    <path d="M8 6.5h4.5a3 3 0 0 1 3 3v5.5" />
    <path d="m13 13 2.5 2.5L18 13" />
  </>,
);

export const ChartBarIcon = createGovIcon(
  "ChartBarIcon",
  <>
    <path d="M4 20h16" />
    <rect x="6" y="11" width="3" height="9" />
    <rect x="11" y="6" width="3" height="14" />
    <rect x="16" y="14" width="3" height="6" />
  </>,
);

export const ChecklistIcon = createGovIcon(
  "ChecklistIcon",
  <>
    <path d="m4 7 1.5 1.5L8.5 5.5" />
    <path d="M11 7h9" />
    <path d="m4 12 1.5 1.5 3-3" />
    <path d="M11 12h9" />
    <path d="m4 17 1.5 1.5 3-3" />
    <path d="M11 17h9" />
  </>,
);

export const LockSecureIcon = createGovIcon(
  "LockSecureIcon",
  <>
    <rect x="5" y="11" width="14" height="9.5" rx="2" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </>,
);

export const BellAlertIcon = createGovIcon(
  "BellAlertIcon",
  <>
    <path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 1 0-9 0v3.5L6 16Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </>,
);

export const ChatSupportIcon = createGovIcon(
  "ChatSupportIcon",
  <>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9A1.5 1.5 0 0 1 18.5 16H9l-5 4v-4.5Z" />
    <path d="M8 9h8" />
    <path d="M8 12.5h5" />
  </>,
);

export const CopyCodeIcon = createGovIcon(
  "CopyCodeIcon",
  <>
    <rect x="9" y="9" width="11" height="11" rx="1.5" />
    <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
  </>,
);

export const ExternalLinkIcon = createGovIcon(
  "ExternalLinkIcon",
  <>
    <path d="M14 4h6v6" />
    <path d="M10 14 20 4" />
    <path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V7.5A1.5 1.5 0 0 1 5.5 6H10" />
  </>,
);

export const ChevronDownIcon = createGovIcon(
  "ChevronDownIcon",
  <path d="m6 9 6 6 6-6" />,
);

export const ChevronRightIcon = createGovIcon(
  "ChevronRightIcon",
  <path d="m9 6 6 6-6 6" />,
);

export const FilterFunnelIcon = createGovIcon(
  "FilterFunnelIcon",
  <path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" />,
);

export const SettingsGearIcon = createGovIcon(
  "SettingsGearIcon",
  <>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
  </>,
);

export const WeatherAlertIcon = createGovIcon(
  "WeatherAlertIcon",
  <>
    <path d="M6.5 16h11a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 7.2 7.5 4 4 0 0 0 6.5 16Z" />
    <path d="m12 13-2 4h3l-1 4" />
  </>,
);

export const MenuGridIcon = createGovIcon(
  "MenuGridIcon",
  <>
    <rect x="4" y="4" width="6" height="6" rx="1" />
    <rect x="14" y="4" width="6" height="6" rx="1" />
    <rect x="4" y="14" width="6" height="6" rx="1" />
    <rect x="14" y="14" width="6" height="6" rx="1" />
  </>,
);

export const GOV_ICONS = {
  GovBuildingIcon,
  GovEmblemIcon,
  OfficialSealIcon,
  CourthouseIcon,
  GavelIcon,
  ShieldCheckIcon,
  ShieldAlertIcon,
  VneidCardIcon,
  CitizenUserIcon,
  DepartmentGroupIcon,
  PublicPortalIcon,
  HotlinePhoneIcon,
  MegaphoneNoticeIcon,
  LandmarkFlagIcon,
  UniversityIcon,
  DiplomaIcon,
  BookLibraryIcon,
  TimetableIcon,
  TranscriptIcon,
  TuitionFeeIcon,
  ResearchLabIcon,
  ScholarshipIcon,
  LectureHallIcon,
  CreditCalculatorIcon,
  AdvisorAiIcon,
  CampusMapIcon,
  DecreeDocIcon,
  DigitalSignIcon,
  DossierIcon,
  ArchiveBoxIcon,
  PrintA4Icon,
  StampVerifyIcon,
  AttachmentClipIcon,
  UploadFileIcon,
  DownloadFileIcon,
  DispatchInIcon,
  DispatchOutIcon,
  AuditLogIcon,
  FontScalePlusIcon,
  FontScaleMinusIcon,
  ContrastIcon,
  AccessibilityIcon,
  AudioReadIcon,
  SunModeIcon,
  MoonModeIcon,
  LanguageIcon,
  KeyboardFocusIcon,
  EyeInspectIcon,
  SearchIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  InfoCircleIcon,
  XCircleIcon,
  ClockSlaIcon,
  WorkflowRouteIcon,
  ChartBarIcon,
  ChecklistIcon,
  LockSecureIcon,
  BellAlertIcon,
  ChatSupportIcon,
  CopyCodeIcon,
  ExternalLinkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  FilterFunnelIcon,
  SettingsGearIcon,
  WeatherAlertIcon,
  MenuGridIcon,
} as const;

export type GovIconName = keyof typeof GOV_ICONS;

export const GOV_ICON_NAMES = Object.keys(GOV_ICONS) as GovIconName[];

export const GOV_ICON_META: Record<
  GovIconName,
  { category: GovIconCategory; labelVi: string; labelEn: string }
> = {
  GovBuildingIcon: { category: "governance", labelVi: "Trụ sở cơ quan", labelEn: "Government Building" },
  GovEmblemIcon: { category: "governance", labelVi: "Biểu trưng quốc gia", labelEn: "National Emblem" },
  OfficialSealIcon: { category: "governance", labelVi: "Con dấu cơ quan", labelEn: "Official Seal" },
  CourthouseIcon: { category: "governance", labelVi: "Cân công lý", labelEn: "Justice Scales" },
  GavelIcon: { category: "governance", labelVi: "Pháp quy / Xét xử", labelEn: "Legal Gavel" },
  ShieldCheckIcon: { category: "governance", labelVi: "Xác thực an toàn", labelEn: "Verified Shield" },
  ShieldAlertIcon: { category: "governance", labelVi: "Cảnh báo an toàn", labelEn: "Security Alert" },
  VneidCardIcon: { category: "governance", labelVi: "Thẻ Định danh (SSO Mẫu)", labelEn: "Citizen Digital ID (Demo)" },
  CitizenUserIcon: { category: "governance", labelVi: "Công dân / Cá nhân", labelEn: "Citizen Profile" },
  DepartmentGroupIcon: { category: "governance", labelVi: "Phòng ban / Đơn vị", labelEn: "Department Group" },
  PublicPortalIcon: { category: "governance", labelVi: "Cổng thông tin", labelEn: "Public Portal" },
  HotlinePhoneIcon: { category: "governance", labelVi: "Đường dây nóng", labelEn: "Public Hotline" },
  MegaphoneNoticeIcon: { category: "governance", labelVi: "Thông báo công khai", labelEn: "Official Notice" },
  LandmarkFlagIcon: { category: "governance", labelVi: "Cột mốc / Hiệu kỳ", labelEn: "Official Flag" },
  UniversityIcon: { category: "academic", labelVi: "Đại học / Học thuật", labelEn: "University Cap" },
  DiplomaIcon: { category: "academic", labelVi: "Văn bằng / Chứng chỉ", labelEn: "Academic Diploma" },
  BookLibraryIcon: { category: "academic", labelVi: "Thư viện / Giáo trình", labelEn: "Academic Library" },
  TimetableIcon: { category: "academic", labelVi: "Thời khóa biểu", labelEn: "Academic Timetable" },
  TranscriptIcon: { category: "academic", labelVi: "Bảng điểm học phần", labelEn: "Student Transcript" },
  TuitionFeeIcon: { category: "academic", labelVi: "Học phí / Lệ phí", labelEn: "Tuition & Fees" },
  ResearchLabIcon: { category: "academic", labelVi: "Nghiên cứu khoa học", labelEn: "Research Lab" },
  ScholarshipIcon: { category: "academic", labelVi: "Học bổng / Khen thưởng", labelEn: "Scholarship Award" },
  LectureHallIcon: { category: "academic", labelVi: "Giảng đường", labelEn: "Lecture Hall" },
  CreditCalculatorIcon: { category: "academic", labelVi: "Tính tín chỉ / GPA", labelEn: "Credit Calculator" },
  AdvisorAiIcon: { category: "academic", labelVi: "Cố vấn AI", labelEn: "AI Advisor" },
  CampusMapIcon: { category: "academic", labelVi: "Cơ sở / Địa điểm", labelEn: "Campus Location" },
  DecreeDocIcon: { category: "documents", labelVi: "Văn bản NĐ30", labelEn: "Decree Document" },
  DigitalSignIcon: { category: "documents", labelVi: "Chữ ký số CA", labelEn: "Digital Signature" },
  DossierIcon: { category: "documents", labelVi: "Hồ sơ một cửa", labelEn: "One-Stop Dossier" },
  ArchiveBoxIcon: { category: "documents", labelVi: "Lưu trữ văn thư", labelEn: "Archive Box" },
  PrintA4Icon: { category: "documents", labelVi: "In khổ A4", labelEn: "Print A4" },
  StampVerifyIcon: { category: "documents", labelVi: "Đóng dấu ban hành", labelEn: "Official Stamp" },
  AttachmentClipIcon: { category: "documents", labelVi: "Tệp đính kèm", labelEn: "Attachment" },
  UploadFileIcon: { category: "documents", labelVi: "Nộp tệp hồ sơ", labelEn: "Upload File" },
  DownloadFileIcon: { category: "documents", labelVi: "Tải biểu mẫu", labelEn: "Download Form" },
  DispatchInIcon: { category: "documents", labelVi: "Văn bản đến", labelEn: "Incoming Dispatch" },
  DispatchOutIcon: { category: "documents", labelVi: "Văn bản đi", labelEn: "Outgoing Dispatch" },
  AuditLogIcon: { category: "documents", labelVi: "Nhật ký tra soát", labelEn: "Audit Log" },
  FontScalePlusIcon: { category: "accessibility", labelVi: "Tăng cỡ chữ A+", labelEn: "Increase Font A+" },
  FontScaleMinusIcon: { category: "accessibility", labelVi: "Giảm cỡ chữ A-", labelEn: "Decrease Font A-" },
  ContrastIcon: { category: "accessibility", labelVi: "Tương phản cao", labelEn: "High Contrast" },
  AccessibilityIcon: { category: "accessibility", labelVi: "Trợ năng công dân", labelEn: "Accessibility" },
  AudioReadIcon: { category: "accessibility", labelVi: "Đọc thông báo", labelEn: "Audio Reader" },
  SunModeIcon: { category: "accessibility", labelVi: "Chế độ sáng", labelEn: "Light Mode" },
  MoonModeIcon: { category: "accessibility", labelVi: "Chế độ tối", labelEn: "Dark Mode" },
  LanguageIcon: { category: "accessibility", labelVi: "Ngôn ngữ VI/EN", labelEn: "Language Switch" },
  KeyboardFocusIcon: { category: "accessibility", labelVi: "Điều hướng bàn phím", labelEn: "Keyboard Focus" },
  EyeInspectIcon: { category: "accessibility", labelVi: "Kiểm tra trực quan", labelEn: "Visual Inspect" },
  SearchIcon: { category: "workflow", labelVi: "Tra cứu", labelEn: "Search" },
  CheckCircleIcon: { category: "workflow", labelVi: "Hoàn thành / Hợp lệ", labelEn: "Completed" },
  AlertTriangleIcon: { category: "workflow", labelVi: "Cảnh báo / Khẩn", labelEn: "Warning" },
  InfoCircleIcon: { category: "workflow", labelVi: "Hướng dẫn", labelEn: "Information" },
  XCircleIcon: { category: "workflow", labelVi: "Từ chối / Lỗi", labelEn: "Rejected / Error" },
  ClockSlaIcon: { category: "workflow", labelVi: "Thời hạn xử lý SLA", labelEn: "SLA Clock" },
  WorkflowRouteIcon: { category: "workflow", labelVi: "Luồng luân chuyển", labelEn: "Workflow Route" },
  ChartBarIcon: { category: "workflow", labelVi: "Thống kê chỉ số", labelEn: "Statistics Chart" },
  ChecklistIcon: { category: "workflow", labelVi: "Thành phần hồ sơ", labelEn: "Checklist" },
  LockSecureIcon: { category: "workflow", labelVi: "Bảo mật HTTPS", labelEn: "Secure Lock" },
  BellAlertIcon: { category: "interface", labelVi: "Thông báo mới", labelEn: "Notifications" },
  ChatSupportIcon: { category: "interface", labelVi: "Hỗ trợ trực tuyến", labelEn: "Online Support" },
  CopyCodeIcon: { category: "interface", labelVi: "Sao chép mã", labelEn: "Copy Code" },
  ExternalLinkIcon: { category: "interface", labelVi: "Liên kết ngoài", labelEn: "External Link" },
  ChevronDownIcon: { category: "interface", labelVi: "Mở rộng", labelEn: "Chevron Down" },
  ChevronRightIcon: { category: "interface", labelVi: "Chi tiết", labelEn: "Chevron Right" },
  FilterFunnelIcon: { category: "interface", labelVi: "Bộ lọc", labelEn: "Filter" },
  SettingsGearIcon: { category: "interface", labelVi: "Cài đặt hệ thống", labelEn: "Settings" },
  WeatherAlertIcon: { category: "interface", labelVi: "Cảnh báo thiên tai", labelEn: "Weather Advisory" },
  MenuGridIcon: { category: "interface", labelVi: "Danh mục dịch vụ", labelEn: "Service Grid" },
};

export function GovIcon({
  name,
  ...props
}: GovIconProps & { name: GovIconName }) {
  const Component = GOV_ICONS[name];
  return <Component {...props} />;
}
