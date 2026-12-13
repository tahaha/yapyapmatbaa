const formatOption = (option) =>
  typeof option === 'number' ? new Intl.NumberFormat('tr-TR').format(option) : option;

export default function VariantSelector({ label, options, value, onChange, isAvailable = () => true }) {
  if (options.length <= 1) return null;
  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-extrabold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          // Seçili olan her zaman tıklanabilir; olmayan birleşim üstü çizili ve pasif.
          const available = selected || isAvailable(option);
          return (
            <button
              key={String(option)}
              type="button"
              onClick={() => onChange(option)}
              disabled={!available}
              aria-pressed={selected}
              title={available ? undefined : 'Bu seçimle mevcut değil'}
              className={`min-h-11 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/20 ${
                selected
                  ? 'border-ink bg-ink text-card'
                  : available
                    ? 'border-rule-control bg-card text-ink hover:border-ink'
                    : 'cursor-not-allowed border-dashed border-rule-control bg-paper text-ink-muted line-through'
              }`}
            >
              {formatOption(option)}
              {!available && <span className="sr-only"> (bu seçimle mevcut değil)</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
