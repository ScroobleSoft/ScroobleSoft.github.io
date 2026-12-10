
//--------------------------------------
//---------- OBJECTS -------------------

var MobileScape, MobileGraphics, MobileText, MobileRandomizer, Controller;			//library

//------------------------------------
//---------- TOOLS -------------------

//---------------------------------------
//---------- CONTROLS -------------------

var RaisedCornerImages;
var ResetButton, SaveButton, ClearButton, FlushButton;
var NotesTextArea;

//-------------------------------------
//---------- IMAGES -------------------


//---------------------------------
//---------- FX -------------------

//-------------------------------------
//---------- SOUNDS -------------------

//------------------------------------
//---------- VIEWS -------------------

//----------------------------------------------
//---------- NOTE COMPONENTS -------------------
var NoteComponents = function() {
	var Interface;
	var Screen;
	var GraphicsTool, TextWriter, Randomizer;
	var Controller;
};
NoteComponents.prototype = {
	Set(intrfc, gTool, tWriter, rGenerator, sRect, cntrllr) {
		this.Interface = intrfc;
		this.Screen = this.Interface.PrimeScape.Context;
		this.GraphicsTool = gTool;
		this.TextWriter = tWriter;
		this.Randomizer = rGenerator;

		this.SetData();

		this.CreateControls();
		this.CreateImages();
		this.CreateSounds();

		this.SetControls();
		this.SetImages();
		this.SetSounds();
	},
	SetData() {
	},
	CreateControls() {

		RaisedCornerImages = new GenieImage();

		ResetButton = new TextButton();
		SaveButton = new TextButton();
		ClearButton = new TextButton();
		FlushButton = new TextButton();

		NotesTextArea = new GenieTextArea();
	},
	SetControls() {

		RaisedCornerImages.Set(this.Screen, ImageManager.Pics[IMAGeINDEX.GENIeCONTROLS], RAISEdBUTTOnCORNErIMAGEs);

		ResetButton.Set(this.Interface.PrimeScape, RESEtBUTTON, this.TextWriter);
		ResetButton.SetCornersPic(RaisedCornerImages);
		SaveButton.Set(this.Interface.PrimeScape, SAVeBUTTON, this.TextWriter);
		SaveButton.SetCornersPic(RaisedCornerImages);
		ClearButton.Set(this.Interface.PrimeScape, CLEArBUTTON, this.TextWriter);
		ClearButton.SetCornersPic(RaisedCornerImages);
		FlushButton.Set(this.Interface.PrimeScape, FLUShBUTTON, this.TextWriter);
		FlushButton.SetCornersPic(RaisedCornerImages);

		NotesTextArea.Set("NotesTextArea");
	},
	CreateImages() {

		//UNLOGGED

	},
	SetImages() {

		//UNLOGGED

	},
	CreateSounds() {
	},
	SetSounds() {
	}
};
