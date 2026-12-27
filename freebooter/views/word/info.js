
//---------------------------------------------------
//---------- SOLAR WORDS INFO VIEW ------------------
var SolarWordsInfoView = function() {
	var LetterImages, CellImage, SubCellImage, SelectionImage;
	var LedgerButton, VowelsButton, CornersButton, ShuffleButton, RakeButton;
	var SolutionImage, SolaronsImage, DigitsImage;
	var YellowCircleImage, RedCircleImage;
	var GameType, Format;
	var Cells, SelectedCell, SwitchingCell;  //TODO: top-left, to start with
	var FiveLetterWords, FiveDistribution, WordList;
	var Solution, Grid;
	var ShuffleJunctions, RowCells, ColCells;			//for SHUFFLE
	var JourneyColours;
	var State;
	var Errors;

	var lttr, wrd, cntxt;
};
SolarWordsInfoView.prototype = new GenieSubView();
SolarWordsInfoView.prototype.Set = function(cnvs, specs, mView) {
	GenieSubView.prototype.Set.call(this, cnvs, specs, mView);

	this.GameType = this.Specs.TYPE.LEDGER;
	this.Format = this.Specs.FORMAT.RANDOM;
	this.SerialNumber = 1;
	this.State = VIEW.WORDS.STATE.INTRO;
	this.SetData();
	this.SetGrid();
};
SolarWordsInfoView.prototype.ShowControls = function() {

	if (this.State==VIEW.WORDS.STATE.INTRO) {
		this.LedgerButton.Show();
		this.VowelsButton.Show();
		this.CornersButton.Show();
		this.ShuffleButton.Show();
	}
};
/*
SolarWordsInfoView.prototype.Open = function() {  //UNLOGGED
	GenieSubView.prototype.Open.call(this);

};
*/
SolarWordsInfoView.prototype.Update = function() {

	if (this.State==VIEW.WORDS.STATE.INTRO) {

		if (this.LedgerButton.CheckClicked()) {
			ButtonSound.Play();
			this.GameType = this.Specs.TYPE.LEDGER;
			setTimeout(this.StartNewGame.bind(this), 60);
		}
		if (this.VowelsButton.CheckClicked()) {
			ButtonSound.Play();
			this.GameType = this.Specs.TYPE.VOWELS;
			setTimeout(this.StartNewGame.bind(this), 60);
		}
		if (this.CornersButton.CheckClicked()) {
			ButtonSound.Play();
			this.GameType = this.Specs.TYPE.CORNERS;
			setTimeout(this.StartNewGame.bind(this), 60);
		}
		if (this.ShuffleButton.CheckClicked()) {
			ButtonSound.Play();
			this.GameType = this.Specs.TYPE.SHUFFLE;
			setTimeout(this.StartNewGame.bind(this), 60);
		}

		if (this.RakeButton.CheckClicked()) {
			ButtonSound.Play();
			this.GameType = this.Specs.TYPE.RAKE;
			setTimeout(this.StartNewGame.bind(this), 60);
		}
	} else
		this.UpdateJourney();
};
SolarWordsInfoView.prototype.Draw = function() {

	if (this.State==VIEW.WORDS.STATE.GAME) {
		this.DrawBackground();
		this.DisplayCells();
		this.DisplayJourney();
	}
};
SolarWordsInfoView.prototype.StartNewGame = function() {

	this.Controls.forEach(function(cntrl) {cntrl.Hide()});
	this.ResetData();
	this.SelectSolution();

	//Draw cells
	this.SelectedCell = this.Cells[0];
	this.State = VIEW.WORDS.STATE.GAME;
	this.ColourScape();
	this.Draw();

	this.ShowCluesAndDiamonds();
	this.MainView.ConsoleView.Draw();
};
SolarWordsInfoView.prototype.SelectSolution = function() {

	switch (this.Format) {
		case this.Specs.FORMAT.DAILY:
			this.SetDaily();
			break;
		case this.Specs.FORMAT.PAST:
			ScheduleUtils.SetDay(FREEBOOTER.DATE);
			break;
		case this.Specs.FORMAT.SERIAL:
			Random.SetSeed(SerialGamesView.SerialNumber);
			break;
	}

	switch (this.GameType) {
		case this.Specs.TYPE.LEDGER:
			this.SelectLedgerSolution();
			this.SetLedgerCellColours();
			break;
		case this.Specs.TYPE.VOWELS:
		case this.Specs.TYPE.CORNERS:
			this.SelectGridSolution();
			this.SetGridCellColours();
			break;
		case this.Specs.TYPE.RAKE:
			this.SelectRakeSolution();
			this.SetRakeCellColours();
			break;
		case this.Specs.TYPE.SHUFFLE:
			this.SelectGridSolution();
			this.SetShuffleLetters();
			break;
	}

	if (this.Format!=this.Specs.FORMAT.RANDOM)
		ScheduleUtils.Reset();
};
SolarWordsInfoView.prototype.SetDaily = function() {
	var seed;

	switch (this.GameType) {
		case this.Specs.TYPE.LEDGER:
			ScheduleUtils.SetDaily();
			break;
		case this.Specs.TYPE.VOWELS:
			seed = ScheduleUtils.GetSectionSeed(2);
			Random.SetSeed(seed);
			break;
		case this.Specs.TYPE.CORNERS:
			seed = ScheduleUtils.GetSectionSeed(3);
			Random.SetSeed(seed);
			break;
		case this.Specs.TYPE.SHUFFLE:
			seed = ScheduleUtils.GetSectionSeed(4);
			Random.SetSeed(seed);
			break;
	}
};
SolarWordsInfoView.prototype.ShowCluesAndDiamonds = function() {

	switch (this.GameType) {
		case this.Specs.TYPE.VOWELS:
			this.DisplayVowels();
			this.DisplayVowelDiamonds();
			break;
		case this.Specs.TYPE.CORNERS:
			this.DisplayCorners();
			this.DisplayCornerDiamonds();
			break;
		case this.Specs.TYPE.SHUFFLE:
			this.DisplayShuffleLetters();
			this.DisplayShuffleDiamonds();
			break;
		case this.Specs.TYPE.RAKE:
			this.DisplayRakeVowels();
			break;
	}
};
SolarWordsInfoView.prototype.Congratulate = function() {
	var slrns;

	this.State = VIEW.WORDS.STATE.SOLVED;
	if (this.GameType==this.Specs.TYPE.LEDGER)
		this.SolutionImage.Draw();
	this.SolaronsImage.Draw();
	slrns = this.GetSolarons();
	PlayerPilot.Solarons += slrns;
	this.MainView.ConsoleView.DisplaySolarons();
	this.DisplaySolarons(slrns);
/*
	this.TextWriter.SetContext(this.Context);
	if (slrns<10)
		this.TextWriter.Write(slrns, 96, 237, { COLOUR: "white" } );
	else
		this.TextWriter.Write(slrns, 86, 237, { COLOUR: "white" } );
	this.TextWriter.ResetContext();
*/
};
SolarWordsInfoView.prototype.GetSolarons = function() {

	switch (this.GameType) {
		case this.Specs.TYPE.LEDGER:
			return (14-this.Errors);				//NOTE: 14 rather than 15 since .Errors is not incremented the final time
		case this.Specs.TYPE.VOWELS:
			return (15-this.Errors);
		case this.Specs.TYPE.CORNERS:
			return (20-this.Errors);
		case this.Specs.TYPE.SHUFFLE:
			return (15-this.Errors);
			break;
		case this.Specs.TYPE.RAKE:
			return (10);								//TODO: TEMP - will change
	}
};
SolarWordsInfoView.prototype.DisplaySolarons = function(solarons) {

	if (solarons<10)
		this.DigitsImage.DrawPatchNumber(solarons, 97, 222);
	else {
		this.DigitsImage.DrawPatchNumber(Math.floor(solarons/10), 85, 222);
		this.DigitsImage.DrawPatchNumber(solarons % 10, 97, 222);
		if (solarons==1) {
			this.GraphicsTool.SetContext(this.Context);
			this.GraphicsTool.DrawRectangle(197, 219, 12, 20, this.Specs.COLOUR, 0);
			this.GraphicsTool.ResetContext();
		}
	}
};
