
//--------------------------------------------
//---------- VIDEO PLAYER --------------------
var VideoPlayer = function () {
};
VideoPlayer.prototype = new GenieGame();
VideoPlayer.prototype.Set = function(intrfc, gTool, tWriter, rGenerator) {

	this.Interface = intrfc;
	this.Screen = this.Interface.PrimeScape.Context;
	this.GraphicsTool = gTool;
	this.TextWriter = tWriter;
	this.Randomizer = rGenerator;

   this.Components = new VidComponents();
};
VideoPlayer.prototype.SetComponents = function() {

   this.Components.Set(this.Interface, this.GraphicsTool, this.TextWriter, this.Randomizer);
};
VideoPlayer.prototype.CheckImagesLoaded = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.CheckImagesLoaded.bind(this));

	if (ImageManager.AllLoaded) {
		cancelAnimationFrame(this.AnimationFrameHandle);
		this.SetComponents();
		Graphics = this.GraphicsTool;		//TEMP HACK!
		Text = this.TextWriter;				//TEMP HACK!
		ControlsView.Open();
		ControlsView.Update();
	}
};
