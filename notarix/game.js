/*
		TODO: refer to https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement/setSelectionRange for text selection
*/
//------------------------------------------
//---------- NOTE TAKER --------------------
var NoteTaker = function () {
};
NoteTaker.prototype = new GenieGame();
NoteTaker.prototype.Set = function(intrfc, gTool, tWriter, rGenerator) {

	this.Interface = intrfc;
	this.Screen = this.Interface.PrimeScape.Context;
	this.GraphicsTool = gTool;
	this.TextWriter = tWriter;
	this.Randomizer = rGenerator;

   this.Components = new NoteComponents();
};
NoteTaker.prototype.SetComponents = function() {

   this.Components.Set(this.Interface, this.GraphicsTool, this.TextWriter, this.Randomizer);
};
NoteTaker.prototype.CheckImagesLoaded = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.CheckImagesLoaded.bind(this));

	if (ImageManager.AllLoaded) {
		cancelAnimationFrame(this.AnimationFrameHandle);
		this.SetComponents();
		this.Start();
	}
};
NoteTaker.prototype.Start = function() {

	this.Screen.fillStyle = GREY.LIGHT;
	this.Screen.fillRect(0, 0, SCREEN.WIDTH, SCREEN.HEIGHT);

	this.TextWriter.Write("Notarix", 5, 33, { FONT: "32px Arial", STYLE: FONT.STYLE.BOLD, COLOUR: "blue" } );

	ResetButton.Show();
	SaveButton.Show();
	ClearButton.Show();
	FlushButton.Show();

	this.UpdateButtons();
};
NoteTaker.prototype.UpdateButtons = function() {

	this.AnimationFrameHandle = requestAnimationFrame(this.UpdateButtons.bind(this));

	if (ResetButton.CheckClicked())
		this.ResetNotes();

	if (SaveButton.CheckClicked())
		this.SaveNotes();

	if (ClearButton.CheckClicked())
		this.ClearNotes();

	if (FlushButton.CheckClicked())
		this.FlushStorage();
};
NoteTaker.prototype.ResetNotes = function() {
	var notes;

	notes = localStorage.getItem("Notes");
	NotesTextArea.Write(notes);
};
NoteTaker.prototype.SaveNotes = function() {
	var notes;

	NotesTextArea.Read();
	notes = NotesTextArea.Contents;
	localStorage.setItem("Notes", notes);
};
NoteTaker.prototype.ClearNotes = function() {

	NotesTextArea.ClearContent();
};
NoteTaker.prototype.FlushStorage = function() {

	localStorage.clear();
};
