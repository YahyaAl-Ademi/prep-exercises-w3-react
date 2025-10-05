import ScreenSizeComponent from "./components/ScreenSizeComponent";
import Counter from "./components/Counter";
import './App.css'

function App() {
  return (
    <div>
      <h1>Check Screen Size Example</h1>
      {/* Render multiple times so you can see different instances in DevTools */}
      <ScreenSizeComponent />
      <ScreenSizeComponent />
      <ScreenSizeComponent />
     
      <Counter/>
    </div>
  );
}

export default App;
