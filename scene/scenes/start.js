/*##############################################################################
# Scene: Start Menu
##############################################################################*/
SCENE.SCENES.Start = function(){
    let st = SCENE.SCENES.BaseScene();
    st.name = SCENES.startScreen;
    st.setup = false;
    st.versionLabel = UI.COMPONENTS.TextLabel.new(
       SHAPES.RECT.new(
            VECTOR2.new(10,10),
            VECTOR2.new(40,20)
       ),
       SETTINGS.versionLabel,
       null,
       null
    );
    st.title = UI.COMPONENTS.TextLabel.new(
       SHAPES.RECT.new(
            VECTOR2.new(150,100),
            VECTOR2.new(100,20)
       ),
       "Verloren",
       null,
       null
    );
    st.title.textSize = 30;
    st.playButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            VECTOR2.new(180,180),
            VECTOR2.new(40,20)
        ),
        "New Game",
        () => { SCENE.setActiveScene(SCENE.SCENES.NewGame()); }
    );
    st.editButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            VECTOR2.new(180,200),
            VECTOR2.new(40,20)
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