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
        className="px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white outline-none focus:border-green-500 transition"
      />

      <input
        type="number"
        placeholder="Preço..."
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white outline-none focus:border-green-500 transition"
      />

      <button
        onClick={handleAddItem}
        className="bg-blue-600 py-3 rounded font-medium text-white transition duration-200 hover:bg-green-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        Adicionar
      </button>
    </div>
  );
}