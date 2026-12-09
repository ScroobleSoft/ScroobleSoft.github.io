
//--------------------------------------------------
//---------- SCHEDULE UTILITIES --------------------  ASSUMPTION: Random object exists
var ScheduleUtilities = function() {
};
ScheduleUtilities.prototype = {
	Set() {
	},
	SetDaily() {
		var ms;

		ms = Date.now();
		Random.SetSeed(ms);
	},
	SetDaysSeed(nDay, bDate) {
		var ms;

		ms = Date.now();
		Random.SetSeed(ms);
	},
	SetDay(bDate) {  //NOTE: 'Day' will often refer to game number
		var day, ms;

		day = this.GetCurrentDay(bDate);
		ms = MILLISECONDS * day;
		Random.SetSeed(ms);
	},
	GetCurrentDay(bDate) {  //b- base
		var bMs, ms;
		var dt, day;

		bMs = this.GetBaseMS(bDate);
		ms = Date.now();
		day = Math.floor((ms-bMs)/MILLISECONDS);

		return (day);
	},
	GetBaseMS(bDate) {  //b- base
		var dt, ms;

		dt = new Date(bDate);
		ms = Date.parse(dt);

		return (ms);
	},
	Reset() {

		Random.ResetSeeds();
	}
};

var ScheduleUtils = new ScheduleUtilities();
ScheduleUtils.Set();
