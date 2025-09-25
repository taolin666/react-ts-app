import React,{Suspense} from 'react';
import ReactDOM from 'react-dom/client';
import '@ant-design/v5-patch-for-react-19';
import './assest/style/common.scss'
import './assest/style/iconfont.scss'
import './assest/style/reset.scss'
import './index.css';
import { RouterProvider } from 'react-router-dom'
import router from './router'
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux'
import store from './stores'

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Suspense>
      <Provider store={store}>
        <RouterProvider router={router}></RouterProvider>
      </Provider>
    </Suspense>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
