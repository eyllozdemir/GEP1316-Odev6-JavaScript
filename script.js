const theme = document.querySelector('#theme');
// Sayfanın renk temasını değiştirir ve düğmenin durumunu günceller.
function toggleTheme() {
    const dark = document.body.classList.toggle('dark');
    if (dark) theme.textContent = 'Aydınlık mod';
    else theme.textContent = 'Karanlık mod';
    theme.setAttribute('aria-pressed', String(dark));
}
theme.addEventListener('click', toggleTheme);

const form = document.querySelector('#contact');
const status = document.querySelector('#status');
// Boş alanları ve e-posta biçimini kontrol eder; gerçek gönderimi engeller.
function validateForm(event) {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();
    if (!name || !email || !message) {
        status.textContent = 'Lütfen tüm alanları doldurun.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Geçerli bir e-posta adresi girin.';
    } else {
        status.textContent = 'Doğrulama başarılı. Veri kaydedilmedi veya gönderilmedi.';
        form.reset();
    }
}
form.addEventListener('submit', validateForm);

let count = 0;
const display = document.querySelector('#count');
// Tıklanan düğmeye göre sayacı değiştirir; sıfırın altına inmesini önler.
function updateCounter(event) {
    const action = event.currentTarget.id;
    if (action === 'plus') count++;
    else if (action === 'minus' && count > 0) count--;
    else if (action === 'reset') count = 0;
    display.textContent = String(count);
}
document.querySelector('#plus').addEventListener('click', updateCounter);
document.querySelector('#minus').addEventListener('click', updateCounter);
document.querySelector('#reset').addEventListener('click', updateCounter);
