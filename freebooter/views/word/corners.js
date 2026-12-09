
SolarWordsInfoView.prototype.DisplayCorners = function() {
	var i;

	for (i=0;i<this.Specs.GRID.CELLS;++i)
		if ( i==0 || i==4 || i==12 || i==20 || i==24 ) {
			this.Cells[i].SetColour(this.Specs.LIGHT.GREEN);
			this.Cells[i].SetLetter(this.Cells[i].Solution);
			this.Cells[i].Draw();
		}
};
SolarWordsInfoView.prototype.DisplayCornerDiamonds = function() {
	var i;

	for (i=0;i<10;++i)
		this.SmallDiamondFrameImage.Draw(9+(20*i), 2);
};
SolarWordsInfoView.prototype.UpdateCornerErrors = function() {

	if (this.Errors<10)
		this.SmallDiamondImage.Draw(9+(20*this.Errors), 2);

	if (this.Errors<20)
		++this.Errors;
};
