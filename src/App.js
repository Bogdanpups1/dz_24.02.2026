import './App.css';
import Layout from './components/Header1/Header1';
import {Nav1} from './components/Nav1/Nav1';
import {Main1} from './components/Card1/Card1';
import {SireBar} from './components/SireBar/SireBar';
import Footer from './components/Footer/Footer';

const navItems = 
[
        { label: "Домой", href: "#" },
        { label: "Компоненты", href: "#components" },
        { label: "Контакты", href: "#contacts" }
];
 const sidebarLinks = 
 [
        { label: "Документация", href: "#docs" },
        { label: "Быстрый старт", href: "#start" },
        { label: "О проекте", href: "#about" }
];

function App() {
  return (
        <>
          <Layout version="v1.0" subtitle="Макет страницы на React (JSX)" />
          <Nav1 items={navItems} />
          <div className="layout">
            <Main1 />
            <SireBar sections={sidebarLinks} />
          </div>
          <Footer />
        </>
      );
}

export default App;
