
//---------------------------------------------------
//----------- COLOUR UTILITIES ----------------------
var ColourUtilities = function() {
	var DangerGreen, DangerYellow, DangerRed;
};
ColourUtilities.prototype = {
	Set() {
		this.SetData();
	},
	SetData() {

		this.DangerGreen = "RGB(000,223,000)";			//NOTE: 255 G is too bright
		this.DangerYellow = "RGB(255,223,000)";		//NOTE: amber looks better than pale yellow
		this.DangerRed = "RGB(223,000,000)";			//NOTE: 255 R is too bright
	},
	GetRGBFormatted(r, g, b) {

		return ("rgb(" + r + ", " + g + ", " + b + ")");
	},
	GetDangerColour(prcntg) {

		switch (true) {
			case (prcntg==50):
				return (this.DangerYellow);
			case (prcntg<50):
				return (this.GetRGBFormatted(Math.round(255*(prcntg/50), 223, 0)));
			case (prcntg>50):
				return (this.GetRGBFormatted(Math.round(255-(32*((prcntg-50)/50))), Math.round(223*((100-prcntg)/50), 0)));
		}
	}
};

ColourUtils = new ColourUtilities();
ColourUtils.Set();
