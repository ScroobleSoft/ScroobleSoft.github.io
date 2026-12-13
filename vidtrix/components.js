
//--------------------------------------
//---------- OBJECTS -------------------

var MobileScape, MobileGraphics, MobileText, MobileRandomizer, Controller;			//library

//------------------------------------
//---------- TOOLS -------------------

//---------------------------------------
//---------- CONTROLS -------------------

var RaisedCornerImages;
var PlayButton, PauseButton, StopButton;
var VidPlayerControl;

//-------------------------------------
//---------- IMAGES -------------------


//---------------------------------
//---------- FX -------------------

//-------------------------------------
//---------- SOUNDS -------------------

//------------------------------------
//---------- VIEWS -------------------
var ControlsView;

//---------------------------------------------
//---------- VID COMPONENTS -------------------		//TODO: derive from GenieComponents
var VidComponents = function() {
	var Interface;
	var Screen;
	var GraphicsTool, TextWriter, Randomizer;
	var Controller;
};
VidComponents.prototype = {
	Set(intrfc, gTool, tWriter, rGenerator, sRect, cntrllr) {  //TODO: call base class's ::Set
		this.Interface = intrfc;
		this.Screen = this.Interface.PrimeScape.Context;
		this.GraphicsTool = gTool;
		this.TextWriter = tWriter;
		this.Randomizer = rGenerator;

		this.SetData();

		this.CreateControls();
		this.CreateImages();
		this.CreateSounds();
		this.CreateViews();

		this.SetControls();
		this.SetImages();
		this.SetSounds();
		this.SetViews();
	},
	SetData() {
	},
	CreateControls() {

		RaisedCornerImages = new GenieImage();
		VidPlayerControl = document.getElementById("VidPlayer");
	},
	SetControls() {

		RaisedCornerImages.Set(this.Screen, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RAISEdBUTTOnCORNErIMAGEs);
	},
	CreateImages() {  //UNLOGGED
	},
	SetImages() {  //UNLOGGED

	},
	CreateSounds() {
	},
	SetSounds() {
	},
	CreateViews() {

		ControlsView = new VidControlsView();
	},
	SetViews() {

		ControlsView.Set(this.Interface.PrimeScape, PLAYER, VidPlayerControl);
	}
};
