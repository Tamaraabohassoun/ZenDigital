let slides=[{
    content1:'"Working with Zen Digital transformed our online presence. Our website traffic increased by 200% in just three months!"',
    content2:'- Sarah Johnson, Marketing Director'
},
{
    content1:'"The team delivered exactly what we needed on time and within budget. I would highly recommend their services.',
    content2:'- Michael Chen, Startup Founder'

},
{
    content1:'"Their attention to detail and creative approach helped us stand out in a crowded market. Excellent work!"',
    content2:'- Emily Rodriguez, Business Owner'
}

];
let content1=document.getElementById('content1');
//console.log(content1);
let content2=document.getElementById('content2');
//console.log(content2);
let dots=document.querySelectorAll('.dot');
//console.log(dot);
function changeSlide(index){
    content1.textContent=slides[index].content1;
    content2.textContent=slides[index].content2;


dots.forEach(dot=>{
    dot.classList.remove('bg-five');
    dot.classList.add('bg-primary');
});
dots[index].classList.remove('bg-primary');
dots[index].classList.add('bg-five');}
let btn=document.querySelector('.btn');
//console.log(btn);
window.addEventListener('scroll',()=>{
    if(scrollY>=400){
        btn.style.display='block';
    }
    else{
        btn.style.display='none';
    }
})

btn.addEventListener('click',()=>{
    scroll(0,0);
    
})

let link1=document.getElementById('link1');
//console.log(link1)
let link2=document.getElementById('link2');
//console.log(link2);
let page1=document.getElementById('page1');
//console.log(page1);
let page2=document.getElementById('page2');
//console.log(page2);

link1.addEventListener('click',()=>{
    page2.style.display='none';
    page1.style.display='block';

});
link2.addEventListener('click',()=>{
    page1.style.display='none';
    page2.style.display='block';
});




let link1mb=document.getElementById('link1mb');
//console.log(link1mb);
let link2mb=document.getElementById('link2mb');
//console.log(link2mb);

link1mb.addEventListener('click',()=>{
    page2.style.display='none';
    page1.style.display='block';
    menu.classList.add('hidden');
    
});

link2mb.addEventListener('click',()=>{
    page1.style.display='none';
    page2.style.display='block';
    menu.classList.add('hidden');
   
});



let card=document.querySelectorAll('.card');
//console.log(card);
let menu=document.getElementById('mobileMenu');

function deleteCard(index){
    card[index].classList.add('translate-x-6','opacity-0');
    setTimeout(()=>{
        card[index].style.display='none'},500);
    }

    function toggleMenu(){
       menu.classList.toggle('translate-x-full');
       menu.classList.remove('hidden');
       
        
    }
    
function themeApp(){
    let isDark=document.body.classList.contains('dark-theme');
    document.querySelectorAll('.darkToggle').forEach(toggle=>{
        let moon=toggle.querySelector('.moonIcon');
        let sun=toggle.querySelector('.sunIcon');
        if(isDark){
            moon.classList.add('hidden');
            sun.classList.remove('hidden');
        }
        else{
            moon.classList.remove('hidden');
            sun.classList.add('hidden');
        }

    })
}
let toggles=document.querySelectorAll('.darkToggle');
toggles.forEach(toggle=>{
    toggle.addEventListener('click',()=>{
        document.body.classList.toggle('dark-theme');
        themeApp();
    })
});

window.addEventListener('resize',themeApp);
window.addEventListener('load',themeApp);





