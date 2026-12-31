
//-------------------------------------------------
//---------- SOLAR VOYAGE VIEW --------------------
var SolarVoyageView = function() {
	var DestinationPlanet;
	var Speed, State;
	var SoundPolarity;

	var i;
};
SolarVoyageView.prototype = new GenieView();
SolarVoyageView.prototype.Set = function(cnvs, specs) {
	GenieView.prototype.Set.call(this, cnvs, specs);

	this.Speed = VOYAGE.SPEED.STOPPED;
	this.State = this.Specs.STATE.LAUNCHING;
};
SolarVoyageView.prototype.SetDestination = function(dstntn) {  //UNLOGGED

	this.DestinationPlanet = dstntn;
	//-set console with distance calculated
};
SolarVoyageView.prototype.Open = function() {
	GenieView.prototype.Open.call(this);

	Starfield.Generate();
	Starfield.SetSpeed(0.01);
	if (Game.Version==FREEBOOTER.VERSION.ORIGINAL) {
		EngineSound.SetVolume(0.05);
		EngineSound.PlayOnRepeat(30);
	} else
		Journey.Distance = 1.0;
};
SolarVoyageView.prototype.Update = function() {  //UNLOGGED

	this.AnimationFrameHandle = requestAnimationFrame(this.Update.bind(this));

	if (Game.Version==FREEBOOTER.VERSION.ORIGINAL)
		EngineSound.Update();

	if (this.State==this.Specs.STATE.LAUNCHING) {
		Starfield.Accelerate(0.01);
		if (Starfield.Speed>=2.0)
			this.State = this.Specs.STATE.TRAVELLING;
		else if (Math.ceil(Starfield.Speed/0.25)!=this.InfoView.SpeedStep) {
			this.InfoView.SpeedStep = Math.ceil(Starfield.Speed/0.25);
			if (this.InfoView.Specs==VIEW.COCKPIT.INFO)
				this.InfoView.DisplaySpeed();
		}
	}
	if (Journey.CheckOver()) {
		//TODO: switch to docking sequence after informing player that have reached destination
	} else {
		Journey.Update();
		if (Journey.CheckSegmentCompleted())  //TODO: this only apply to Words Info View, so have to check if it is active
			this.InfoView.DrawSegment(Journey.Segment-1);
	}
	Starfield.Draw();
	Cockpit.Draw();
	Starfield.Update();
//	if (this.State==this.Specs.STATE.TRAVELLING) {
		this.InfoView.Update();
		this.ConsoleView.Update();
//	}

	if (Mouse.CheckLeftClicked(CANVAS.PRIME)) {
	} else if (Mouse.CheckLeftClicked(CANVAS.ZOOM))
		this.InfoView.UpdateClick();
	else if (Mouse.CheckLeftClicked(CANVAS.CONSOLE))
		this.ConsoleView.UpdateClick();
//	else
//		Mouse.ClearAll();
};
SolarVoyageView.prototype.LaunchWordGames = function() {

	this.InfoView.Close();
	this.ConsoleView.Close();
	this.InfoView = WordsInfoView;
	this.ConsoleView = WordsConsoleView;
	this.InfoView.Open();
	this.ConsoleView.Open();
};
SolarVoyageView.prototype.CloseWordGames = function() {

	//This block may be TEMP (UNLOGGED)
	if (Game.Version==FREEBOOTER.VERSION.WORDS) {
		this.Close(this.OpenWordsView.bind(this), 100);
		return;
	}

	this.Canvas.SuspendInput();
	this.InfoView.State = VIEW.WORDS.STATE.INTRO;
	this.InfoView.Close();
	this.ConsoleView.Close();
	this.InfoView = CockpitInfoView;
	this.ConsoleView = CockpitConsoleView;
	this.InfoView.Open();
	this.ConsoleView.Open();
	Mouse.ClearAll();
	this.Canvas.ResumeInput();
};
SolarVoyageView.prototype.OpenWordsView = function() {  //maybe TEMP - UNLOGGED

	IntroView.Open();
	IntroView.Update();
};
