/*##############################################################################
# Shows buttons to navigate player menus.
##############################################################################*/
UI.COMPONENTS.MenuNavBar = {}; 
UI.COMPONENTS.MenuNavBar.new = function(manager){
    let mnb = {
        rect: SHAPES.RECT.new(new Vector2(278, 328), new Vector2(41, 72)),
        manager: manager
    };
    mnb.panel = UI.COMPONENTS.Panel.new(mnb.rect);
    mnb.inventoryButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            new Vector2(278,328),
            new Vector2(41,20)
        ),
        "Equip",
        () => { mnb.manager.setActiveMenu(MENUS.Equip); }
    );
    mnb.craftingButton = UI.COMPONENTS.TextButton.new(
        SHAPES.RECT.new(
            new Vector2(278, 348),
            new Vector2(41,20)
        ),
        "Craft",
        () => { mnb.manager.setActiveMenu(MENUS.Craft); }
    );
    
    mnb.update = function(){
        mnb.inventoryButton.update();
        mnb.craftingButton.update();
    };
    
    mnb.draw = function(){
        mnb.panel.draw();
        mnb.inventoryButton.draw();
        mnb.craftingButton.draw();

    };
    return mnb;
};