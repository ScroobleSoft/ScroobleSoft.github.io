
//------------------------------------------------
//---------- SOLAR INTRO VIEW --------------------
var SolarIntroView = function() {
	var WordsImage;
	var DailyButton, RandomButton, PastButton, SerialButton, FreebooterButton;
};
SolarIntroView.prototype = new GenieView();
SolarIntroView.prototype.Set = function(cnvs, specs) {
	GenieView.prototype.Set.call(this, cnvs, specs);

};
SolarIntroView.prototype.SetImages = function() {

	this.WordsImage = this.SetImage(ImageManager.Pics[IMAGeINDEX.MOBILE], this.Specs.IMAGE.WORDS);
};
SolarIntroView.prototype.SetControls = function() {

	this.DailyButton = this.SetImageButton(this.Specs.BUTTON.DAILY, ImageManager.Pics[IMAGeINDEX.MOBILE], RaisedCornerImages);
	this.RandomButton = this.SetImageButton(this.Specs.BUTTON.RANDOM, ImageManager.Pics[IMAGeINDEX.MOBILE], RaisedCornerImages);
	this.PastButton = this.SetImageButton(this.Specs.BUTTON.PAST, ImageManager.Pics[IMAGeINDEX.MOBILE], RaisedCornerImages);
	this.SerialButton = this.SetImageButton(this.Specs.BUTTON.SERIAL, ImageManager.Pics[IMAGeINDEX.MOBILE], RaisedCornerImages);
	this.FreebooterButton = this.SetImageButton(this.Specs.BUTTON.FREEBOOTER, ImageManager.Pics[IMAGeINDEX.MOBILE], RaisedCornerImages);
};
SolarIntroView.prototype.ShowControls = function() {  //UNLOGGED - dummy function
};
SolarIntroView.prototype.Open = function() {
	GenieView.prototype.Open.call(this);

	Starfield.Generate();
};
SolarIntroView.prototype.Update = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.Update.bind(this));

	Starfield.Draw();
	Cockpit.Draw();

	this.WordsImage.Draw();

	Starfield.Update();
	this.Controls.forEach( function(cntrls) {cntrls.Show()} );
	this.UpdateButtons();

	this.InfoView.Update();
	this.ConsoleView.Update();
};
SolarIntroView.prototype.UpdateButtons = function() {  //UNLOGGED - may only be TEMP

	if (this.DailyButton.CheckClicked()) {
		WordsInfoView.Format = VIEW.WORDS.INFO.FORMAT.DAILY;
		ButtonSound.Play();
		this.Close(this.OpenWordsView.bind(this), 100);
	}

	if (this.RandomButton.CheckClicked()) {
		ButtonSound.Play();
		WordsInfoView.Format = VIEW.WORDS.INFO.FORMAT.RANDOM;
		this.Close(this.OpenWordsView.bind(this), 100);
	}

	if (this.PastButton.CheckClicked()) {
		ButtonSound.Play();
		alert("Not yet implemented.");
		return;
		WordsInfoView.Format = VIEW.WORDS.INFO.FORMAT.PAST;
		this.Close(this.OpenPastGamesView.bind(this), 100);
	} 

	if (this.SerialButton.CheckClicked()) {
		ButtonSound.Play();
		alert("Not yet implemented.");
		return;
		WordsInfoView.Format = VIEW.WORDS.INFO.FORMAT.SERIAL;
		this.Close(this.OpenSerialGamesView.bind(this), 100);
	}

	if (this.FreebooterButton.CheckClicked()) {
		ButtonSound.Play();
		this.ConsoleView.SetGame();
		this.Close(this.OpenDockedView.bind(this), 100);
	}
};
SolarIntroView.prototype.CloseAll = function() {  //TODO: Mobile only, possibly

	GenieView.prototype.Close.call(this, this.OpenDockedView.bind(this), 100);
};
SolarIntroView.prototype.OpenDockedView = function() {

	DockedView.Open();
};
SolarIntroView.prototype.OpenWordsView = function() {

	Game.Version = FREEBOOTER.VERSION.WORDS;
	VoyageView.SetInfoView(WordsInfoView);
	VoyageView.SetConsoleView(WordsConsoleView);
	VoyageView.Open();
	VoyageView.Update();
};
SolarIntroView.prototype.OpenPastGamesView = function() {

	this.InfoView.Disable();
	this.ConsoleView.Disable();
	PastGamesView.Open();
};
SolarIntroView.prototype.OpenSerialGamesView = function() {

	this.InfoView.Disable();
	this.ConsoleView.Disable();
	SerialGamesView.Open();
};
