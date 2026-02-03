import CoreConcept from "./components/CoreConcept";
import Examples from "./components/Examples";
import Header from "./components/Header/Header";

function App() {
  return (
    <div>
      <Header />
      <main>
        <CoreConcept />
        <Examples />
      </main>
    </div>
  );
}

export default App;
