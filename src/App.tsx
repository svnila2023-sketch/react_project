import "./App.css";
import Card from "./Card";

import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpeg";

function App() {
  const cards = [
    {
      title: "Console",
      image: img1,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      title: "Playground",
      image: img2,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      title: "Adventure",
      image: img3,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
  ];
  return (
    <div className="container">
      {cards.map((card) => {
        return (
          <Card
            title={card.title}
            image={card.image}
            description={card.description}
          />
        );
      })}
    </div>
  );
}
export default App;