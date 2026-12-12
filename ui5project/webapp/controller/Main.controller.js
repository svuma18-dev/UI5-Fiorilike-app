sap.ui.define([ 
    "ui5project/controller/BaseController",
    "ui5project/model/models",
    "ui5project/util/lifeSaver"
  ], 
  function (BaseController, models, lifeSaver) { 
      return BaseController.extend("ui5project.controller.Main", {
      

        //global variable for formatter
        formatter : lifeSaver, 

        //create a global variable at controller level
        oCore : sap.ui.getCore(),

      onInit: function (){
        // Initialization code can go here
        //alert("Controller Initialized");
        // console.log("Controller Initialized");
        
        var oModel = models.createJSONModel("model/mockdata/sample.json");

        //step 3: The model should be made aware to the application
        this.oCore.setModel(oModel);

        //Named model --> got sample data
        var oModel2 = models.createJSONModel("model/mockdata/got.json");

        //Named model to tell UI5 how to differ second model with name 
        this.oCore.setModel(oModel2, "got");

        //Resource model --> for i18n
        var oResourceModel = models.createResourceModel(); 
        this.oCore.setModel(oResourceModel, "i18n"); 

        //syntax - 3
        // var oFiledSalary = this.getView().byId("empSalary");
        // oFiledSalary.bindValue("/empStr/empSalary");

        //another way of creating global variable
        this.oLocalModel = oModel;

        //  this.getView().byId("idMyTable").bindRows("/empTab");
        //this.getView().byId("idMyTable").bindAggregation("rows", "got>/empTab")

        // this.getView().byId("idMyTable").bindAggregation("rows", "/empTab");

      },

      onBeforeRendering: function(){

        // if ( this.oLocalModel.getProperty("/empStr/empName") === "Jane" ){
        //      this.getView().byId("idMyTable").getColumns()[2].setVisible(false);     
            
        // }
      },

      onAfterRendering: function(){

        $("#idView1--idSparta").fadeOut(800, function(){
          $(this).fadeIn()
        });

      },

      onFlipflop: function(){

          
      },

      onButtonPress: function (){
      // Button press event handler
      window.open("https://www.sap.com", "_blank");
      },

      onRowSelect: function(oEvent){
        //Step 1: whenever user select the row , get me the address of the element
        var oContext = oEvent.getParameter("rowContext").getPath();
        //Step 2 : get the object of the simple form
        var oSimpleForm = this.getView().byId("idSparta");
        ///Step 3: bind the element (memory) of selected row with form
        oSimpleForm.bindElement(oContext);

      },

      onShowData: function () {
        // get the model from the core
       // var oModel = this.oCore.getModel();

        // pass the path to the model to get the data
        var oData = this.oLocalModel.getProperty("/empStr");
        
        //print data to the console
        console.log(oData); 

      },
      onChangeData: function () {
        // get the model from the core
        //var oModel = this.oCore.getModel();

        // pass the path to the model to get the data
        this.oLocalModel.setProperty("/empStr/empName", "HHH");

      },
      onSparta: function () {
        // get the model from the core
        //var oModel = this.oCore.getModel();

        var currentValue = this.oLocalModel.getProperty("/empStr/sparta");

        if (currentValue === true) {
          this.oLocalModel.setProperty("/empStr/sparta", false);
        }else{
          this.oLocalModel.setProperty("/empStr/sparta", true);
        }
      }

      });
  });