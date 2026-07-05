// app/admin/components/ConfirmSubmitButton.tsx
"use client";

interface ConfirmSubmitButtonProps {
  label: string;
  confirmText: string;
  className?: string;
}

export default function ConfirmSubmitButton({
  label,
  confirmText,
  className,
}: ConfirmSubmitButtonProps) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        // Blocking the submit here (rather than after) is what makes this a
        // real confirmation dialog instead of a decorative one — cancelling
        // must stop the form from ever reaching the server action.
        if (!window.confirm(confirmText)) {
          e.preventDefault();
        }
      }}
      className={className}
    >
      {label}
    </button>
  );
}