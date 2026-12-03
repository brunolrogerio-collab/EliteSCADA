export type ReportPanel = 'list' | 'left' | 'right';

const storageKey = 'scadivo.engineering.reportDesigner.panels.v1';

export function readReportPanels(): Record<ReportPanel, boolean> {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    return { list: saved?.list !== false, left: saved?.left !== false, right: saved?.right !== false };
  } catch {
    return { list: true, left: true, right: true };
  }
}

export function saveReportPanels({ list, left, right }: Record<ReportPanel, boolean>): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ list, left, right }));
  } catch { /* Keep the session preference. */ }
}
