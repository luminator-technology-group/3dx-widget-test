function executeInitWidget(w)
{
    var myWidget = {

        onLoad: function ()
        {
            console.log("3DX Widget onLoad");

            w.body.innerHTML =
                "<h2>3DX Widget Test</h2>" +
                "<p>Widget compiled successfully.</p>";
        },

        onRefresh: function ()
        {
            console.log("3DX Widget onRefresh");
        }
    };

    w.addEvent("onLoad", myWidget.onLoad);
    w.addEvent("onRefresh", myWidget.onRefresh);
}
