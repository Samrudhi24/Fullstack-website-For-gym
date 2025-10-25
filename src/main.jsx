import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Auth0Provider } from '@auth0/auth0-react';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(

  <Auth0Provider
    domain="dev-lbjxy1a4jqbmfs2s.us.auth0.com"
    clientId="CHnho9HzDEIAbsUWquBVGT5z90DGfm6w"
    authorizationParams={{
      redirect_uri: window.location.origin
    }}
  >
    <App />
  </Auth0Provider>,
);





// IOVEx72GI6fqRoiE
// mongodb+srv://patilsamrudhi245:IOVEx72GI6fqRoiE@gym.xi2sh3a.mongodb.net/?retryWrites=true&w=majority&appName=gym