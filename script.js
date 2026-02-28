let remainingTimer = document.querySelector('#remainingTimer')//tempo rimanente//
let countdownInput = document.querySelector('#countdown-Input')//inserimento secondi//
let startBtn = document.querySelector('#startBtn')
let stopBtn = document.querySelector('#stopBtn')
let resetBtn = document.querySelector('#resetBtn')


let interval;
let counter;
let remainigSecond = 0


startBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    counter = countdownInput.value


    if(remainigSecond !== 0){
        counter = remainigSecond;
    }
    
    interval = setInterval(()=> {
        if(counter < 0){
            clearInterval(interval)
            remainingTimer.innerHTML = `tempo scaduto`
        }else{
            remainingTimer.innerHTML = counter
            counter --
        }
        
    }, 1000);
})

stopBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    remainigSecond = counter

})

resetBtn.addEventListener('click', ()=>{
    countdownInput.value = ``
    clearInterval(interval)
    remainingTimer.innerHTML = ``
})