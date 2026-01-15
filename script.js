let btnElement = document.querySelectorAll('button')

btnElement.forEach(eachBtn => {
    eachBtn.addEventListener('click', () => {
        let tr = eachBtn.closest('tr');
        tr.remove();
    })
})

///////////////////////////////////////////////////////////////////////////


let increseBtn = document.getElementById('increse');
let decreseBtn = document.getElementById('decrese');
let showCount = document.getElementById('counter')
let count = 0;

increseBtn.addEventListener('click', () => {
    count++;
    showCount.textContent = count;
})
decreseBtn.addEventListener('click', () => {
    count--;
    showCount.textContent = count;
})