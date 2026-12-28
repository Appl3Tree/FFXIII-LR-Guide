import { AlertTriangle, Check, Copy, Download, RotateCcw, Upload } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const msg = err instanceof Error ? err.message : '';
  if (/sign-in changed/i.test(msg)) {
    return 'Your account sign-in changed while Backup & Restore was open. Reopen this window and choose your backup again.';
  }
  if (/\bempty\b/i.test(msg)) {
    return 'That backup file or text is empty.';
  }
  if (/maximum allowed size|1\s*mb/i.test(msg)) {
    return 'That file is too large to be a valid guide backup (limit 1 MB).';
  }
  if (/belongs to guide/i.test(msg)) {
    return 'That backup belongs to a different guide and cannot be restored here.';
  }
  if (/exceeds maximum.*checked items|exceeds maximum.*notes|maximum allowed length/i.test(msg)) {
    return 'That backup contains more saved items or longer notes than this guide supports.';
  }
  return 'That file or text is not a valid Lightning Returns guide backup.';
}

function toFriendlyExportError(err: unknown): string {
  const msg = err instanceof Error ? err.message : '';
  if (/1\s*mb|exceeds/i.test(msg)) {
    return 'Your saved notes exceed the 1 MB backup limit. Shorten your scratchpad notes and try again.';
  }
  return 'Could not prepare a backup file right now. Please try again.';
}

function toFriendlyResetError(err: unknown): string {
  const msg = err instanceof Error ? err.message : '';
  if (/sign-in changed/i.test(msg)) {
    return 'Your account sign-in changed while Backup & Restore was open. Reopen this window to reset progress.';
  }
  return 'Could not clear progress right now. Please close and reopen Backup & Restore.';
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetProgress, getAuthGeneration } = useGuideProgress();
  const [pasteValue, setPasteValue] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const openedAuthGenRef = useRef<number>(getAuthGeneration());
  const sessionRef = useRef<number>(0);
  const copyTimerRef = useRef<number | null>(null);

  const fileInputId = useId();
  const pasteId = useId();

  useEffect(() => {
    sessionRef.current += 1;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setStatusMessage(null);
    setErrorMessage(null);
    setPasteValue('');
    setConfirmReset(false);
    setShowPaste(false);
    setCopied(false);

    if (open) {
      openedAuthGenRef.current = getAuthGeneration();
    }

    return () => {
      sessionRef.current += 1;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, [open, getAuthGeneration]);

  const handleDownload = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = exportBackup();
      const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      try {
        const today = new Date().toISOString().slice(0, 10);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ff13-lr-guide-backup-${today}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } finally {
        URL.revokeObjectURL(url);
      }
      setStatusMessage('Backup file downloaded.');
    } catch (err) {
      setErrorMessage(toFriendlyExportError(err));
    }
  };

  const handleCopy = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    let payload: string;
    try {
      payload = exportBackup();
    } catch (err) {
      setErrorMessage(toFriendlyExportError(err));
      return;
    }
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setStatusMessage('Backup text copied to clipboard.');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 2400);
    } catch {
      setErrorMessage('Could not copy automatically. Use Download Backup File instead.');
    }
  };

  const runImport = (raw: string) => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const result = importBackup(raw, openedAuthGenRef.current);
      setStatusMessage(
        `Backup restored: ${result.checkedCount} completed items and ${result.notesCount} saved notes.`,
      );
      setPasteValue('');
    } catch (err) {
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 1_048_576) {
      setStatusMessage(null);
      setErrorMessage('That file is too large to be a valid guide backup (limit 1 MB).');
      return;
    }
    const readSession = sessionRef.current;
    const reader = new FileReader();
    reader.onload = () => {
      if (sessionRef.current !== readSession) return;
      if (typeof reader.result === 'string') {
        runImport(reader.result);
      }
    };
    reader.onerror = () => {
      if (sessionRef.current !== readSession) return;
      setStatusMessage(null);
      setErrorMessage('Could not read the selected backup file.');
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      resetProgress(openedAuthGenRef.current);
      setConfirmReset(false);
      setStatusMessage('All checklist marks and notes have been cleared.');
    } catch (err) {
      setConfirmReset(false);
      setErrorMessage(toFriendlyResetError(err));
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Backup & Restore"
      subtitle="Save a portable copy of your checklist progress and scratchpad notes, or restore an earlier backup."
    >
      <div className="space-y-5">
        {statusMessage && (
          <div role="status" className="callout-brass p-3 text-sm text-[var(--text-primary)]">
            {statusMessage}
          </div>
        )}

        {errorMessage && (
          <div role="alert" className="callout-crimson p-3 text-sm text-[var(--text-primary)]">
            {errorMessage}
          </div>
        )}

        {/* Export Backup */}
        <section className="space-y-2.5">
          <h3 className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
            1. Export Current Progress
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Download a portable backup file containing all checked tasks, day scratchpads, and
            display preferences.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              className="lr-touch-target lr-bevel-cta px-4 py-2.5 text-xs"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Backup File</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy Backup Text'}</span>
            </button>
          </div>
        </section>

        {/* Restore Backup */}
        <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
          <h3 className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
            2. Restore From Backup
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Restoring replaces your current checklist and notes with the contents of your backup
            file.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor={fileInputId}
              className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Choose Backup File</span>
            </label>
            <input
              id={fileInputId}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="sr-only"
            />

            <button
              type="button"
              onClick={() => setShowPaste((prev) => !prev)}
              className="lr-touch-target px-3 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              {showPaste ? 'Hide Text Restore' : 'Paste Backup Text'}
            </button>
          </div>

          {showPaste && (
            <div className="space-y-2 pt-1">
              <label
                htmlFor={pasteId}
                className="block text-xs font-clock font-semibold text-[var(--text-secondary)]"
              >
                Paste exported backup text below
              </label>
              <textarea
                id={pasteId}
                rows={4}
                maxLength={1024 * 1024}
                value={pasteValue}
                onChange={(e) => setPasteValue(e.target.value)}
                placeholder="Paste your saved backup text here..."
                className="w-full p-2.5 text-base sm:text-sm lr-control"
              />
              <button
                type="button"
                disabled={pasteValue.trim().length === 0}
                onClick={() => runImport(pasteValue)}
                className="lr-touch-target lr-bevel-cta px-4 py-2 text-xs disabled:opacity-50"
              >
                Restore Pasted Backup
              </button>
            </div>
          )}
        </section>

        {/* Reset Progress */}
        <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
          <h3 className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-crimson-strong)]">
            3. Start Fresh
          </h3>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost text-[var(--accent-crimson-strong)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset All Progress…</span>
            </button>
          ) : (
            <div className="callout-crimson p-3.5 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                <AlertTriangle
                  className="w-4 h-4 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  This clears every checked box, scratchpad note, and reviewed cutoff warning.
                  Download a backup first if you may want to return to this run.
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="lr-touch-target px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson)] text-[var(--accent-crimson-ink)] border border-[var(--border-crimson)]"
                >
                  Confirm Full Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="lr-touch-target px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </ModalShell>
  );
}
