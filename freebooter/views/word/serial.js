
//-------------------------------------------------------
//---------- SOLAR SERIAL GAMES VIEW --------------------
var SolarSerialGamesView = function() {
	var SelectionImage, DeselectionImage;
	var UpButton, DownButton;
	var OkButton, CancelButton;
	var SerialNumber;
	var SelectedDigit;
};
SolarSerialGamesView.prototype = new GenieView();
SolarSerialGamesView.prototype.Set = function(cnvs, specs) {
	GenieView.prototype.Set.call(this, cnvs, specs);

	this.SelectedDigit = 0;
};
SolarSerialGamesView.prototype.SetImages = function() {  //UNLOGGED

//	this.SelectionImage = 
//	this.DeselectionImage = 
};
SolarSerialGamesView.prototype.SetControls = function() {  //UNLOGGED

//	this.UpButton = 
//	this.DownButton = ;
//	this.OkButton =
//	this.CancelButton = ;
};
SolarSerialGamesView.prototype.Open = function() {  //UNLOGGED

	this.SetNumber();
};
SolarSerialGamesView.prototype.Draw = function() {  //UNLOGGED

	Text.Write("A 10 digit counter.", 20, 40);
	//-also spin controls
};
SolarSerialGamesView.prototype.OpenIntroView = function() {  //NOTE: clicking Cancel brings here

	IntroView.Open();
	IntroView.Update();
};
SolarSerialGamesView.prototype.OpenWordsView = function() {  //NOTE: clicking Ok brings here

	VoyageView.SetInfoView(WordsInfoView);
	VoyageView.SetConsoleView(WordsConsoleView);
	VoyageView.Open();
};
SolarSerialGamesView.prototype.SetNumber = function() {  //UNLOGGED

	this.SerialNumber = Random.GetIndex(10000000000);
};
