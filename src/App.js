import Biodata from "./components/Biodata";
import Header from "./components/Header";
import Identity from "./components/Identity";
import Highlight from "./components/Highlight";
import "./style.css";

function App() {
  return (
    <div className="card">
      <div className="top">
        <Header />
        <Identity />
      </div>
      <div className="bottom">
        <Biodata />
        <Highlight />
      </div>
    </div>
  );
}

export default App;
