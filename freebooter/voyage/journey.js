
//------------------------------------------
//--------- SOLAR JOURNEY ------------------
var SolarJourney = function() {
	var Departure, Destination;
	var Distance, Travelled, Segment;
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

		this.Travelled += 0.5 * (Starfield.Speed/2.0);
		if (this.Travelled>100) {
			++this.Segment;
			this.Travelled = 0;
		}
	},
	GetDistanceTravelled() {  //NOTE: returns percentage (as decimal)

		return (this.Travelled/this.Distance);
	},
	CheckOver() {  //UNLOGGED

		if (this.Segment<8)
			return (false);

		return (true);
	}
};
