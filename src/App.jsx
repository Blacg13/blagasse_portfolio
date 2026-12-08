import './App.css';
import Title from "./components/Title/Title";
import ModeSwitcher from "./components/ModeSwitcher/ModeSwitcher";
import Tabs from "./components/Tabs/Tabs";

function App() {
  return (
    <>
      <header>
        <Title /> 
      </header>
      <main>
        <Tabs />
        <ModeSwitcher />
      </main>
    </>
  );
}

export default App;
