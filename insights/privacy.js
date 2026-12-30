const choice = document.getElementById('privacy-exclude');
const message = document.getElementById('privacy-status');
const param = new URLSearchParams(location.search).get('lang');
let lang = param === 'en' ? 'en' : 'ko';
try {
  if (param === 'en' || param === 'ko') localStorage.setItem('subook-lang', param);
  else if (localStorage.getItem('subook-lang') === 'en') lang = 'en';
  choice.checked = localStorage.getItem('subook-insights-exclude') === '1';
} catch {
  message.textContent = lang === 'en' ? 'This browser cannot save your preferences.' : '이 브라우저에서는 설정을 저장할 수 없습니다.';
}

const en = lang === 'en';
if (en) {
  document.documentElement.lang = lang;
  document.title = 'Visitor statistics | SubookSubook';
  document.querySelector('.languages').setAttribute('aria-label', 'Language');
}
document.querySelector(`.languages a[lang="${lang}"]`).setAttribute('aria-current', 'page');
for (const block of document.querySelectorAll('[data-copy]')) block.hidden = block.lang !== lang;

choice.addEventListener('change', () => {
  try {
    localStorage.setItem('subook-insights-exclude', choice.checked ? '1' : '0');
    message.textContent = en
      ? (choice.checked ? 'This browser is now excluded from activity counts.' : 'Activity counts are now allowed.')
      : (choice.checked ? '새 행동 통계에서 제외하도록 저장했습니다.' : '새 행동 통계를 허용하도록 저장했습니다.');
  } catch {
    choice.checked = !choice.checked;
    message.textContent = en ? 'Could not save this setting.' : '설정을 저장하지 못했습니다.';
  }
});
