// Read before the React modules initialize. Each lab's own switch drives html.lang.
(function () {
  const root = document.documentElement;
  const key = 'science-labs.language';
  const home = root.hasAttribute('data-home');
  const read = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const save = () => {
    const lang = root.lang === 'en' ? 'en' : 'zh-TW';
    try {
      localStorage.setItem(key, lang);
    } catch {
      /* Classroom kiosks may block storage. */
    }
    if (home) document.title = lang === 'en' ? 'Science Labs · Junior high' : '國中自然實驗室';
  };
  root.lang = read() === 'en' ? 'en' : 'zh-TW';
  new MutationObserver(save).observe(root, { attributes: true, attributeFilter: ['lang'] });
  if (home) {
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelector('#language').addEventListener('click', () => {
        root.lang = root.lang === 'en' ? 'zh-TW' : 'en';
      });
      save();
    });
    window.addEventListener('pageshow', (event) => {
      const lang = read();
      if (event.persisted && (lang === 'en' || lang === 'zh-TW')) root.lang = lang;
    });
  }
})();
