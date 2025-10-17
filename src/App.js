import logo from './logo.svg';
import './App.css';
import Toggle from './hw5/Toggle';
import { Provider } from 'react-redux';
import store from './hw5/store.js';

function App() {
  return (
    <div className="App">
      <Provider store={store}> 
        <Toggle />
      </Provider>
       
    </div>
  );
}

export default App;
