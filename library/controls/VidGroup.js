
//----------------------------------------------------
//---------- VIDEO CONTROLS GROUP --------------------
var VideoControlsGroup = function() {
	var View, Specs;
	var VidPlayer;
	var PlayButton, PauseButton, StopButton, PlaybackButtons;								//.PlaybackButtons currently REDUNDANT
	var ReverseButton, RewindButton, ForwardButton, JumpButton, ProgressButtons;
	var ProgressMetre;
};
VideoControlsGroup.prototype = new GenieControl();
VideoControlsGroup.prototype.Set = function(view, specs, player) {

	this.View = view;
	this.Specs = specs || VIDEoPLAYER;
	this.VidPlayer = player;
	this.SetControls();
};
VideoControlsGroup.prototype.SetControls = function() {

	this.SetPlaybackButtons();
	this.SetProgressButtons();

	if (this.Specs.METRE) {
		this.ProgressMetre = new VideoProgressMetre()
		this.ProgressMetre.Set(this.View.Canvas, this.Specs.METRE, this.VidPlayer);
		this.View.Controls.push(this.ProgressMetre);
	}
};
VideoControlsGroup.prototype.SetPlaybackButtons = function() {

	if (this.Specs.BUTTON.PLAY)
		this.PlayButton = this.View.SetTextButton(this.Specs.BUTTON.PLAY, RaisedCornerImages, Text);
	if (this.Specs.BUTTON.PAUSE)
		this.PauseButton = this.View.SetTextButton(this.Specs.BUTTON.PAUSE, RaisedCornerImages, Text);
	if (this.Specs.BUTTON.STOP)
		this.StopButton = this.View.SetTextButton(this.Specs.BUTTON.STOP, RaisedCornerImages, Text);
	this.PlaybackButtons = [ this.PlayButton, this.PauseButton, this.StopButton ];
};
VideoControlsGroup.prototype.SetProgressButtons = function() {

	if (this.Specs.BUTTON.REVERSE)
		this.ReverseButton = this.View.SetImageButton(this.Specs.BUTTON.REVERSE, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RaisedCornerImages);
	if (this.Specs.BUTTON.REWIND)
		this.RewindButton = this.View.SetImageButton(this.Specs.BUTTON.REWIND, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RaisedCornerImages);
	if (this.Specs.BUTTON.FORWARD)
		this.ForwardButton = this.View.SetImageButton(this.Specs.BUTTON.FORWARD, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RaisedCornerImages);
	if (this.Specs.BUTTON.JUMP)
		this.JumpButton = this.View.SetImageButton(this.Specs.BUTTON.JUMP, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RaisedCornerImages);
	this.ProgressButtons = [ this.ReverseButton, this.RewindButton, this.ForwardButton, this.JumpButton ];
};
VideoControlsGroup.prototype.Display = function() {

	this.PauseButton.Disable();
	this.StopButton.Disable();
//	this.ProgressButtons.forEach( function(btn) {btn.Disable();} );		TODO: ATM, these are not dynamic
};
VideoControlsGroup.prototype.Update = function() {

	this.UpdatePlaybackButtons();
	this.UpdateProgressButtons();
	if (!this.VidPlayer.paused)
		this.ProgressMetre.Update();
	if (this.VidPlayer.ended) {
		this.PlayButton.Enable();
		this.PauseButton.Disable();
		this.StopButton.Disable();		
	}

	this.ProgressMetre.UpdateClick();
};
VideoControlsGroup.prototype.UpdatePlaybackButtons = function() {

	if (this.PlayButton.CheckClicked()) {
		if (this.VidPlayer.currentTime==this.VidPlayer.duration)
			this.VidPlayer.currentTime = 0;
		this.VidPlayer.play();
		this.PlayButton.Disable();
		this.PauseButton.Enable();
		this.StopButton.Enable();
	}

	if (this.PauseButton.CheckClicked()) {
		this.VidPlayer.pause();
		this.PlayButton.Enable();
		this.PauseButton.Disable();
		this.StopButton.Disable();
	}

	if (this.StopButton.CheckClicked()) {
		this.VidPlayer.pause();
		this.PlayButton.Enable();
		this.PauseButton.Disable();
		this.StopButton.Disable();
		this.VidPlayer.currentTime = 0;
		this.ProgressMetre.Update();
	}
};
VideoControlsGroup.prototype.UpdateProgressButtons = function() {

	if (this.ReverseButton.CheckClicked()) {
		if (this.VidPlayer.currentTime<5)
			this.VidPlayer.currentTime = 0;
		else
			this.VidPlayer.currentTime -= 5;
		this.ProgressMetre.Update();
	}

	if (this.RewindButton.CheckClicked()) {
		if (this.VidPlayer.currentTime<1)
			this.VidPlayer.currentTime = 0;
		else
			--this.VidPlayer.currentTime;
		this.ProgressMetre.Update();
	}

	if (this.ForwardButton.CheckClicked()) {
		if ((this.VidPlayer.duration-this.VidPlayer.currentTime)<1) {
			this.VidPlayer.currentTime = this.VidPlayer.duration;
			this.PauseButton.Disable();
			this.StopButton.Disable();
		} else
			++this.VidPlayer.currentTime;
		this.ProgressMetre.Update();
	}

	if (this.JumpButton.CheckClicked()) {
		if ((this.VidPlayer.duration-this.VidPlayer.currentTime)<5) {
			this.VidPlayer.currentTime = this.VidPlayer.duration;
			this.PauseButton.Disable();
			this.StopButton.Disable();
		} else
			this.VidPlayer.currentTime += 5;
		this.ProgressMetre.Update();
	}
};
VideoControlsGroup.prototype.CheckVideoPlaying = function() {

	if (this.VidPlayer.paused)
		return (false);

	return (true)
};
