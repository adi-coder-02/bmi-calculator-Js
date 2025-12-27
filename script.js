const unitSelector = document.getElementById("unit");
const metricForm = document.getElementById("metricForm");
const standardForm = document.getElementById("standardForm");
const result = document.querySelector(".result");

unitSelector.addEventListener('change' , function(){
    const selectedUnit = unitSelector.value;

    if(selectedUnit === "metric"){
        metricForm.style.display = "block";
        standardForm.style.display = "none";    
    }
    else if(selectedUnit === "standard") {
        metricForm.style.display = "none";
        standardForm.style.display = "block";
    }
})

metricForm.addEventListener('submit', function(e){
    e.preventDefault();
    const height = parseFloat(document.getElementById("metricHeight").value)
    const weight = parseFloat(document.getElementById("metricWeight").value)

    let bmi;

    if(isNaN(height) || isNaN(weight) || height<=0 || weight<=0){
        result.innerHTML = 'Please enter valid inputs';
        return;
    }
    else{
        bmi = weight / ((height / 100) ** 2);
        result.innerHTML = `Your BMI: ${bmi.toFixed(2)}`
    }
})

standardForm.addEventListener('submit', function(e){
    e.preventDefault();
    const standardHeightFeet = parseFloat(document.getElementById("standardHeightFeet").value);
    const standardHeightInches = parseFloat(document.getElementById("standardHeightInches").value);
    const standardWeight = parseFloat(document.getElementById("standardWeight").value);

    if(isNaN(standardHeightFeet) || isNaN(standardHeightInches) || isNaN(standardWeight) || standardHeightFeet<=0 || standardHeightInches<=0 || standardWeight<=0){
        result.innerHTML = 'Please enter valid inputs';
        return;
    }
    else{
        const totalHeightInches = (standardHeightFeet * 12) + standardHeightInches;
        const bmi = (standardWeight / (totalHeightInches ** 2)) * 703;
        result.innerHTML = `Your BMI : ${bmi.toFixed(2)}`
    }
})
