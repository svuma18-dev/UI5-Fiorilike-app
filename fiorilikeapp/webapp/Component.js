sap.ui.define(
    [
        "sap/ui/core/UIComponent"
    ], 
    function(UIComponent) {
      return UIComponent.extend("ey.ap.acc.Component", {
        
        metadata: {
         
            manifest: "json",

        },

        init: function() {
            //we call the init function of the parent
            UIComponent.prototype.init.apply(this);
        },
        createContent: function() {

          //create an overall view of the application
          var oRootView = new sap.ui.view({
              id: "idRootView",
              viewName: "ey.ap.acc.view.App",
              type: "XML"
          });

          //These are thw 2 views which are added inside container
          var oView1 = new sap.ui.view({
              id: "idView1",
              viewName: "ey.ap.acc.view.View1",
              type: "XML"
          });

          var oView2 = new sap.ui.view({
              id: "idView2",
              viewName: "ey.ap.acc.view.View2",
              type: "XML"
          });

          //get the app container control from rootview
          var oAppCon = oRootView.byId("appCon");

          //add the 2 views inside the app container to encapsulate
          oAppCon.addPage(oView1).addPage(oView2) ;

          return oRootView;

        },

        destroy: function() {
        }

      });
    }
  );