
//--------------------------------------------------
//---------- SCHEDULE UTILITIES --------------------  ASSUMPTION: Random object exists
var ScheduleUtilities = function() {
};
ScheduleUtilities.prototype = {
	Set() {
	},
	SetDaily() {
		var ms;

		ms = this.GetDaysSeed();
		Random.SetSeed(ms);
	},
	SetDaysSeed(nDay, bDate) {  //probably REDUNDANT
		var ms;

		ms = Date.now();
		Random.SetSeed(ms);
	},
	SetDay(nDay, bDate) {  //NOTE: nDay will often refer to game number, starting from 0
		var day, ms;

		day = this.GetCurrentDay(bDate);
		ms = day + nDay;
		ms += 100000 * ms;
		Random.SetSeed(ms);
	},
	GetSectionSeed(nSection) {
		var ms, dt;

		ms = this.GetDaysSeed();
		dt = new Date();
		ms += dt.getDate() * nSection;										//day of month
		ms += 100 * dt.getDay() * nSection;									//weekday (0-6)
		ms += 1000 * dt.getMonth() * nSection;

		return (ms);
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
	GetDaysSeed() {
		var ms;

		ms = Date.now();
		ms = Math.floor(ms/MILLISECONDS);
		ms += 100000 * ms;

		return (ms);
	},
	Reset() {

		Random.ResetSeeds();
	}
};

var ScheduleUtils = new ScheduleUtilities();
ScheduleUtils.Set();
