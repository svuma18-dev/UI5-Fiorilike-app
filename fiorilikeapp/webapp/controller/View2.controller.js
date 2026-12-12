sap.ui.define(
    [
      "ey/ap/acc/controller/BaseController",
      "sap/m/MessageBox",
      "sap/m/MessageToast"

    ],
    function(BaseController, MessageBox, MessageToast) {
        return BaseController.extend("ey.ap.acc.controller.View2", {

          onGoToBackPage: function() {
            //get the app container control from rootview
            var oAppCon = this.getView().getParent();
            oAppCon.to("idView1");
          },

          onSave: function() {
            debugger;
            MessageBox.confirm("Do you want to save the data?", {
              onClose: function(oAction) {
                if (oAction === "OK") {
                  MessageToast.show("Data saved successfully");
                }else {
                  MessageToast.show("Data not saved");
                }
              }           
             });
            
          },

          onCancel: function() {
          

          }

        });
    });