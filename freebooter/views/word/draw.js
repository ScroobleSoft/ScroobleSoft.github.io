
SolarWordsInfoView.prototype.DrawBackground = function() {
	var i;
	var t;

	switch (this.GameType) {
		case this.Specs.TYPE.LEDGER:
			for (i=0;i<5;++i) {
				this.Context.fillStyle = this.Specs.COLOURS[i];
				t = this.Specs.GRID.T + this.Specs.CELL.LW + ((this.Specs.CELL.H-this.Specs.CELL.LW)*i);
				this.Context.fillRect(this.Specs.GRID.L, t, this.Specs.GRID.W, this.Specs.GRID.CH);
			}
			break;
		case this.Specs.TYPE.VOWELS:
		case this.Specs.TYPE.CORNERS:
		case this.Specs.TYPE.SHUFFLE:

			//Colour all tiles
			this.Context.fillStyle = SOLArCOLOUR.COCKPIT.SKY;
			this.Context.fillRect(this.Specs.GRID.L, this.Specs.GRID.T, this.Specs.GRID.W, this.Specs.GRID.H);

			//Block bumper tiles
			this.Context.fillStyle = GREY.DARK;
			this.Context.fillRect( 49, 62,37,37);
			this.Context.fillRect(127, 62,37,37);
			this.Context.fillRect(127,140,37,37);
			this.Context.fillRect( 49,140,37,37);
			break;
		case this.Specs.TYPE.RAKE:
			this.Context.fillStyle = SOLArCOLOUR.COCKPIT.SEA;
			this.Context.fillRect(this.Specs.GRID.L+this.Specs.CELL.LW, this.Specs.GRID.T, this.Specs.GRID.CW, this.Specs.GRID.H);
			this.Context.fillStyle = SOLArCOLOUR.COCKPIT.SKY;
			this.Context.fillRect(this.Specs.GRID.L+this.Specs.CELL.W, this.Specs.GRID.T, this.Specs.GRID.W-this.Specs.CELL.W, this.Specs.GRID.H);
			break;
	}
};
SolarWordsInfoView.prototype.DisplayCells = function() {
	var i;

	for (i=0;i<this.Specs.GRID.CELLS;++i)
		this.CellImage.Draw(this.Cells[i].BoundingBox.L, this.Cells[i].BoundingBox.T);
	if (this.SelectedCell)
		this.SelectionImage.Draw(this.SelectedCell.BoundingBox.L+this.Specs.CELL.LW, this.SelectedCell.BoundingBox.T+this.Specs.CELL.LW);
};
SolarWordsInfoView.prototype.DisplayJourney = function() {

	//Station
	this.cntxt = StationImage.Context;
	StationImage.Context = this.Context;
	StationImage.Draw(211, 2);
	StationImage.Context = this.cntxt;

	//Ship
	this.cntxt = ShipImage.Context;
	ShipImage.Context = this.Context;
	ShipImage.Draw(211, 225);
	ShipImage.Context = this.cntxt;

	//Meter
	this.GraphicsTool.SetContext(this.Context);
	this.GraphicsTool.DrawRectangle(216, 32, 13, 188, "black", 0);
	this.GraphicsTool.DrawRectangle(216, 32, 13, 188, "white", 1);
	this.GraphicsTool.ResetContext();

	this.DrawSegmentOutlines();
};
SolarWordsInfoView.prototype.DrawSegmentOutlines = function() {
	var i;
	var x, y;

	//Draw frames
	this.GraphicsTool.SetContext(this.Context);
	for (i=0;i<8;++i) {
		x = 14 +  (48*(i % 4));
		y = 220 + (10*Math.floor(i/4));
		this.GraphicsTool.DrawRectangle(x, y, 40, 8, "white", 0);
	}
	this.GraphicsTool.ResetContext();

	//Fill-in a few
	for (i=0;i<Journey.Segment;++i)
		this.DrawSegment(i);
};
SolarWordsInfoView.prototype.DrawSegment = function(sgmnt) {
	var x, y;

	this.GraphicsTool.SetContext(this.Context);
	x = 14 +  (48*(sgmnt % 4));
	y = 220 + (10*Math.floor(sgmnt/4));
	this.GraphicsTool.DrawRectangle(x, y, 40, 8, this.JourneyColours[sgmnt], 0);
	this.GraphicsTool.ResetContext();
};
