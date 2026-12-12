sap.ui.define(
      [], 
      function(){
        return {
          convertName: function(sValue){  
            if(sValue){
              return sValue.toUpperCase();
            }
        },

        getSalary: function(salary, currency){
         var oCurrencyFormat = sap.ui.core.format.NumberFormat.getCurrencyInstance();
         return oCurrencyFormat.format(salary, currency);
        }
    
    }    
});

 