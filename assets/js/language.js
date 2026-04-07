'use strict';

/**
 * Language Switcher and Complete i18n Support
 */

let currentLanguage = localStorage.getItem('language') || 'ar';
let translations = {};

// Load translations
async function loadTranslations() {
  try {
    const response = await fetch('./assets/js/translations.json');
    if (!response.ok) {
      throw new Error(`Failed to load translations: ${response.status}`);
    }
    translations = await response.json();
    // Set initial language on page load
    setLanguage(currentLanguage);
  } catch (error) {
    console.error('Error loading translations:', error);
    setLanguage(currentLanguage);
  }
}

// Set language and update page
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  // Update HTML lang and dir attributes
  const htmlElement = document.documentElement;
  htmlElement.lang = lang;
  htmlElement.setAttribute('data-language', lang);
  htmlElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  updateDocumentTitle(lang);
  
  // Update language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    }
  });
  
  // Update page content only when translations are available
  if (translations[lang]) {
    updatePageContent();
  }

  toggleLocalizedContent(lang);
}

function updateDocumentTitle(lang) {
  const body = document.body;

  if (body?.dataset?.titleAr && body?.dataset?.titleFr) {
    document.title = lang === 'ar' ? body.dataset.titleAr : body.dataset.titleFr;
    return;
  }

  const page = document.body?.dataset?.page || 'home';
  const titleKey = page === 'contact' ? 'meta.contactTitle' : 'meta.homeTitle';
  const translatedTitle = getTranslation(titleKey);

  if (translatedTitle !== titleKey) {
    document.title = translatedTitle;
  }
}

// Get translation value by key path (e.g., "nav.home")
function getTranslation(key) {
  const t = translations[currentLanguage];
  if (!t) return key;
  
  const keys = key.split('.');
  let value = t;
  
  for (let k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

// Update content based on current language
function updatePageContent() {
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    const value = getTranslation(key);
    
    if (element.tagName === 'INPUT' && (element.type === 'email' || element.type === 'text')) {
      element.placeholder = value;
    } else if (element.tagName === 'TEXTAREA') {
      element.placeholder = value;
    } else {
      element.innerHTML = value.replace(/\n/g, '<br>');
    }
  });
}

function toggleLocalizedContent(lang) {
  document.querySelectorAll('[data-lang-content]').forEach((element) => {
    const contentLang = element.getAttribute('data-lang-content');
    element.hidden = contentLang !== lang;
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Load translations
  loadTranslations();
  
  // Set up language button listeners
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.getAttribute('data-lang');
      setLanguage(lang);
    });
  });
});
