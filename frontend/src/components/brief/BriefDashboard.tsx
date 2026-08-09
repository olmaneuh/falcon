import type { IntelligenceBrief } from '@/lib/types';
import { SnapshotSection } from '@/components/brief/SnapshotSection';
import { QuarterSummarySection } from '@/components/brief/QuarterSummarySection';
import { KeyMetricsSection } from '@/components/brief/KeyMetricsSection';
import { DriverAnalysisSection } from '@/components/brief/DriverAnalysisSection';
import { RiskSummarySection } from '@/components/brief/RiskSummarySection';
import { LeadershipQuotesSection } from '@/components/brief/LeadershipQuotesSection';

interface BriefDashboardProps {
  brief: IntelligenceBrief;
}

export function BriefDashboard({ brief }: BriefDashboardProps) {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 p-4 sm:p-6 overflow-y-auto">
      <SnapshotSection brief={brief} />
      <QuarterSummarySection bulletPoints={brief.quarterSummary} />
      <KeyMetricsSection metrics={brief.keyMetrics} />
      <DriverAnalysisSection drivers={brief.driverAnalysis} />
      <RiskSummarySection risks={brief.riskSummary} />
      <LeadershipQuotesSection quotes={brief.leadershipQuotes} />
    </div>
  );
}
