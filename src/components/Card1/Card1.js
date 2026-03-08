import './Card1.css';

function Card1({ title, children })
{
  return(
     <div className="card">
        <h3>{title}</h3>
        <div className="muted">{children}</div>
      </div>
  )
}


export function Main1()
{
  return(
    <main className="main">
        <h2>Главная область</h2>
        <p>Макет страницы на React + JSX (без состояния).</p>

        <div className="cards">
          <Card1 title="Карточка 1">Простой текст в карточке.</Card1>
          <Card1 title="Карточка 2">Компонент можно переиспользовать.</Card1>
          <Card1 title="Карточка 3">JSX упрощает структуру.</Card1>
          <Card1 title="Карточка 4">Всё без useState.</Card1>
        </div>
      </main>
  ) 
}

    