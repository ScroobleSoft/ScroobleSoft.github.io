
SolarWordsInfoView.prototype.UpdateClick = function() {
	var cell;

	if (this.State==VIEW.WORDS.STATE.INTRO)
		return;

	cell = this.GetCellClicked();
	if (!cell)
		return;

	//Check if 'bumpers' were clicked
	if ( this.GameType==this.Specs.TYPE.VOWELS || this.GameType==this.Specs.TYPE.CORNERS || this.GameType==this.Specs.TYPE.SHUFFLE )
		if ( cell.Index==6 || cell.Index==8 || cell.Index==16 || cell.Index==18 )
			return;

	BeepSound.Play();

	if (this.GameType==this.Specs.TYPE.SHUFFLE)
		this.UpdateShuffleClick(cell);
	else {
		this.ClearSelection(this.SelectedCell);
		this.SelectCell(cell);
	}
};
SolarWordsInfoView.prototype.UpdateKeyClick = function(key) {

	switch (this.GameType) {
		case this.Specs.TYPE.LEDGER:
			this.UpdateLedgerKeyClick(key);
			break;
		case this.Specs.TYPE.VOWELS:
		case this.Specs.TYPE.CORNERS:
			this.UpdateGridKeyClick(key);
			break;
		case this.Specs.TYPE.RAKE:
			this.UpdateRakeKeyClick(key);
			break;
	}
};
SolarWordsInfoView.prototype.UpdateJourney = function() {  //implementation maybe TEMP (travel distance calculation method could change)

	if (Journey.Segment==8)
		return;

	this.GraphicsTool.SetContext(this.Context);
	this.GraphicsTool.DrawRectangle(217, 219, 11, -187, "black", 0);
	this.GraphicsTool.DrawRectangle(217, 219, 11, -Journey.Travelled, this.JourneyColours[Journey.Segment], 0);
	this.GraphicsTool.ResetContext();
};
