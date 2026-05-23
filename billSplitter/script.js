const totalBill=document.querySelector('.totalBill');

const form=document.querySelector('form');
const generateBillBtn=document.querySelector('.generateBillBtn')
const tipAmountOutput=document.querySelector('.tipAmountOutput');
const totalOutput=document.querySelector('.totalOutput');
const eachPersonBillOutput=document.querySelector('.eachPersonBillOutput');
const resetBtn=document.querySelector('.resetBtn');

let tipPercent=0;

document.querySelector('.fivePercent').addEventListener('click', () => tipPercent = 5);
document.querySelector('.tenPercent').addEventListener('click', () => tipPercent = 10);
document.querySelector('.fifteenPercent').addEventListener('click', () => tipPercent = 15);
document.querySelector('.twentyPercent').addEventListener('click', () => tipPercent = 20);
document.querySelector('.twentyFivePercent').addEventListener('click', () => tipPercent = 25);

generateBillBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    const totalBillInput=Number(form.totalBill.value);
    const numberOfPeopleInput=Number(form.numberOfPeopleInput.value);
    const tipInput=Number(form.customTipInput.value);

     if (!totalBillInput || numberOfPeopleInput <= 0) {
        alert("Please enter valid bill and number of people");
        return;
    }
    
    const finalTipPercent=tipInput || tipPercent;
    const tipAmount=totalBillInput *(finalTipPercent/100);
    const finalAmount=tipAmount+totalBillInput;
    
    tipAmountOutput.innerText=tipAmount;
    totalOutput.innerText=finalAmount;
    eachPersonBillOutput.innerText=finalAmount/numberOfPeopleInput;


})
resetBtn.addEventListener('click',()=>{
    tipAmountOutput.innerText=0;
    totalOutput.innerText=0;
    eachPersonBillOutput.innerText=0;
})
