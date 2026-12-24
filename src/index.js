import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Analytics } from '@vercel/analytics/react';
import reportWebVitals from './reportWebVitals';

// The site uses hash routes (e.g. #/misogi), which Vercel Analytics ignores by
// default. Report them as real paths so each page shows up separately.
// Section anchors like #about stay on '/'.
const hashToPath = () => {
  const match = window.location.hash.match(/^#(\/.*)$/);
  return match ? match[1] : '/';
};

const HashAnalytics = () => {
  const [path, setPath] = useState(hashToPath);

  useEffect(() => {
    const onHashChange = () => setPath(hashToPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return <Analytics route={path} path={path} />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <HashAnalytics />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
