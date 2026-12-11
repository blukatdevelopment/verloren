/*##############################################################################
# Scene: Start Menu
##############################################################################*/
SCENE.SCENES.Start = function(){
    let st = SCENE.SCENES.BaseScene();
    st.name = SCENES.startScreen;
    st.setup = false;
    st.versionLabel = UI.COMPONENTS.TextLabel.new(
       SHAPES.RECT.new(
            new Vector2(10,10),
            new Vector2(40,20)
       ),
       SETTINGS.versionLabel,
       null,
       null
    );
    st.title = UI.COMPONENTS.TextLabel.new(
       SHAPES.RECT.new(
            new Vector2(150,100),
            new Vector2(100,20)
       ),
       "Verloren",
       null,
       null
    );
    st.title.textSize = 30;
    st.playButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            new Vector2(180,180),
            new Vector2(40,20)
        ),
        "New Game",
        () => { SCENE.setActiveScene(SCENE.SCENES.NewGame()); }
    );
    st.editButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            new Vector2(180,200),
            new Vector2(40,20)
        ),
        "Edit",
        () => { SCENE.setActiveScene(SCENE.SCENES.LevelEditor()); }
    );
    st.update = function(){
        GRAPHICS.clearCanvas();
        st.versionLabel.update();
        st.title.update();
        st.playButton.update();
        st.editButton.update();
        st.versionLabel.draw();
        st.title.draw();
        st.playButton.draw();
        st.editButton.draw();
    };
    return st;
};