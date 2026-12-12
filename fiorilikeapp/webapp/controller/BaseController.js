sap.ui.define(
    [
        "sap/ui/core/mvc/Controller",
        "ey/ap/acc/util/formatter"
    ],
    function(Controller, formatter) {
        return Controller.extend("ey.ap.acc.controller.BaseController", {

          formatter : formatter

        })
    }
 );