import { Ballon } from "./components/Ballon";
import { Bomba } from "./components/Bomba";
import { CrazyFrog } from "./components/CrazyFrog";
import { SecretCode } from "./components/SecretCode";
import { SlotMachina } from "./components/SlotMachina";
import { ThemeChanger } from "./components/ThemeChanger";

function App() {
  return (
    <>
      <ThemeChanger />
      <SlotMachina/>
      <Ballon/>
      <CrazyFrog/>
      <SecretCode/>
      <Bomba/>
    </>
  );
}

export default App;
