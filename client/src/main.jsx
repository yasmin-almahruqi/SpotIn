import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx';
<<<<<<< Updated upstream
import { spotinStore } from './store.js';
=======
import { store } from './store/index.js';
>>>>>>> Stashed changes
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
<<<<<<< Updated upstream
    <Provider store={spotinStore}>
=======
    <Provider store={store}>
>>>>>>> Stashed changes
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
