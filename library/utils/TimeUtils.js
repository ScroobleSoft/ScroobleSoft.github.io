
//-------------------------------------------------
//----------- TIME UTILITIES ----------------------
var TimeUtilities = function() {

	var num, info;
};
TimeUtilities.prototype = {
	Set() {
	},
	GetMilliseconds(dt) {
	},
	GetDaysElapsed(dt) {
	},
	GetMinSecFormat(secs) {  //NOTE: not applicable if secs is 3600 or higher

		//Seconds
		this.num = secs % 60;
		this.info = this.num;
		if (this.num<10)
			this.info = "0" + this.num;
		this.info = ":" + this.info;

		//Minutes
		this.num = Math.floor(secs/60) % 60;
		this.info = this.num + this.info;

		return (this.info);
	},
	GetHourMinSecFormat(secs) {

	},
	GetHourMinFormat(min) {

	}
};

TimeUtils = new TimeUtilities();
TimeUtils.Set();
