const navToggle = document.querySelector('.nav_toggle');
const navClose = document.querySelector('.nav_close');
const navBar = document.querySelector('.nav_bar');

navToggle.addEventListener('click',()=>{
    navBar.classList.add('active')
})

navClose.addEventListener('click', ()=>{
    navBar.classList.remove('active')
})