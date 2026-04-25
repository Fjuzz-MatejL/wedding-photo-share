'use client';

interface ProgressBarProps {
  progress: number; // 0-100
  isVisible: boolean;
}

export function ProgressBar({ progress, isVisible }: ProgressBarProps) {
  if (!isVisible) return null;

  const progressValue = Math.round(progress);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="w-full h-1 bg-border">
        <div
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {progress < 100 && (
        <div className="bg-card border-t border-border px-4 py-3 text-center">
          <p className="text-sm text-muted-foreground">
            Uploading... {progressValue}%
          </p>
        </div>
      )}
    </div>
  );
}
