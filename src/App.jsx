import "./App.css";

import { cards } from "./cards";
import Category from "./category/Category/Category";

function App() {
  return (
    <div className="App">
      {/* <div className="cardList">
        <Card card={cards[0]} />
        <Card card={cards[1]} />
      </div> */}
      <div className="list">
        <Category title="Инструменты" subtitle="Подзаголовок 1" />
        <Category title="Игрушки" subtitle="Подзаголовок 2" />
        <Category title="Инструменты" subtitle="Подзаголовок 1" />
        <Category title="Игрушки" subtitle="Подзаголовок 2" />
        <Category title="Инструменты" subtitle="Подзаголовок 1" />
        <Category title="Игрушки" subtitle="Подзаголовок 2" />
      </div>
    </div>
  );
}

export default App;
