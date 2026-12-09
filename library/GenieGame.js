
//------------------------------------------
//---------- GENIE GAME --------------------
var GenieGame = function () {
	var Interface;
	var Screen, InfoBox, ControlPanel, Ticker, Tabloid;
	var GraphicsTool, TextWriter, Randomizer;
	var View;
	var Components;
	var Settings, Level, Type;			//NOTE: .Type is mostly for random/scheduled etc.
	var Tap;
	var AnimationFrameHandle;
};
GenieGame.prototype = {
	Set(intrfc, gTool, tWriter, rGenerator) {
		this.Interface = intrfc;
		this.Screen = this.Interface.PrimeScape.Context;
		this.InfoBox = this.Interface.ZoomScape.Context;
		this.ControlPanel = this.Interface.Console.Context;
		if ( (Game.Settings & GAME.PLATFORM.TABLET) || (Game.Settings & GAME.PLATFORM.PC) ) {	//TODO: DUBIOUS!! (where are .Settings being set?)
			this.Ticker = this.Interface.Dashboard.Context;
			this.Tabloid = this.Interface.HelpDeck.Context;
		}

		this.GraphicsTool = gTool;
		this.TextWriter = tWriter;
		this.Randomizer = rGenerator;

		this.SetData();
		this.Tap = new Coordinate2D();
	},
	SetData() {

		this.Settings = 0;
		this.Level = 0;
	},
	CheckImagesLoaded() {

		this.AnimationFrameHandle = requestAnimationFrame(this.CheckImagesLoaded.bind(this));

		if (ImageManager.AllLoaded) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.SetComponents();
			this.Start();
		}
	},
	Start() {

		Intro.Start();
	},
	SetView(view) {

		this.View = view;
	},
	SetDaily(date) {
		var dt;

		dt = new Date();
		this.Randomizer.SetDailySeed(dt);
		Calendar.SetBaseDate(date);
	},
	ShowButtons() {  //REDUNDANT

		this.InfoBox.fillStyle = "rgb(47,159,255)";
		this.InfoBox.fillRect(0, 0, INFoBOX.WIDTH, INFoBOX.HEIGHT);

		NewGameButton.Show();
		TutorialButton.Show();
		DemoButton.Show();
		MiniGamesButton.Show();
	},
	PollButtons() {  //REDUNDANT

		this.AnimationFrameHandle = requestAnimationFrame(this.PollButtons.bind(this));

		if (NewGameButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.HideButtons();
			this.Start();
		}

		if (TutorialButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.HideButtons();
			Tutorial.Start();
		}

		if (DemoButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.HideButtons();
			Demo.Start();
		}

		if (MiniGamesButton.CheckClicked()) {
			cancelAnimationFrame(this.AnimationFrameHandle);
			this.HideButtons();
			MiniGames.Start();
		}
	},
	HideButtons() {  //REDUNDANT

		NewGameButton.Hide();
		TutorialButton.Hide();
		DemoButton.Hide();
		MiniGamesButton.Hide();
	},
	Pause() {

		this.Settings += GAME.STATE.PAUSED;
	},
	Resume() {

		this.Settings -= GAME.STATE.PAUSED;
	},
	CheckPaused() {

		return (this.Settings & GAME.STATE.PAUSED);
	},
	CheckExpanded() {

		return (this.Settings & GAME.SCREEN.EXPANDED);
	},
	CheckFullScreen() {

		return (this.Settings & GAME.SCREEN.FULL);
	},
	CheckTouchScreen() {

		return (this.Settings & GAME.CONTROLLER.TOUCHSCREEN);
	},
	CheckTrackPad() {

		return (this.Settings & GAME.CONTROLLER.TRACKPAD);
	},
	SwitchFogOfWarOn() {

		this.Settings += GAME.FOgOfWAR;
	},
	SwitchFogOfWarOff() {

		this.Settings -= GAME.FOgOfWAR;
	},
	CheckFogOfWar() {

		return (this.Settings & GAME.FOgOfWAR);
	},
	SetTiled() {

		this.Settings += GAME.TILED;
	},
	CheckTiled() {

		return (this.Settings & GAME.TILED);
	},
	SetPhone() {

		this.Settings = GAME.PLATFORM.PHONE;

		SCREEN.WIDTH = SCREEN.PHONE.W;
		SCREEN.HEIGHT = SCREEN.PHONE.H;
		INFoBOX.WIDTH = INFoBOX.PHONE.W;
		INFoBOX.HEIGHT = INFoBOX.PHONE.H;
		CONTROlPANEL.WIDTH = CONTROlPANEL.PHONE.W;
		CONTROlPANEL.HEIGHT = CONTROlPANEL.PHONE.H;
	},
	SetMobile() {
		var cnvs;

		this.Settings = GAME.PLATFORM.PHONE;

		SCREEN.WIDTH = SCREEN.MOBILE.W;
		SCREEN.HEIGHT = SCREEN.MOBILE.H;
		cnvs = typeof INFoBOX;
		if (cnvs!="undefined") {
			INFoBOX.WIDTH = INFoBOX.MOBILE.W;
			INFoBOX.HEIGHT = INFoBOX.MOBILE.H;
		}
		cnvs = typeof CONTROlPANEL;
		if (cnvs!="undefined") {
			CONTROlPANEL.WIDTH = CONTROlPANEL.MOBILE.W;
			CONTROlPANEL.HEIGHT = CONTROlPANEL.MOBILE.H;
		}
	},
	CheckMobile() {

		return (this.Settings & GAME.PLATFORM.PHONE);
	},
	CheckPhone() {

		return (this.Settings & GAME.PLATFORM.PHONE);
	},
	CheckTablet() {

		return (this.Settings & GAME.PLATFORM.TABLET);
	},
	CheckPC() {

		return (!this.CheckMobile());
	},
	CheckDesktop() {  //UNLOGGED - desktop only, not tablet

		//-
	},
	CheckTap(iCnvs) {

		if (Mouse.CheckDowned(iCnvs)) {
			this.Tap.Set(TouchScreen.X, TouchScreen.Y);
			return (true);
		}

		if (TouchScreen.CheckTouched(iCnvs)) {
			this.Tap.Set(Mouse.Click.X, Mouse.Click.Y);
			return (true);
		}
	}
};
