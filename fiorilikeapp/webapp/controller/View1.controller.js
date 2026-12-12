sap.ui.define(
    [
      "ey/ap/acc/controller/BaseController",
      "sap/ui/model/Filter",
      "sap/ui/model/FilterOperator",
      "sap/m/MessageBox",
      "sap/m/MessageToast"
    ],
    function(BaseController, Filter, FilterOperator, MessageBox, MessageToast) {
        return BaseController.extend("ey.ap.acc.controller.View1", {

          onInit: function(){
            //debugger;
            //this.getOwnerComponent().getManifest()
            //this.getOwnerComponent().getModel()

          },
          onSelectItem: function(oEvent){
            debugger; 
            //step 1: get the path of the element selected by user
            var sPath = oEvent.getParameter("listItem").getBindingContextPath();
            //step 2: get the View2 object
            var oView2 = this.getView().getParent().getPage("idView2");
            //step 3 : bind element
            oView2.bindElement(sPath);
            //step 4: Nav to View2
            this.onGoToNextPage();

          },
          onDelete: function(){
           debugger;
            var oList = this.getView().byId("idList");
                  var oSelectedItem = oList.getSeletedItem(0);
                  oList.removeItem(oSelectedItem);

            // MessageBox.confirm("Do you want to continue?", {
            //   title:"Conformation",
            //   actions: [MessageBox.Action.YES, MessageBox.Action.NO],
            //   onClose: function(oAction){
            //     debugger;
            //     if (oAction === MessageBox.Action.YES ){
            //       var oList = this.getView().byId("idList");
            //       var oSelectedItem = oList.oSelectedItem();
            //       oList.removeItem(oSelectedItem);
            //     }else{
            //       MessageToast.show("No action performed!");
            //     }
            //   }
            // });
          },
          onSearch: function(oEvent){
            //step 1: get the text typed by user in search field
            var sQuery = oEvent.getParameter("query");
            console.log(sQuery);

            //step 2: construct a filter object from sap.ui.model
            var oFilter1 = new Filter("name", FilterOperator.Contains ,sQuery);
            var oFilter2 = new Filter("taste", FilterOperator.Contains ,sQuery);
            var aFilter = [oFilter1, oFilter2];

            //make a filter that is not exclusive AND , make rather OR 
            var oFilter = new Filter({
                 filters: aFilter,
                 and: false
            });

            //step 3: inject this filter to the items aggregation of list control
            var oList = this.getView().byId("idList");
            oList.getBinding("items").filter(oFilter);

          },

          onGoToNextPage: function() {
            //get the app container control from rootview
            var oAppCon = this.getView().getParent();
            oAppCon.to("idView2");
          }

        });
    });