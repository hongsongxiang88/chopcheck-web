'use client';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
  locale?: 'en' | 'de';
};

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  loading,
  locale = 'en',
}: Props) {
  const isDe = locale === 'de';

  return (
    <div>
      <div className="flex border border-line bg-panel">
        <input
          id="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSubmit();
          }}
          placeholder={
            isDe
              ? 'z. B. 91330200123456789X oder 拼多多'
              : 'e.g. Oracle or 91330200123456789X or 拼多多'
          }
          className="flex-1 bg-transparent px-4 py-4 text-[15px] text-foreground outline-none placeholder:text-muted sm:px-5"
        />
        <button
          onClick={onSubmit}
          disabled={loading}
          className="whitespace-nowrap bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60 sm:px-6"
        >
          {loading
            ? isDe
              ? 'Suche läuft…'
              : 'Searching…'
            : isDe
              ? 'Suchen'
              : 'Search'}
        </button>
      </div>
    </div>
  );
}