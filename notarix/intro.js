
//---------------------------------------------
//---------- SKELETON INTRO -------------------
var SkeletonIntro = function() {
   var Screen, InfoBox, ControlPanel;
   var GraphicsTool, TextWriter;
   var Randomizer;
   var ScreenRect;
   var AnimationFrameHandle;
   var State;
};
SkeletonIntro.prototype = {
   Set(cntxt, iBox, cPanel, gTool, tWriter, rGenerator, sRect) {
      this.Screen = cntxt;
      this.InfoBox = iBox;
      this.ControlPanel = cPanel;
      this.GraphicsTool = gTool;
      this.TextWriter = tWriter;
      this.Randomizer = rGenerator;
      this.ScreenRect = sRect;
      this.State = 0;

   },
   Start() {

      this.ShowButtons();
      this.PollButtons();
   },
   ShowButtons() {

      this.InfoBox.fillStyle = "rgb(47,159,255)";
      this.InfoBox.fillRect(0, 0, INFoBOX.WIDTH, INFoBOX.HEIGHT);

      NewGameButton.Show();
      TutorialButton.Show();
      DemoButton.Show();
      MiniGamesButton.Show();
   },
   PollButtons() {

      this.AnimationFrameHandle = requestAnimationFrame(this.PollButtons.bind(this));

      if (NewGameButton.CheckClicked()) {
	 cancelAnimationFrame(this.AnimationFrameHandle);
	 this.HideButtons();
	 this.Start();
      }

      if (TutorialButton.CheckClicked()) {
	 cancelAnimationFrame(this.AnimationFrameHandle);
	 this.HideButtons();
	 Tutorial.Start();
      }

      if (DemoButton.CheckClicked()) {
	 cancelAnimationFrame(this.AnimationFrameHandle);
	 this.HideButtons();
	 Demo.Start();
      }

      if (MiniGamesButton.CheckClicked()) {
	 cancelAnimationFrame(this.AnimationFrameHandle);
	 this.HideButtons();
	 MiniGames.Start();
      }
   },
   HideButtons() {

      NewGameButton.Hide();
      TutorialButton.Hide();
      DemoButton.Hide();
      MiniGamesButton.Hide();
   }
};
