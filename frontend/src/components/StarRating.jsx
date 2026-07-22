export default function StarRating({ value = 0, size = "text-sm" }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className={`text-amber-400 ${size}`}>
      {stars.map((s) => (
        <span key={s}>{value >= s ? "★" : value >= s - 0.5 ? "★" : "☆"}</span>
      ))}
      <span className="text-slate-500 ml-1">({value.toFixed ? value.toFixed(1) : value})</span>
    </span>
  );
}
