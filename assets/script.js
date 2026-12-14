document.querySelectorAll('.menu-toggle').forEach(button=>{
  button.addEventListener('click',()=>{
    const nav=document.querySelector('.nav-links');
    const open=nav.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
  });
});
document.querySelectorAll('[data-order]').forEach(button=>{
  button.addEventListener('click',()=>{
    const product=button.getAttribute('data-order');
    window.location.href='contact.html?product='+encodeURIComponent(product);
  });
});
const form=document.querySelector('#contactForm');
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const name=form.elements.name.value.trim();
    const email=form.elements.email.value.trim();
    const message=form.elements.message.value.trim();
    const subject=encodeURIComponent('Cake Bliss enquiry from '+name);
    const body=encodeURIComponent('Name: '+name+'\\nEmail: '+email+'\\n\\n'+message);
    window.location.href='mailto:hello@cakebliss.in?subject='+subject+'&body='+body;
    document.querySelector('#formNote').textContent='Your email app will open with your message ready to send.';
  });
}
const params=new URLSearchParams(location.search);
const productField=document.querySelector('#message');
if(productField && params.get('product')) productField.value='I would like to order: '+params.get('product');