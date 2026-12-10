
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

	ClickSound.Play();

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

	if (this.JourneySegment==8)
		return;

	this.GraphicsTool.SetContext(this.Context);
	if (Journey.GetDistanceTravelled()<187)		//TODO: with journey complete, this method should not be called
		this.GraphicsTool.DrawRectangle(217, 219, 11, -186*Journey.GetDistanceTravelled(), this.JourneyColours[this.JourneySegment], 0);
	else {
		Journey.Travelled = 0;
		++this.JourneySegment;
	}
	this.GraphicsTool.ResetContext();
};
