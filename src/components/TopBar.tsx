import { Download } from 'lucide-react';
import { AIConnectionStatus } from '../hooks/useAISettings';
import { Theme } from '../hooks/useTheme';
import { ActiveTab, EXPORT_FORMAT_OPTIONS, ExportFormat } from '../types/reviews';
import { BrandLogo } from './BrandLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface TopBarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  reviewCount: number;
  exportFormat: ExportFormat;
  onExportCSV: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  aiStatusLabel: string;
  aiConnectionStatus: AIConnectionStatus;
  onOpenAISettings: () => void;
}

export function TopBar({
  activeTab,
  onTabChange,
  reviewCount,
  exportFormat,
  onExportCSV,
  theme,
  onThemeChange,
  aiStatusLabel,
  aiConnectionStatus,
  onOpenAISettings,
}: TopBarProps) {
  const navItems: { id: ActiveTab; label: string; shortLabel: string }[] = [
    { id: 'workbench', label: 'Workbench', shortLabel: 'Workbench' },
    { id: 'dashboard', label: 'Dashboard', shortLabel: 'Dashboard' },
    { id: 'detector', label: 'AI Detector', shortLabel: 'AI Detector' },
    { id: 'dataset', label: 'Export Preview', shortLabel: 'Export' },
    { id: 'library', label: 'Review Library', shortLabel: 'Library' },
  ];

  const activeFormat =
    EXPORT_FORMAT_OPTIONS.find((f) => f.id === exportFormat) ?? EXPORT_FORMAT_OPTIONS[0];

  const renderNavButtons = (mobile = false) =>
    navItems.map((item) => {
      const isActive = activeTab === item.id;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onTabChange(item.id)}
          className={`relative rounded-lg font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68AEE0] ${
            mobile
              ? 'flex-1 px-3 py-1.5 text-xs sm:text-sm text-center'
              : 'px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-sm'
          } ${
            isActive
              ? 'bg-white dark:bg-[#232834] text-slate-900 dark:text-[#E4E6EB] shadow-sm ring-1 ring-slate-200/70 dark:ring-white/[0.10]'
              : 'text-slate-600 dark:text-[#E4E6EB]/65 hover:text-slate-900 dark:hover:text-[#E4E6EB]'
          }`}
        >
          <span className="hidden xl:inline">{item.label}</span>
          <span className="xl:hidden">{mobile ? item.label : item.shortLabel}</span>
        </button>
      );
    });

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#161920]/92 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200">
      {/* Primary Row */}
      <div className="max-w-[1680px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onTabChange('workbench');
          }}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
        >
          <span className="hidden min-[420px]:inline-flex">
            <BrandLogo />
          </span>
          <span className="inline-flex min-[420px]:hidden">
            <BrandLogo compact />
          </span>
        </a>

        {/* Zone 2: Desktop Navigation (lg+) — fits cleanly with zero horizontal scrollbar */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-xl bg-slate-100/85 dark:bg-[#1C2029] border border-slate-200/70 dark:border-white/[0.07] min-w-0"
        >
          {renderNavButtons(false)}
        </nav>

        {/* Zone 3: AI Online/Offline pill + Theme switcher + Export CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAISettings}
            title={`AI Settings (${aiStatusLabel})`}
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              aiConnectionStatus === 'online'
                ? 'bg-emerald-50/90 dark:bg-[#62C49C]/12 text-emerald-700 dark:text-[#62C49C] border-emerald-200 dark:border-[#62C49C]/30 hover:bg-emerald-100/80 dark:hover:bg-[#62C49C]/20'
                : aiConnectionStatus === 'checking'
                ? 'bg-amber-50/90 dark:bg-[#E0B36A]/12 text-amber-700 dark:text-[#E0B36A] border-amber-200 dark:border-[#E0B36A]/30'
                : 'bg-slate-100 dark:bg-[#1C2029] text-slate-600 dark:text-[#E4E6EB]/70 border-slate-200 dark:border-white/[0.10] hover:border-sky-400 dark:hover:border-[#68AEE0]/50'
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {aiConnectionStatus === 'online' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  aiConnectionStatus === 'online'
                    ? 'bg-emerald-500'
                    : aiConnectionStatus === 'checking'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-rose-400 dark:bg-[#E58388]'
                }`}
              />
            </span>
            <span className="font-bold">
              {aiConnectionStatus === 'online'
                ? 'Online'
                : aiConnectionStatus === 'checking'
                ? 'Checking…'
                : 'Offline'}
            </span>
            <span className="text-[11px] opacity-80 max-w-[115px] truncate hidden 2xl:inline">
              · {aiStatusLabel}
            </span>
          </button>

          <ThemeSwitcher theme={theme} onChange={onThemeChange} />

          <button
            type="button"
            onClick={onExportCSV}
            disabled={reviewCount === 0}
            title={`Export ${activeFormat.label}`}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 xl:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 disabled:from-slate-200 disabled:to-slate-200 dark:disabled:from-slate-800 dark:disabled:to-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 disabled:shadow-none disabled:cursor-not-allowed rounded-xl shadow-sm shadow-sky-600/20 dark:shadow-sky-500/20 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="hidden xl:inline">Export {activeFormat.label}</span>
            <span className="xl:hidden">Export</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Row (< lg) */}
      <div className="lg:hidden border-t border-slate-200/70 dark:border-white/[0.06] px-3 sm:px-6 py-2">
        <nav
          aria-label="Primary mobile"
          className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/85 dark:bg-[#1C2029] border border-slate-200/70 dark:border-white/[0.07] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {renderNavButtons(true)}
        </nav>
      </div>
    </header>
  );
}
