import * as React from "react";
import {
  Alert,
  AppointmentBooking,
  Badge,
  Button,
  CodeBlock,
  Input,
  Progress,
  type ButtonProps,
} from "@trungtien-org/gov-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import { COPY, type Locale } from "../i18n";
import { buildHref } from "../router";

export interface DocDetailSectionProps {
  slug: string;
  locale: Locale;
  onNavigatePath: (path: string) => void;
}

const parents = { ui: "components", block: "blocks", studio: "studios", template: "templates" } as const;

export function DocDetailSection({ slug, locale, onNavigatePath }: DocDetailSectionProps) {
  const [state, setState] = React.useState("ready");
  const [variant, setVariant] = React.useState<NonNullable<ButtonProps["variant"]>>("primary");
  const [alertTone, setAlertTone] = React.useState<"info" | "warning" | "success" | "danger">("warning");
  const [badgeTone, setBadgeTone] = React.useState<"primary" | "info" | "success" | "warning" | "danger">("primary");
  const [progressVal, setProgressVal] = React.useState(75);
  const [inputState, setInputState] = React.useState<"default" | "invalid" | "disabled">("default");
  const [inputValue, setInputValue] = React.useState("HS-042");
  const [submitted, setSubmitted] = React.useState(false);

  const index = ALL_SHOWCASE_ITEMS.findIndex((item) => item.slug === slug);
  const entry = ALL_SHOWCASE_ITEMS[index];
  const prev = ALL_SHOWCASE_ITEMS[index - 1];
  const next = ALL_SHOWCASE_ITEMS[index + 1];
  const parent = parents[entry.kind];
  const vi = locale === "vi";
  const t = COPY[locale];
  const registry = `https://trungtien-org.github.io/gov-ui/r/${slug}.json`;

  const link = (
    path: string,
    text: string,
    className = "text-[var(--gov-link)] hover:underline underline-offset-4",
  ) => (
    <a
      className={className}
      href={buildHref(path)}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigatePath(path);
      }}
    >
      {text}
    </a>
  );

  const isButton = slug === "button";
  const isBooking = slug === "appointment-booking";
  const isAlert = slug === "alert";
  const isBadge = slug === "badge";
  const isProgress = slug === "progress";
  const isInput = slug === "input";
  const hasPlaygroundControls = isButton || isBooking || isAlert || isBadge || isProgress || isInput;

  const isDirty =
    (isButton && (state !== "ready" || variant !== "primary" || submitted)) ||
    (isBooking && state !== "ready") ||
    (isAlert && alertTone !== "warning") ||
    (isBadge && badgeTone !== "primary") ||
    (isProgress && progressVal !== 75) ||
    (isInput && (inputState !== "default" || inputValue !== "HS-042"));

  const resetPlayground = () => {
    setState("ready");
    setVariant("primary");
    setAlertTone("warning");
    setBadgeTone("primary");
    setProgressVal(75);
    setInputState("default");
    setInputValue("HS-042");
    setSubmitted(false);
  };

  const label = vi ? "Nộp hồ sơ" : "Submit application";
  const states = [
    ["ready", vi ? "Mặc định" : "Default"],
    ...(isButton
      ? [
          ["loading", vi ? "Đang gửi" : "Loading"],
          ["disabled", vi ? "Vô hiệu hóa" : "Disabled"],
        ]
      : [["empty", vi ? "Hết chỗ" : "No availability"]]),
  ];

  const buttonVariants: Array<{ value: NonNullable<ButtonProps["variant"]>; vi: string; en: string }> = [
    { value: "primary", vi: "Chính (Primary)", en: "Primary" },
    { value: "outline", vi: "Viền (Outline)", en: "Outline" },
    { value: "secondary", vi: "Phụ (Secondary)", en: "Secondary" },
    { value: "danger", vi: "Cảnh báo (Danger)", en: "Danger" },
  ];

  const variantAttr = variant === "primary" ? "" : ` variant="${variant}"`;
  const code = isButton
    ? `<Button${variantAttr}${state === "ready" ? "" : ` ${state}`}>${label}</Button>`
    : isBooking
      ? `<AppointmentBooking locale="${locale}"${state === "empty" ? " slots={[]}" : ""} />`
      : isAlert
        ? `<Alert variant="${alertTone}" title="${vi ? "Thông báo mẫu" : "Sample notice"}">\n  ${vi ? "Nội dung hướng dẫn mẫu tại quầy Một cửa." : "Sample counter guidance message."}\n</Alert>`
        : isBadge
          ? `<Badge variant="${badgeTone}">${vi ? "Trạng thái mẫu" : "Sample status"}</Badge>`
          : isProgress
            ? `<Progress value={${progressVal}} label="${vi ? "Tiến độ xử lý hồ sơ mẫu" : "Sample dossier progress"}" />`
            : isInput
              ? `<Input value="${inputValue}"${inputState === "invalid" ? " aria-invalid" : ""}${inputState === "disabled" ? " disabled" : ""} />`
              : entry.code;

  const copy = { copyLabel: t.copyCli, copiedLabel: t.copied, wrap: true };

  return (
    <article className="space-y-8" data-doc={slug}>
      {/* Breadcrumb */}
      <nav
        aria-label={vi ? "Đường dẫn" : "Breadcrumb"}
        className="text-sm flex items-center gap-2 flex-wrap text-[var(--gov-muted)]"
      >
        {link("/", t.nav.overview)}
        <span aria-hidden="true">/</span>
        {link(`/${parent}`, t.nav[parent])}
        <span aria-hidden="true">/</span>
        <span className="font-mono text-xs text-[var(--gov-text)]">{slug}</span>
      </nav>

      {/* Authoritative Reference Header */}
      <header className="gov-page-rule pb-5 space-y-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? entry.titleVi : entry.titleEn}
          </h1>
          <p className="max-w-[68ch] text-[0.9375rem] text-[var(--gov-muted)] leading-relaxed">
            {vi ? entry.descriptionVi : entry.descriptionEn}
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[var(--gov-muted)]">
          <div className="flex items-center gap-1.5">
            <dt>{vi ? "Nhóm:" : "Category:"}</dt>
            <dd className="font-medium text-[var(--gov-text)]">{vi ? entry.groupVi : entry.groupEn}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>{vi ? "Mã registry:" : "Slug:"}</dt>
            <dd className="font-mono font-semibold text-[var(--gov-text)]">{slug}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>{vi ? "Dữ liệu:" : "Data:"}</dt>
            <dd className="font-medium text-[var(--gov-text)]">
              {vi ? "Minh họa cục bộ (*.example.vn)" : "Local sample only (*.example.vn)"}
            </dd>
          </div>
        </dl>
      </header>

      {/* Live Interactive Playground Stage */}
      <section id="playground" className="gov-specimen-stage overflow-hidden">
        <div className="px-4 sm:px-6 py-3 bg-[var(--gov-header-bg)] border-b border-[var(--gov-border)] flex flex-wrap gap-3 items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--gov-text)]">
            {vi ? "Thử trực tiếp với dữ liệu mẫu" : "Interactive sample playground"}
          </h2>

          {hasPlaygroundControls && (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {isButton && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Biến thể" : "Variant"}</span>
                  <select
                    className="min-h-[36px] px-2.5 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] text-xs font-medium"
                    value={variant}
                    onChange={(event) => {
                      setVariant(event.target.value as NonNullable<ButtonProps["variant"]>);
                      setSubmitted(false);
                    }}
                  >
                    {buttonVariants.map((v) => (
                      <option key={v.value} value={v.value}>
                        {vi ? v.vi : v.en}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {(isButton || isBooking) && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Trạng thái" : "State"}</span>
                  <select
                    className="min-h-[36px] px-2.5 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] text-xs font-medium"
                    value={state}
                    onChange={(event) => {
                      setState(event.target.value);
                      setSubmitted(false);
                    }}
                  >
                    {states.map(([value, name]) => (
                      <option key={value} value={value}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {isAlert && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Mức độ" : "Variant"}</span>
                  <select
                    className="min-h-[36px] px-2.5 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] text-xs font-medium"
                    value={alertTone}
                    onChange={(e) => setAlertTone(e.target.value as "info" | "warning" | "success" | "danger")}
                  >
                    <option value="info">Info</option>
                    <option value="warning">Warning</option>
                    <option value="success">Success</option>
                    <option value="danger">Danger</option>
                  </select>
                </label>
              )}

              {isBadge && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Màu nhãn" : "Variant"}</span>
                  <select
                    className="min-h-[36px] px-2.5 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] text-xs font-medium"
                    value={badgeTone}
                    onChange={(e) =>
                      setBadgeTone(e.target.value as "primary" | "info" | "success" | "warning" | "danger")
                    }
                  >
                    <option value="primary">Primary</option>
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="danger">Danger</option>
                  </select>
                </label>
              )}

              {isProgress && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Giá trị" : "Value"}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={progressVal}
                    onChange={(e) => setProgressVal(Number(e.target.value))}
                    className="accent-[var(--gov-primary)]"
                  />
                  <span className="font-mono gov-tabular text-[var(--gov-text)]">{progressVal}%</span>
                </label>
              )}

              {isInput && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gov-muted)]">
                  <span>{vi ? "Trạng thái" : "State"}</span>
                  <select
                    className="min-h-[36px] px-2.5 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] text-xs font-medium"
                    value={inputState}
                    onChange={(e) => setInputState(e.target.value as "default" | "invalid" | "disabled")}
                  >
                    <option value="default">{vi ? "Mặc định" : "Default"}</option>
                    <option value="invalid">{vi ? "Lỗi (aria-invalid)" : "Invalid"}</option>
                    <option value="disabled">{vi ? "Vô hiệu hóa" : "Disabled"}</option>
                  </select>
                </label>
              )}

              {isDirty && (
                <Button size="sm" variant="ghost" onClick={resetPlayground}>
                  {vi ? "Đặt lại" : "Reset"}
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="p-5 sm:p-7 overflow-auto">
          {isButton ? (
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant={variant}
                disabled={state === "disabled"}
                loading={state === "loading"}
                onClick={() => setSubmitted(true)}
                className="min-h-[44px]"
              >
                {label}
              </Button>
              <span role="status" className="text-sm text-[var(--gov-muted)]">
                {submitted && (vi ? "Đã nhận hồ sơ mẫu." : "Sample application received.")}
              </span>
            </div>
          ) : isBooking ? (
            <AppointmentBooking key={state} locale={locale} slots={state === "empty" ? [] : undefined} />
          ) : isAlert ? (
            <Alert variant={alertTone} title={vi ? "Thông báo mẫu" : "Sample notice"}>
              {vi
                ? "Bộ phận Một cửa tiếp nhận trực tuyến 24/7; dữ liệu trên trang chỉ mang tính minh họa."
                : "One-stop desk sample notice — all data shown is local and fictional."}
            </Alert>
          ) : isBadge ? (
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={badgeTone}>{vi ? "Trạng thái mẫu" : "Sample status"}</Badge>
            </div>
          ) : isProgress ? (
            <Progress value={progressVal} label={vi ? "Tiến độ xử lý hồ sơ mẫu" : "Sample dossier progress"} />
          ) : isInput ? (
            <div className="max-w-sm space-y-1.5">
              <label htmlFor="playground-input" className="block text-sm font-medium">
                {vi ? "Mã hồ sơ mẫu" : "Sample dossier code"}
              </label>
              <Input
                id="playground-input"
                value={inputValue}
                disabled={inputState === "disabled"}
                aria-invalid={inputState === "invalid"}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
          ) : (
            entry.render(locale)
          )}
        </div>
      </section>

      {/* Usage & Installation */}
      <section className="grid lg:grid-cols-2 gap-6 border-t border-[var(--gov-border)] pt-6">
        <div id="usage" className="min-w-0 space-y-3">
          <h2 className="text-base font-semibold text-[var(--gov-text)]">{vi ? "Cách dùng" : "Usage"}</h2>
          <CodeBlock {...copy} title="JSX" language="tsx" code={code} />
        </div>
        <div id="install" className="min-w-0 space-y-3">
          <h2 className="text-base font-semibold text-[var(--gov-text)]">{vi ? "Cài đặt" : "Installation"}</h2>
          <CodeBlock {...copy} title="shadcn" language="bash" code={`npx shadcn@latest add ${registry}`} />
          <div className="flex flex-wrap items-center gap-4 text-sm pt-1">
            <a
              className="inline-flex items-center min-h-[44px] font-medium text-[var(--gov-link)] hover:underline underline-offset-4"
              href={registry}
            >
              Registry JSON ↗
            </a>
            {link(
              "/skills",
              vi ? "Hướng dẫn AI & MCP →" : "AI & MCP integration →",
              "inline-flex items-center min-h-[44px] font-medium text-[var(--gov-link)] hover:underline underline-offset-4",
            )}
          </div>
        </div>
      </section>

      {/* Adjacent items navigation ledger */}
      <nav
        aria-label={vi ? "Mục liền kề" : "Adjacent items"}
        className="border-t border-[var(--gov-border)] pt-5 flex flex-wrap items-center justify-between gap-4 text-sm"
      >
        <div>
          {prev &&
            link(
              `/docs/${prev.slug}`,
              `← ${vi ? prev.titleVi : prev.titleEn}`,
              "inline-flex items-center min-h-[44px] font-medium text-[var(--gov-link)] hover:underline underline-offset-4",
            )}
        </div>
        <div>
          {next &&
            link(
              `/docs/${next.slug}`,
              `${vi ? next.titleVi : next.titleEn} →`,
              "inline-flex items-center min-h-[44px] font-medium text-[var(--gov-link)] hover:underline underline-offset-4",
            )}
        </div>
      </nav>
    </article>
  );
}
