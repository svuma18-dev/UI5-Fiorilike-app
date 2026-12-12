sap.ui.define(
  [
     "sap/ui/model/json/JSONModel",
     "sap/ui/model/resource/ResourceModel",
  ], 
  function (JSONModel, ResourceModel) {
    return {

      createJSONModel: function (filePath) {
        
        //Step 1: Create a JSON model instance
        var oModel = new JSONModel();

        //Step 2: Load data into the model
        oModel.loadData(filePath);
        
        return oModel;
      },

      createResourceModel: function (filePath) {
        
        //Step 1: Create a Resource model instance
        var oResourceModel = new ResourceModel({
          bundleUrl: "i18n/i18n.properties"
        });

        return oResourceModel;
      }
    }

});