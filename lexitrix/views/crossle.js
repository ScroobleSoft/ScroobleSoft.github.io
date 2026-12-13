
//----------------------------------------------------
//----------- LEXI CROSSLE VIEW ----------------------
var LexiCrossleView = function() {
	var Board;
	var Keyboard;
	var Selector;
	var DailyDate, GameType, Difficulty;

	var IntroImage;
	var Keys, Letters, Timer, Frames;
	var BorderIconImage, BorderIcon, VowelsIconImage, VowelsIcon, VowelPushButtons;  //.BorderIcon unused and currently REDUNDANT
	var InstructionsButton, SolveButton, RestartButton, QuitButton;
	var MineButton, GenerateButton;
	var FPS;
	var FirstOpenFlag, VowelsFlag, BorderFlag;
	var VowelsMap;
	var DeveloperFlag;

	var i;
};
LexiCrossleView.prototype = new GenieView();
LexiCrossleView.prototype.Set = function(cnvs, specs, gTool, tWriter, rGenerator) {

	this.SetLinks(gTool, tWriter, rGenerator);

	GenieView.prototype.Set.call(this, cnvs, specs);

	this.Keys = 0;
	this.Letters = 0;
	this.Timer = 0;
	this.Frames = 60;
	this.FirstOpenFlag = true;
	this.DeveloperFlag = false;
};
LexiCrossleView.prototype.SetData = function() {

	this.VowelsMap = [ 10,2,8,7,6 ];
};
LexiCrossleView.prototype.SetComponents = function() {

	this.Selector = new CrossleWordsSelector();
	this.Selector.Set(this.Randomizer);
	this.Board = new CrossleBoard();
	this.Board.Set(this.Specs.BOARD, this.Context, this.GraphicsTool, this);
	this.Keyboard = new CrossleKeyboard();
	this.Keyboard.Set(this.Specs.KEYBOARD, this.Context, this.Specs.COLOUR, this.Board, this);
	this.DailyDate = new Date();
};
LexiCrossleView.prototype.SetImages = function() {

	this.IntroImage = new GenieImage();
	this.IntroImage.Set(this.Context, ImageManager.Pics[IMAGeINDEX.IMAGES], this.Specs.IMAGE.INTRO);
};
LexiCrossleView.prototype.SetControls = function() {

	this.SetButtons();
	this.SetIcons();
	this.SetPushButtons();

	if (this.DeveloperFlag) {
		this.GenerateButton = new TextButton();
		this.GenerateButton.Set(this.Canvas, { L: 5, T: 475, W: 40, H: 25, LABEL: "Gen" }, this.TextWriter);
		this.Controls.push(this.GenerateButton);

		this.MineButton = new TextButton();
		this.MineButton.Set(this.Canvas, { L: 315, T: 475, W: 40, H: 25, LABEL: "Mine" }, this.TextWriter);
		this.Controls.push(this.MineButton);
	}
};
LexiCrossleView.prototype.SetButtons = function() {

	this.InstructionsButton = new TextButton();
	this.InstructionsButton.Set(this.Canvas, this.Specs.BUTTON.INSTRUCTIONS, this.TextWriter);
	this.InstructionsButton.SetCornersPic(RoundedCornerImages);
	this.Controls.push(this.InstructionsButton);
	this.SolveButton = new TextButton();
	this.SolveButton.Set(this.Canvas, this.Specs.BUTTON.SOLVE, this.TextWriter);
	this.SolveButton.SetCornersPic(RoundedCornerImages);
	this.Controls.push(this.SolveButton);
	this.RestartButton = new TextButton();
	this.RestartButton.Set(this.Canvas, this.Specs.BUTTON.RESTART, this.TextWriter);
	this.RestartButton.SetCornersPic(RoundedCornerImages);
	this.Controls.push(this.RestartButton);
	this.QuitButton = new TextButton();
	this.QuitButton.Set(this.Canvas, this.Specs.BUTTON.QUIT, this.TextWriter);
	this.QuitButton.SetCornersPic(RoundedCornerImages);
	this.Controls.push(this.QuitButton);
};
LexiCrossleView.prototype.SetIcons = function() {

	this.VowelsIconImage = new GenieImage();
	this.VowelsIconImage.Set(this.Context, ImageManager.Pics[IMAGeINDEX.CONTROLS], this.Specs.ICON.VOWELS.IMAGE);
	this.VowelsIcon = new GenieIcon();
	this.VowelsIcon.Set(this.Canvas, this.Specs.ICON.VOWELS, this.VowelsIconImage);
	this.VowelsIcon.SetCornersPic(IconCornerImages);
	this.Controls.push(this.VowelsIcon);
/* NOTE: disabled for now, can be included in the future
	this.BorderIconImage = new GenieImage();
	this.BorderIconImage.Set(this.Context, ImageManager.Pics[IMAGeINDEX.CONTROLS], this.Specs.ICON.BORDER.IMAGE);
	this.BorderIcon = new GenieIcon();
	this.BorderIcon.Set(this.Canvas, this.Specs.ICON.BORDER, this.BorderIconImage);
	this.BorderIcon.SetCornersPic(IconCornerImages);
	this.Controls.push(this.BorderIcon);
*/
};
LexiCrossleView.prototype.SetPushButtons = function() {
	var i;
	var x, y, l, t, w;
	var specs, iSpecs, ptch;
	var img;

	this.VowelPushButtons = new Array(this.Specs.ROUNdPUShBUTTON.VOWELS.COUNT);
	for (i=0;i<this.Specs.ROUNdPUShBUTTON.VOWELS.COUNT;++i) {

		this.VowelPushButtons[i] = new GenieRoundPushButton();

		//.button specs
		x = this.Specs.ROUNdPUShBUTTON.VOWELS.L + (i*(this.Specs.ROUNdPUShBUTTON.VOWELS.W+this.Specs.ROUNdPUShBUTTON.VOWELS.O));
		y = this.Specs.ROUNdPUShBUTTON.VOWELS.T;
		specs = { L: x, T: y, W: this.Specs.ROUNdPUShBUTTON.VOWELS.W, H: this.Specs.ROUNdPUShBUTTON.VOWELS.H, R: this.Specs.ROUNdPUShBUTTON.VOWELS.R };
		specs.BACKGROUND = this.Specs.ROUNdPUShBUTTON.VOWELS.BACKGROUND;
		specs.SINGLE = this.Specs.ROUNdPUShBUTTON.VOWELS.SINGLE;

		//.button image specs
		l = this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.L + (2*i*(this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.PATCH.W+this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.O));
		t = this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.T;
		w = (2*this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.W) + this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.O;
		ptch = { W: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.PATCH.W, H: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.PATCH.H };
		iSpecs = { L: l, T: t, W: w, H: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.H, PATCH: ptch,
					  O: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.O, C: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.C, R: this.Specs.ROUNdPUShBUTTON.VOWELS.IMAGE.R };
		img = new GenieImage();
		img.Set(this.Context, ImageManager.Pics[IMAGeINDEX.CONTROLS], iSpecs);

		this.VowelPushButtons[i].Set(this.Canvas, specs, img);
		this.Controls.push(this.VowelPushButtons[i]);
	}
};
LexiCrossleView.prototype.SetDaily = function() {
//	var ms;

	this.GameType = this.Specs.TYPE.DAILY;
	this.Selector.SolutionIndex = ScheduleUtils.GetCurrentDay(LEXI.DATE);
/*
	ms = this.DailyDate.getTime();
	this.Selector.SolutionIndex = Math.floor((ms-this.Specs.MILLISECONDS)/(24*60*60*1000)) % Solutions.length;
*/
};
LexiCrossleView.prototype.SetNumber = function(num) {

	this.GameType = this.Specs.TYPE.NUMBERED;
	this.Selector.SolutionIndex = num;
};
LexiCrossleView.prototype.SetSymmetrical = function() {

	this.GameType = this.Specs.TYPE.SYMMETRICAL;
	this.Selector.SolutionIndex = this.Randomizer.GetIndex(Solutions.length);
};
LexiCrossleView.prototype.SetAsymmetric = function() {

	this.GameType = this.Specs.TYPE.ASYMMETRIC;
};
LexiCrossleView.prototype.SetDifficulty = function(lvl) {

	this.Difficulty = lvl;
};
LexiCrossleView.prototype.CalibrateFrameRate = function() {  //UNLOGGED - may never be used

	if (this.Canvas.FPS>90)
		this.FPS = this.Canvas.FPS
	else
		this.FPS = 60;
};
LexiCrossleView.prototype.Open = function() {
	GenieView.prototype.Open.call(this);

	if (this.FirstOpenFlag) {
		this.DeActivateControls();
		this.QuitButton.DeActivate();
		this.IntroImage.Draw();
		this.FirstOpenFlag = false;
		this.PollClick();
	} else
		this.Update();
};
LexiCrossleView.prototype.PollClick = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.PollClick.bind(this));

	if (Mouse.CheckLeftClicked(CANVAS.PRIME)) {
		cancelAnimationFrame(this.AnimationFrameHandle);
		Mouse.ClearAll();
		this.Board.DrawGrid();
		this.ActivateControls();
		this.Update();
	}
};
LexiCrossleView.prototype.Draw = function() {

	this.Board.DrawGrid();
	this.Board.DrawLetters();
	this.Keyboard.Draw();
	this.TextWriter.Write(this.DailyDate.toDateString(), 20, 390, { FONT: "18px Arial" } );
	if (this.GameType!=this.Specs.TYPE.ASYMMETRIC)
		this.TextWriter.Write(this.Selector.SolutionIndex+1, 325-(Math.floor(Math.log10(this.Selector.SolutionIndex+1))*10), 390, { FONT: "18px Arial" } );

	if (this.DeveloperFlag)
		this.TextWriter.Write("FPS: "+Math.round(this.Canvas.FPS), 200, 390);

	//Display scorecard
	this.GraphicsTool.DrawRectangle(20, 10, 90, 30, "black", 1);
	this.TextWriter.Write("Keys: "+this.Keys, 25, 30);
	this.GraphicsTool.DrawRectangle(120, 10, 90, 30, "black", 1);
	this.TextWriter.Write("Letters: "+this.Letters, 125, 30);
	this.GraphicsTool.DrawRectangle(220, 10, 120, 30, "black", 1);
	this.TextWriter.Write("Seconds: ", 225, 30);
	this.DrawSeconds();

	this.TextWriter.Write("Show:", 160, 537);
};
LexiCrossleView.prototype.SelectWords = function() {

	switch (this.GameType) {
		case this.Specs.TYPE.DAILY:
		case this.Specs.TYPE.NUMBERED:
			this.Selector.Select();
			break;
		case this.Specs.TYPE.SYMMETRICAL:
			this.Selector.SolutionIndex = this.Randomizer.GetIndex(Solutions.length);
			this.Selector.Select();
			break;
		case this.Specs.TYPE.ASYMMETRIC:
			this.Selector.Generate(8-this.Difficulty);
			break;
	}
	this.Board.SetSolution(this.Selector);
};
LexiCrossleView.prototype.IncrementKeyCount = function() {

	++this.Keys;
	this.GraphicsTool.DrawRectangle(60, 12, 30, 20, this.Specs.COLOUR, 0);
	this.TextWriter.Write(this.Keys, 65, 30);
};
LexiCrossleView.prototype.IncrementLetterCount = function() {

	++this.Letters;
	this.GraphicsTool.DrawRectangle(170, 12, 30, 20, this.Specs.COLOUR, 0);
	this.TextWriter.Write(this.Letters, 175, 30);
};
LexiCrossleView.prototype.DrawSeconds = function() {

	this.GraphicsTool.DrawRectangle(300, 12, 35, 20, this.Specs.COLOUR, 0);
	if (!this.Timer)
		this.TextWriter.Write("0", 325, 30);
	else {
		if (this.Timer==300)
			this.TextWriter.Write(this.Timer, 325-(Math.floor(Math.log10(this.Timer))*8), 30, { COLOUR: "red" } );
		else
			this.TextWriter.Write(this.Timer, 325-(Math.floor(Math.log10(this.Timer))*8), 30);
	}
};
LexiCrossleView.prototype.Update = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.Update.bind(this));

	try {
		this.UpdateClick();
		this.UpdateButtons();
		this.UpdateIcons();
		this.Board.Update();
		this.Keyboard.UpdateKeys();
		--this.Frames;
		if (!this.Frames)
			if (this.Timer<1000) {					//TODO: have to replace this w/ 5*this.FPS
				++this.Timer;
				this.Frames = 60;						//TODO: needs amending, too
				if (!this.Board.SolvedFlag)
					this.DrawSeconds();
			}
	} catch {
		cancelAnimationFrame(this.AnimationFrameHandle);
		alert("Crossle has crashed - sorry!");
	}
};
LexiCrossleView.prototype.UpdateClick = function() {

	if (Mouse.CheckClicked(CANVAS.PRIME)) {
		if (!this.Board.UpdateClick())
			this.Keyboard.UpdateClick();
	}
};
LexiCrossleView.prototype.UpdateButtons = function() {

	//Instructions
	if (this.InstructionsButton.CheckClicked())
		CrossleInstructionsView.Open();

	//Solve
	if (this.SolveButton.CheckClicked()) {
		this.SolveButton.Disable();
		this.Board.Solve();
	}

	//Restart
	if (this.RestartButton.CheckClicked())
		this.Close(this.OpenOptionsView.bind(this), 100);

	//Quit
	if (this.QuitButton.CheckClicked())
		this.Close(this.OpenMainView.bind(this), 100);

	if (this.DeveloperFlag) {

		//.generate
		if (this.GenerateButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.Selector.Generate(3);
			this.Board.SetSolution(this.Selector);
			this.Board.Solve();
		}

		//.mine
		if (this.MineButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.Selector.Mine();
			this.Board.SetSolution(this.Selector);
			this.Board.Solve();
		}
	}
};
LexiCrossleView.prototype.UpdateIcons = function() {

	//Vowel icon
	if (!this.VowelsFlag)
		if (this.VowelsIcon.CheckPressed()) {
			this.VowelsIcon.DeActivate();
			this.Board.FillVowels();
			this.Keyboard.PressVowelKeys();
			this.Keys += 5;
			this.GraphicsTool.DrawRectangle(60, 12, 30, 20, this.Specs.COLOUR, 0);
			this.TextWriter.Write(this.Keys, 65, 30);
			this.VowelsFlag = true;
		}

	for (this.i=0;this.i<this.VowelPushButtons.length;++this.i)
		if (this.VowelPushButtons[this.i].CheckPressed()) {
			this.Board.FillLetter(Vowels[this.i]);
			this.Keyboard.Keys[this.VowelsMap[this.i]].Press();
		}
/* NOTE: disabled for now, can be included in the future
	//Border icon
	if (!this.BorderFlag)
		if (this.BorderIcon.CheckPressed()) {
			this.BorderIcon.DeActivate();
			this.Board.FillBorder();
			this.Letters += 36;
			this.GraphicsTool.DrawRectangle(170, 12, 30, 20, this.Specs.COLOUR, 0);
			this.TextWriter.Write(this.Letters, 175, 30);
			this.BorderFlag = true;
		}
*/
};
LexiCrossleView.prototype.OpenMainView = function() {

	MainView.Open();
	MainView.Update();
};
LexiCrossleView.prototype.Reset = function() {

//	this.BorderIcon.Reset();
	this.VowelsIcon.Reset();
	this.VowelsFlag = false;
	this.BorderFlag = false;
	this.Keys = 0;
	this.Letters = 0;
	this.Timer = 0;
	this.Frames = 60;
	this.Board.Reset();
	this.Keyboard.Reset();
};
LexiCrossleView.prototype.OpenOptionsView = function() {

	this.Reset();
	CrossleOptionsView.Open();
	CrossleOptionsView.Update();
};
