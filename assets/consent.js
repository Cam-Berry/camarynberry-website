/* Cookie consent config (CookieConsent v3, self-hosted in assets/cookieconsent/).
   Google Tag Manager is in index.html as <script type="text/plain" data-category="analytics">,
   so it only loads after a visitor accepts. GTM then loads Google Analytics and HubSpot.
   Bump `revision` whenever the tools covered by consent change, so visitors are asked again. */
CookieConsent.run({
  revision: 1,

  guiOptions: {
    consentModal: {
      layout: 'box',
      position: 'bottom left',
      equalWeightButtons: true,
      flipButtons: false
    },
    preferencesModal: {
      layout: 'box',
      equalWeightButtons: true
    }
  },

  categories: {
    necessary: {
      enabled: true,
      readOnly: true
    },
    analytics: {
      autoClear: {
        cookies: [
          { name: /^_ga/ },          // Google Analytics
          { name: '_gid' },          // Google Analytics
          { name: /^__hs/ },         // HubSpot: __hstc, __hssc, __hssrc
          { name: 'hubspotutk' },    // HubSpot visitor ID
          { name: 'messagesUtk' }    // HubSpot chat (if enabled)
        ],
        reloadPage: true
      }
    }
  },

  language: {
    default: 'en',
    translations: {
      en: {
        consentModal: {
          title: 'Cookies on this site',
          description: 'I use Google Analytics and HubSpot to understand how people find and use this site, and to know which pages someone read if they get in touch. They only run if you allow it.',
          acceptAllBtn: 'Accept',
          acceptNecessaryBtn: 'Reject',
          showPreferencesBtn: 'Manage preferences'
        },
        preferencesModal: {
          title: 'Cookie preferences',
          acceptAllBtn: 'Accept all',
          acceptNecessaryBtn: 'Reject all',
          savePreferencesBtn: 'Save preferences',
          closeIconLabel: 'Close',
          sections: [
            {
              title: 'Strictly necessary',
              description: 'Needed for the site to work, including remembering your cookie choice. These are always on.',
              linkedCategory: 'necessary'
            },
            {
              title: 'Analytics and marketing',
              description: 'Google Analytics (_ga cookies) counts visits and shows which pages are read. HubSpot (__hstc, hubspotutk and related cookies) records visits so that, if you contact me, I can see which pages you looked at. No advertising or selling of data.',
              linkedCategory: 'analytics'
            },
            {
              title: 'Questions?',
              description: 'Email <a href="mailto:hello@camarynberry.com">hello@camarynberry.com</a>. You can change your choice at any time using "Cookie settings" at the bottom of the page.'
            }
          ]
        }
      }
    }
  }
});
