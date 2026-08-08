const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const headerText = document.querySelector('.header_text');
const subText = document.querySelector('.sub_text');
const buttons = document.querySelector('.buttons');

// 'Yes' ခလုတ်ကို နှိပ်တဲ့အခါ
yesBtn.addEventListener('click', () => {
    headerText.classList.add('hidden');
    subText.classList.add('hidden');
    buttons.classList.add('hidden');
    message.classList.remove('hidden'); // အဖြေလက်ခံကြောင်း ပေါ်လာမယ်
});

// 'No' ခလုတ်ပေါ် Mouse တင်လိုက်တဲ့အခါ ထွက်ပြေးမယ့် function
noBtn.addEventListener('mouseover', () => {
    const x = Math.floor(Math.random() * (window.innerWidth - noBtn.clientWidth));
    const y = Math.floor(Math.random() * (window.innerHeight - noBtn.clientHeight));

    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});