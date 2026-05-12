type Props = {
  type: string;
  setType: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
  openOnly: boolean;
  setOpenOnly: (v: boolean) => void;
};

export default function Filters({
  type,
  setType,
  search,
  setSearch,
  openOnly,
  setOpenOnly,
}: Props) {
  return (
    <div className="p-4 space-y-3">
      <input
        className="border p-2 w-full"
        placeholder="Search places..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 flex-wrap">
        {["all", "restaurant", "shop", "cafe"].map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-3 py-1 border ${
              type === t ? "bg-black text-white" : ""
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={openOnly}
          onChange={(e) => setOpenOnly(e.target.checked)}
        />
        Open Now Only
      </label>
    </div>
  );
}