
//-----------------------------------------------------
//---------- SOLAR PAST GAMES VIEW --------------------
var SolarPastGamesView = function() {
	var SelectionImage, DeselectionImage;
	var OkButton, CancelButton;
	var Page, Box;
};
SolarPastGamesView.prototype = new GenieView();
SolarPastGamesView.prototype.Set = function(cnvs, specs) {
	GenieView.prototype.Set.call(this, cnvs, specs);

	this.Page = 0;
	this.Box = 0;
};
SolarPastGamesView.prototype.SetImages = function() {  //UNLOGGED

//	this.SelectionImage = 
//	this.DeselectionImage = 
};
SolarPastGamesView.prototype.SetControls = function() {  //UNLOGGED

//	this.OkButton =
//	this.CancelButton = ;
};
SolarPastGamesView.prototype.Draw = function() {  //UNLOGGED

	Text.Write("Same as Crossal.", 20, 40);
};
SolarPastGamesView.prototype.OpenIntroView = function() {  //NOTE: clicking Cancel brings here

	IntroView.Open();
	IntroView.Update();
};
SolarPastGamesView.prototype.OpenWordsView = function() {  //NOTE: clicking Ok brings here

	VoyageView.SetInfoView(WordsInfoView);
	VoyageView.SetConsoleView(WordsConsoleView);
	VoyageView.Open();
};
