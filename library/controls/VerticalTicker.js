
//-----------------------------------------------
//---------- VERTICAL TICKER --------------------
var VerticalTicker = function() {
};
VerticalTicker.prototype = new GenieTicker();
VerticalTicker.prototype.Set = function(cnvs, specs) {
   GenieTicker.prototype.Set.call(this, cnvs, specs);

};
