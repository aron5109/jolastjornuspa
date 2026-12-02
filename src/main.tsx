//
//     \/  \/                                        ★
//      \__/                     ______________
//      (oo)_______      _______/  Ho ho ho!  /
//       \/        )~===/______________________/
//        ||~~~~||        ()              ()
//        ^^    ^^
//
//   Falinn glaðningur: Sleðinn.
//   Hreindýrin rata eftir stjörnunum. Þú rataðir hingað eftir kóðanum.
//

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/eb-garamond/latin-400.css';
import '@fontsource/eb-garamond/latin-500.css';
import '@fontsource/eb-garamond/latin-600.css';
import '@fontsource/eb-garamond/latin-400-italic.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Falinn glaðningur: kveðja í console fyrir þá sem kíkja undir húddið
console.log(
  '%c' + String.raw`
        \  |  /
       - ( ★ ) -
        /  |  \
          /_\
         /_o_\
        /_/_*_\
       /_*_\_o_\
      /_/_o_/_*_\
     /_*_\_\_o_\_\
    /_/_o_/_*_/_o_\
   /_*_\_o_\_\_*_\_\
         |___|
         |___|
~~~~~~~~~~~~~~~~~~~~~~~
` + '\n\n%cGleðileg jól! Stjörnurnar sögðu að þú myndir opna console í dag. Fleiri glaðningar leynast í Jólahorninu.',
  'color:#e2b865;font-family:ui-monospace,monospace;line-height:1.25',
  'font-size:13px',
);
