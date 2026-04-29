import PianoScene from './components/PianoScene';
import StartOverlay from './components/StartOverlay';
import HUD from './components/HUD';

export default function App() {
  return (
    <>
      <StartOverlay />
      <PianoScene />
      <HUD />
    </>
  );
}
