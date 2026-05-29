const calculateBtn = document.getElementById('calculateBtn');
const billInput = document.getElementById('bill');
const tipSelect = document.getElementById('tipPercentage');
const peopleInput = document.getElementById('people');

const tipAmountDisplay = document.getElementById('tipAmount');
const totalBillDisplay = document.getElementById('totalBill');
const totalPerPersonDisplay = document.getElementById('totalPerPerson');
const perPersonRow = document.getElementById('perPersonRow');

//Core Calculation Function
function calculateTip(){
    const billValue = parseFloat(billInput.value);
    const tipPercent = parseFloat(tipSelect.value);
    let peopleCount = parseInt(peopleInput.value);

    if (isNaN(billValue) || billValue <= 0){
        alert("Please enter a valid bill amount!");
        return;
    }
    if (isNaN(peopleCount) || peopleCount <1){
        peopleCount = 1;
        peopleInput.value = 1;
    }
    //Mathematical Calculations
    const calculatedTip = billValue*(tipPercent/100);
    const combinedTotal = billValue+calculatedTip;
    const splitTotal = combinedTotal/peopleCount;
     //Direct Ui string formatting using toFixed(2)
     tipAmountDisplay.textContent = calculatedTip.toFixed(2);
     totalBillDisplay.textContent = combinedTotal.toFixed(2);

     //Toggle the individual breakdown row visibility
     if (peopleCount > 1){
        perPersonRow.style.display = 'flex';
        totalPerPersonDisplay.textContent = splitTotal.toFixed(2);
     }else{
        perPersonRow.style.display = 'none';
     }
}
//Attach logic handler to button click event
calculateBtn.addEventListener('click', calculateTip);
