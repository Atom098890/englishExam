"use client";

import { useEditorStore } from "@/stores/editor-store";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

interface ExamSubmitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ExamSubmitDialog({
  open,
  onOpenChange,
  onConfirm,
}: ExamSubmitDialogProps) {
  const wordCount = useEditorStore((s) => s.wordCount);

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Submit Exam"
      description={`You have written ${wordCount} words. ${
        wordCount < 250
          ? "Warning: This is below the recommended minimum of 250 words. "
          : ""
      }Are you sure you want to submit? You cannot edit after submitting.`}
      confirmLabel="Submit"
      onConfirm={onConfirm}
    />
  );
}
