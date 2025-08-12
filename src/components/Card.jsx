export default function Card({ id, nombre, precio, btnSelect, selected = false }) {
  return (
    <article className="card">
      <h4 className="card__title">{nombre}</h4>
      <p className="card__price">{precio}</p>
      <button className="btn" onClick={() => btnSelect(id)} disabled={selected}>
        {selected ? "Comprado" : "Seleccionar"}
      </button>
    </article>
  );
}
