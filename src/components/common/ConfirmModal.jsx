export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onCancel,
  onConfirm,
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[460px] rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-center text-[22px] font-bold tracking-[-0.02em] text-[#121212]">
          {title}
        </h2>
        <p className="mt-[10px] text-center text-[13px] leading-[1.5] text-[#667085]">
          {description}
        </p>
        <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-[#F04438] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(240,68,56,0.22)] hover:bg-[#D92D20]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
