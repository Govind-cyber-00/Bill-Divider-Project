const billAmountInput = document.querySelector('#bill-amount');
const customTipInput = document.querySelector('.custom-tip');
const numberOfPeopleInput = document.querySelector('.number-of-people');
const generateBillBtn = document.querySelector('.generate-bill-btn');
const tipAmountOutput = document.querySelector('.tip-amount span');
const totalBillOutput = document.querySelector('.total span');
const eachPersonBillOutput = document.querySelector('.each-person-bill span');
const tipscontainer = document.querySelector('.tip-container')
const resetBtn = document.querySelector('.reset-btn')
let tipPercentage

generateBillBtn.addEventListener('click', () => {
    const billAmount = parseFloat(billAmountInput.value);
    const numberOfPeople = parseInt(numberOfPeopleInput.value);

    if (isNaN(billAmount) || billAmount <= 0) {
        alert('Please enter a valid bill amount');
        return;
    }

    if (isNaN(numberOfPeople) || numberOfPeople <= 0) {
        alert('Please enter a valid number of people');
        return;
    }

    const tipPercentage = 10; // Example: 10% tip
    const tipAmount = (billAmount * tipPercentage) / 100;
    const totalBill = billAmount + tipAmount;
    const eachPersonBill = totalBill / numberOfPeople;

    // Update the outputs
    tipAmountOutput.innerText = `₹${tipAmount.toFixed(2)}`;
    totalBillOutput.innerText = `₹${totalBill.toFixed(2)}`;
    eachPersonBillOutput.innerText = `₹${eachPersonBill.toFixed(2)}`;

    resetBtn.disabled =false
    generateBillBtn.disabled =true
});

tipscontainer.addEventListener('click', (e) => {
    if(tipscontainer.classList.contains('disabled')) return

    if (e.target !== tipscontainer) {
        [...tipscontainer.children].forEach((tip) => tip.classList.remove('selected'))
        e.target.classList.add('selected')
        tipPercentage = parseInt(e.target.innerText)
        customTipInput.value = ''

        if(numberOfPeopleInput.value && tipPercentage){
            generateBillBtn.disabled =false
        }
        else{
             generateBillBtn.disabled =true
        }
    }
})



customTipInput.addEventListener('input', () => {
   
    tipPercentage = parseInt(customTipInput.value);
    [...tipscontainer.children].forEach((tip) => tip.classList.remove('selected'))

     if(numberOfPeopleInput.value && tipPercentage){
            generateBillBtn.disabled =false
        }
        else{
             generateBillBtn.disabled =true
        }
})


resetBtn.addEventListener('click', () =>{
    tipPercentage = undefined
    billAmountInput.value = ''
    customTipInput.value = ''
    numberOfPeopleInput.innerText = ''
    numberOfPeopleInput.innerText = ''
    numberOfPeopleInput.value = ''
        ;[...tipscontainer.children].forEach((tip) => tip.classList.remove('selected'))
        resetBtn.disabled = true

})


billAmountInput.addEventListener('input',() =>{
    if(billAmountInput.value){
        customTipInput.disabled = false
        numberOfPeopleInput.disabled = false
        tipscontainer.classList.remove('disabled')
        
    }
    else{
         customTipInput.disabled = true
        numberOfPeopleInput.disabled = true
        tipscontainer.classList.add('disabled')
    }
})

numberOfPeopleInput.addEventListener('input',() =>{
     if(numberOfPeopleInput.value && tipPercentage){
            generateBillBtn.disabled =false
        }
        else{
             generateBillBtn.disabled =true
        }

})