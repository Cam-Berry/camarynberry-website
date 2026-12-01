/* Cookie consent config (CookieConsent v3, self-hosted in assets/cookieconsent/).
   Google Tag Manager is in index.html as <script type="text/plain" data-category="analytics">,
   so it only loads after a visitor accepts analytics cookies. */
CookieConsent.run({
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
          { name: /^_ga/ },
          { name: '_gid' }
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
          description: 'I use Google Analytics to understand how people find and use this site. It only runs if you allow it.',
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
              title: 'Analytics',
              description: 'Google Analytics cookies (_ga) that count visits and show which pages are read. No advertising or cross-site tracking.',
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
