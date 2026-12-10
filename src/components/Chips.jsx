const Chips = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((i) => (
      <span key={i} className="chip">
        {i}
      </span>
    ))}
  </div>
);
export default Chips;
