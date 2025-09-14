$(document).ready(function(){
  $("#calculate").click(function(){
    // Get inputs
    let basic = parseFloat($("#basic").val()) || 0;
    let hra = parseFloat($("#hra").val()) || 0;
    let da = parseFloat($("#da").val()) || 0;
    let incentive = parseFloat($("#incentive").val()) || 0;

    // Calculate Gross Salary
    let gross = basic + hra + da + incentive;

    // Determine tax rate
    let taxRate = 0;
    if (gross > 80000) {
      taxRate = 0.20;
    } else if (gross > 60000) {
      taxRate = 0.15;
    } else if (gross > 40000) {
      taxRate = 0.10;
    } else if (gross > 20000) {
      taxRate = 0.05;
    }

    let tax = gross * taxRate;
    let net = gross - tax;

    // Display results
    $("#gross").text(gross.toFixed(2));
    $("#tax").text(tax.toFixed(2));
    $("#net").text(net.toFixed(2));
  });
});