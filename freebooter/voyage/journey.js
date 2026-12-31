
//------------------------------------------
//--------- SOLAR JOURNEY ------------------
var SolarJourney = function() {
	var Departure, Destination;
	var Distance, Travelled, Segment;
	var SegmentCompletedFlag;
};
SolarJourney.prototype = {
	Set() {
		this.SetData();
	},
	SetData() {

		this.Travelled = 0;
		this.Segment = 0;
	},
	SetLocations(dprtr, dstntn) {  //maybe REDUNDANT

		this.Departure = dprtr;
		this.Destination = dstntn;
		this.Distance = (50/1.5) * SpaceUtils.GetDistance(this.Departure.Location, this.Destination.Location);
	},
	Update() {

		this.Travelled += (1.0/60) * (Starfield.Speed/2.0);		//NOTE: 3 minutes per segment at normal speed (180 frames)
		if (this.Travelled>186) {
			++this.Segment;
			this.Travelled = 0;
			this.SegmentCompletedFlag = true;
		}
	},
	GetDistanceTravelled() {  //NOTE: returns percentage (as decimal) . . . currently REDUNDANT

		return (this.Travelled/this.Distance);
	},
	CheckSegmentCompleted() {

		if (this.SegmentCompletedFlag) {
			this.SegmentCompletedFlag = false;
			return (true);
		}
	},
	CheckOver() {  //UNLOGGED

		if (this.Segment<8)
			return (false);

		return (true);
	}
};
