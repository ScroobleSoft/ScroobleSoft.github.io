
SolarWordsInfoView.prototype.SetShuffleLetters = function() {  //Shuffle tiles
	var i;
	var aLttrs, nLttrs;

	aLttrs = new Array();
	for (i=0;i<this.Specs.GRID.CELLS;++i)
		if (this.Cells[i].Solution)
			aLttrs.push(this.Cells[i].Solution);

	this.Randomizer.Shuffle(aLttrs);

	nLttrs = 0;
	for (i=0;i<this.Specs.GRID.CELLS;++i)
		if (this.Cells[i].Solution) {
			this.Cells[i].Letter = aLttrs[nLttrs];
			++nLttrs;
		}
};
SolarWordsInfoView.prototype.GetShuffleColour = function(cell) {
	var c, r;

	c = cell.Index % this.Specs.GRID.C;
	r = Math.floor(cell.Index/this.Specs.GRID.C);

	if (!cell.Letter)																//bumpers
		return (GREY.DARK);
	else if (cell.Letter==cell.Solution)									//total match
		return (this.Specs.LIGHT.GREEN);
	else if (this.ShuffleJunctions.includes(cell.Index)) {			//col and row match
		if (this.CheckInColAndRow(cell.Letter, c, r))
			return (this.Specs.LIGHT.CYAN);
		else if (this.CheckInCol(cell.Letter, c))
			return (this.Specs.LIGHT.AMBER);
		else if (this.CheckInRow(cell.Letter, r))
			return (this.Specs.LIGHT.AMBER);
		else
			return (this.Specs.LIGHT.RED);
	} else if (this.ColCells.includes(cell.Index)) {					//col match
		if (this.CheckInCol(cell.Letter, c))
			return (this.Specs.LIGHT.AMBER);
		else
			return (this.Specs.LIGHT.RED);
	} else if (this.RowCells.includes(cell.Index)) {					//row match
		if (this.CheckInRow(cell.Letter, r))
			return (this.Specs.LIGHT.AMBER);
		else
			return (this.Specs.LIGHT.RED);
	} else																			//no match
		return (this.Specs.LIGHT.RED);
};
SolarWordsInfoView.prototype.DisplayShuffleLetters = function() {
	var i;

	for (i=0;i<this.Specs.GRID.CELLS;++i) {
		this.Cells[i].SetColour(this.GetShuffleColour(this.Cells[i]));
		this.Cells[i].Draw();
	}
};
SolarWordsInfoView.prototype.DisplayShuffleDiamonds = function() {  //UNLOGGED since currently identical to ::DisplayVowelDiamonds
	var i;

	for (i=0;i<5;++i)
		this.SmallDiamondFrameImage.Draw(20+(39*i), 2);
};
SolarWordsInfoView.prototype.CheckInColAndRow = function(lttr, col, row) {
	var i;
	var bRow;

	//First check in row
	for (i=(this.Specs.GRID.C*row);i<(this.Specs.GRID.C*(row+1));++i)
		if (this.Cells[i].Solution==lttr)
			bRow = true;

	//Check cols
	if (bRow)
		for (i=col;i<(this.Specs.GRID.CELLS+col);i+=this.Specs.GRID.C)
			if (this.Cells[i].Solution==lttr)
				return (true);
};
SolarWordsInfoView.prototype.CheckInCol = function(lttr, col) {
	var i;

	for (i=col;i<this.Specs.GRID.CELLS;i+=this.Specs.GRID.C)
		if (this.Cells[i].Solution==lttr)
			return (true);
};
SolarWordsInfoView.prototype.CheckInRow = function(lttr, row) {
	var i;

	for (i=(this.Specs.GRID.C*row);i<(this.Specs.GRID.C*(row+1));++i)
		if (this.Cells[i].Solution==lttr)
			return (true);
};
SolarWordsInfoView.prototype.UpdateShuffleClick = function(cell) {
	var cell;
	var lttr;

	if (this.State==VIEW.WORDS.STATE.GAME) {
		this.SelectCell(cell);
		this.GraphicsTool.SetContext(this.Context);
		this.GraphicsTool.DrawRectangle(this.SelectedCell.BoundingBox.L, this.SelectedCell.BoundingBox.T, this.Specs.CELL.W, this.Specs.CELL.H, "black",
																																																	0, 0.5);
		this.GraphicsTool.ResetContext();
		this.State = VIEW.WORDS.STATE.TAPPED;
	} else if (this.State==VIEW.WORDS.STATE.TAPPED) {

		//.check if selected cell is clicked on
		cell = this.GetCellClicked();
		if (this.SelectedCell==cell) {		//de-select cell
			this.SelectedCell.SetColour(this.GetShuffleColour(this.SelectedCell));
			this.SelectedCell.Draw();
			this.State = VIEW.WORDS.STATE.GAME;
			return;
		}

		//.switch cells
		this.ClearSelection(this.SelectedCell);
		this.SwitchingCell = this.SelectedCell;
		lttr = cell.Letter;
		cell.Letter = this.SwitchingCell.Letter;
		this.SelectCell(cell);
		if (this.SelectedCell.Letter!=this.SelectedCell.Solution)
			this.UpdateShuffleErrors();
		this.SelectedCell.SetColour(this.GetShuffleColour(this.SelectedCell));
		this.SelectedCell.Draw();
		this.SwitchingCell.Letter = lttr;
		this.SwitchingCell.SetColour(this.GetShuffleColour(this.SwitchingCell));
		this.SwitchingCell.Draw();
		if (this.CheckGridSolved())
			this.Congratulate();
		else
			this.State = VIEW.WORDS.STATE.GAME;
	}
};
SolarWordsInfoView.prototype.UpdateShuffleErrors = function() {  //UNLOGGED since currently identical to ::UpdateVowelErrors

	if (this.Errors<5)
		this.SmallDiamondImage.Draw(20+(39*this.Errors), 2);

	if (this.Errors<15)
		++this.Errors;
};
