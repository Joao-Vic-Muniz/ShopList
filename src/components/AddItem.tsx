type AddItemProps = {
  item: string;
  setItem: React.Dispatch<React.SetStateAction<string>>;

  price: string;
  setPrice: React.Dispatch<React.SetStateAction<string>>;

  handleAddItem: () => void;
};

export function AddItem({
  item,
  setItem,
  price,
  setPrice,
  handleAddItem,
}: AddItemProps) {
  return (
    <div className="flex flex-col gap-3 mb-6">
      <input
        type="text"
        placeholder="Nome do produto..."
        value={item}
        onChange={(e) => setItem(e.target.value)}
        className="px-4 py-3 rounded bg-zinc-800 outline-none border border-zinc-700"
      />

      <input
        type="number"
        placeholder="Preço..."
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="px-4 py-3 rounded bg-zinc-800 outline-none border border-zinc-700"
      />

      <button
        onClick={handleAddItem}
        className="bg-blue-600 py-3 rounded font-medium hover:bg-blue-500 transition"
      >
        Adicionar
      </button>
    </div>
  );
}