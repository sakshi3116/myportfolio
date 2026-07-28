// Typing Animation

var typed = new Typed("#element", {
    strings: [
        "Web Developer",
        "Frontend Developer",
        "DSA Enthusiast",
        "Problem Solver"
    ],
    typeSpeed:70,
    backSpeed:50,
    backDelay:1200,
    loop:true
});


document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior:"smooth"
            });
        }

    });

});