// Navigation
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.style.display="none");
  document.getElementById(id).style.display="block";
}
// Show Home by default
showPage("home");

// 1. CO₂ Car Calculator
function calculateCO2(){
  let eff = Number(document.getElementById("fuelEff").value);
  let km = Number(document.getElementById("distance").value);
  if(eff <=0 || km <=0){
    document.getElementById("co2Result").innerText="Invalid input";
    return;
  }
  let co2PerL = 2.31; // kg CO₂ per liter
  let litersUsed = km / eff;
  let totalCO2 = litersUsed * co2PerL;
  document.getElementById("co2Result").innerText = `Estimated CO₂: ${totalCO2.toFixed(2)} kg/year`;
}

// 2. Natural Disaster Simulator (enhanced)
function simulateDisaster(){
  const type = document.getElementById("disasterType").value;
  const casualties = Math.floor(Math.random()*5000);
  const economicLoss = (Math.random()*100).toFixed(2);
  const affectedPop = (Math.random()*20+1).toFixed(1); // %
  const infraDamage = (Math.random()*50+10).toFixed(1); // %
  const currencyImpact = (Math.random()*10-5).toFixed(2); // +/- %

  document.getElementById("disasterResult").innerText =
    `${type} Impact:
Estimated casualties: ${casualties}
Economic loss: $${economicLoss}M
Affected population: ${affectedPop}%
Infrastructure damage: ${infraDamage}%
Currency fluctuation: ${currencyImpact}%`;
}

// 3. Currency & Economy
function convertCurrency(){
  let amt = Number(document.getElementById("amount").value);
  let cur = document.getElementById("currencySelect").value;
  if(amt <= 0){ 
    document.getElementById("currencyResult").innerText="Invalid amount"; 
    return; 
  }
  let rates = {EUR: 0.91, JPY: 136.2, GBP: 0.77}; // example rates
  let converted = (amt*rates[cur]).toFixed(2);
  document.getElementById("currencyResult").innerText = `Converted amount: ${converted} ${cur}`;
}
