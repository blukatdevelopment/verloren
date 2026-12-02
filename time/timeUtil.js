TIME.MillisPerMinute = 700;
TIME.MinutesInHour = 60;
TIME.HoursInDay = 24;
TIME.second = 1000;
TIME.minute = 60000;
TIME.dawnHour = 6;

TIME.getController = function(){
	if(SESSION.INSTANCE && SESSION.INSTANCE.time){
		return SESSION.INSTANCE.time;
	}
	return null;
};

TIME.now = function(){
	let controller = TIME.getController();
	if(controller){
		return controller.getCurrentTime();
	}
	return null;
};

TIME.advanceToDawn = function(){
	let controller = TIME.getController();
	if(controller == null){
		return;
	}
	controller.time.addDays(1);
	controller.time.setHours(TIME.dawnHour);
};