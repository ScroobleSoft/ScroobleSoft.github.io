
//-------------------------------------------------
//---------- VID CONTROLS VIEW --------------------
var VidControlsView = function() {
	var VidPlayer;
	var VidControls;
};
VidControlsView.prototype = new GenieView();
VidControlsView.prototype.Set = function(cnvs, specs, plyr) {

	this.VidPlayer = plyr;

	GenieView.prototype.Set.call(this, cnvs, specs);
};
VidControlsView.prototype.SetControls = function() {

	this.VidControls = new VideoControlsGroup();
	this.VidControls.Set(this, null, this.VidPlayer);
};
VidControlsView.prototype.Open = function() {
	GenieView.prototype.Open.call(this);

	this.VidControls.Display();
};
VidControlsView.prototype.Update = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.Update.bind(this));

	this.VidControls.Update();
};
VidControlsView.prototype.Draw = function() {

	Text.Write("Vidtrix", 5, 33, { FONT: "32px Arial", STYLE: FONT.STYLE.BOLD, COLOUR: "blue" } );
};
