import './Nav1.css';

function Elem({ items }) {
  return (
    <nav>
      <strong>Навигация: </strong>
      {items.map((item, i) => (
        <a key={i} href={item.href} style={{ marginRight: 12 }}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function Nav1({ items }) {
  return (
    <Elem items={items} />
  );
}