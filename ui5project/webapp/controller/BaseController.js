sap.ui.define(
  [ 
    "sap/ui/core/mvc/Controller"
  
  ],
  function(Controller){

    return Controller.extend("ui5project.controller.BaseController", {
  

       x: 10,
       thisIsReuseFunction(){
          alert("This is reuse function!");
       }

    });

  }

)