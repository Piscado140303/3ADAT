import React from 'react'; import {createRoot} from 'react-dom/client'; import {registerSW} from 'virtual:pwa-register'; import App from './App'; import './styles.css';
// Register at the root so a Home Screen launch is controlled after the first online visit.
registerSW({ immediate: true, onRegisteredSW(_swUrl, registration) { registration?.update(); } });
createRoot(document.getElementById('root')).render(<App/>);
