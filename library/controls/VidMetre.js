
//----------------------------------------------------
//---------- VIDEO PROGRESS METRE --------------------
var VideoProgressMetre = function() {
	var VidPlayer;
	var Progress, Duration;		//.Duration in minutes:seconds format
	var TextPosition;

	var info;
};
VideoProgressMetre.prototype = new GenieControl();
VideoProgressMetre.prototype.Set = function(cnvs, specs, plyr) {
	GenieControl.prototype.Set.call(this, cnvs, specs);

	this.SetVidPlayer(plyr);
	this.SetData();
};
VideoProgressMetre.prototype.SetVidPlayer = function(plyr) {

	this.VidPlayer = plyr;
};
VideoProgressMetre.prototype.SetData = function() {

	this.SetDuration();

	this.TextPosition = new Coordinate2D();
	this.TextPosition.X = this.Specs.L + this.Specs.W + 55;
	this.TextPosition.Y = this.Specs.T + this.Specs.H;
	this.TextPosition.Y -= Math.round((this.Specs.H-StringUtils.GetTextHeight(this.Context.font, this.Context))/2);
};
VideoProgressMetre.prototype.SetDuration = function() {  //NOTE: is a separate function if a different video clip is loaded

	this.Duration = TimeUtils.GetMinSecFormat(Math.trunc(this.VidPlayer.duration));
};
VideoProgressMetre.prototype.Update = function() {

	//Erase
	Graphics.SetContext(this.SetContext);
	Graphics.DrawRectangle(this.Specs.L, this.Specs.T, this.Specs.W, this.Specs.H, this.Specs.COLOUR.PLAYER, 0);
	Graphics.DrawRectangle(this.Specs.L+this.Specs.W+55, this.Specs.T, 70, this.Specs.H, this.Specs.COLOUR.PLAYER, 0);		//TODO: HARD-CODED
	Graphics.ResetContext();

	//Update bar
	this.Progress = this.VidPlayer.currentTime / this.VidPlayer.duration;
	this.Draw();
};
VideoProgressMetre.prototype.UpdateClick = function() {

	if (this.CheckMouseDown()) {
		this.VidPlayer.currentTime = ((Mouse.Down.X-this.Specs.L)/this.Specs.W) * this.VidPlayer.duration;
		this.Update();
	}
};
VideoProgressMetre.prototype.Draw = function() {

	Graphics.SetContext(this.Context);
	Graphics.DrawRectangle(this.Specs.L+1, this.Specs.T+1, this.Specs.W-2, this.Specs.H-2, this.Specs.COLOUR.BACKGROUND, 0);
	Graphics.DrawRectangle(this.Specs.L+1, this.Specs.T+1, this.Progress*(this.Specs.W-2), this.Specs.H-2, this.Specs.COLOUR.BAR, 0);
	Graphics.DrawRectangle(this.Specs.L, this.Specs.T, this.Specs.W, this.Specs.H, "black", 1);
	Graphics.ResetContext();

	this.DisplayTimeElapsed();
};
VideoProgressMetre.prototype.DisplayTimeElapsed = function() {

	Text.SetContext(this.Context);
	this.info = TimeUtils.GetMinSecFormat(Math.trunc(this.VidPlayer.currentTime)) + "/" + this.Duration;
	Text.Write(this.info, this.TextPosition.X, this.TextPosition.Y);
	Text.ResetContext();
};
