import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { createStore } from 'redux';
import { Provider } from 'react-redux'; // ✅ thêm dòng này
import allReducers from './reducers';

const store = createStore(allReducers);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}> {/* ✅ sửa cú pháp và truyền store */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
);

// Đo hiệu suất nếu cần
reportWebVitals();
