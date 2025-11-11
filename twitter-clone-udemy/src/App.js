import './App.css';
import Sidebar from './components/sidebar/sidebar';
import Timeline from './components/timeline/Timeline';
import Widgets from "./components/widgets/Widgets";

function App() {
  return (
    <div className="app">
      <Sidebar /> 
      <Timeline />
      <Widgets />
    </div>
  );
}

export default App;
