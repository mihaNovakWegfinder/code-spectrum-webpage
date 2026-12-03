// The German page is directly linkable. The default entry follows browser preferences.
(() => {
  const pageLanguage = document.documentElement.lang;
  const preferenceKey = 'code-spectrum.language';
  const requested = new URLSearchParams(location.search).get('lang');
  const supported = language => language === 'de' || language === 'en';
  let preference;
  try {
    preference = localStorage.getItem(preferenceKey);
    if (supported(requested)) localStorage.setItem(preferenceKey, requested);
  } catch {
    // Language links also work when browser storage is unavailable.
  }
  const browserLanguage = (navigator.languages?.length ? navigator.languages : [navigator.language])
    .map(tag => tag.toLowerCase().split('-')[0])
    .find(supported);
  const automatic = supported(preference) ? preference : browserLanguage || 'en';
  const target = supported(requested) ? requested : pageLanguage === 'de' ? 'de' : automatic;
  if (target !== pageLanguage) {
    const url = new URL(target === 'de' ? 'de.html' : 'index.html', location.href);
    url.search = location.search;
    url.hash = location.hash;
    location.replace(url.href);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.language-link');
    function preserveSection() {
      const url = new URL(link.href);
      url.hash = location.hash;
      link.href = url.href;
    }
    preserveSection();
    window.addEventListener('hashchange', preserveSection);
  });
})();
