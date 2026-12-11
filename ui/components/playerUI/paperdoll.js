/*##############################################################################
# Displays the 9 inventory slots the player can choose from to use
##############################################################################*/
UI.COMPONENTS.PaperDoll = {};
UI.COMPONENTS.PaperDoll.new = function(manager){
    let rect = SHAPES.RECT.new(new Vector2(123, 246), new Vector2(89, 80));
    let sprite = SPRITES.static.paperdoll.paperdoll;
    let pd = UI.COMPONENTS.BaseComponent.new(rect, sprite);
    pd.name = "Paperdoll";
    pd.manager = manager;
    pd.linkedInv = null;
    pd.slotPositions = {};
    pd.slotPositions[GEAR.slots.head] = new Vector2(21,2);
    pd.slotPositions[GEAR.slots.hand] = new Vector2(2,21);
    pd.slotPositions[GEAR.slots.offHand] = new Vector2(40,21);
    pd.slotPositions[GEAR.slots.torso] = new Vector2(21,21);
    pd.slotPositions[GEAR.slots.legs] = new Vector2(21,40);
    pd.slotPositions[GEAR.slots.feet] = new Vector2(21,59);
    pd.slotPositions[GEAR.slots.special1] = new Vector2(67,13);
    pd.slotPositions[GEAR.slots.special2] = new Vector2(67,32);
    pd.slotPositions[GEAR.slots.special3] = new Vector2(67,51);
    pd.slotIndexToName = function(slotIndex){
        if(slotIndex < 0){
            return null;
        }
        let keys = Object.keys(pd.slotPositions);
        if(slotIndex >= keys.length){
            return null;
        }
        return keys[slotIndex];
    };
    pd.draw = function(){
        let pos = pd.rect.position;
        SPRITES.renderSprite(pos.x, pos.y, pd.sprite.index, pd.sprite.sheet, DISPLAY_MODES.static);
        for(let slot of Object.keys(pd.slotPositions)){
            let slotRect = pd.getSlotRect(slot);
            let item = pd.getItemBySlotName(slot);
            if(item != null){
                SPRITES.renderSprite(slotRect.position.x, slotRect.position.y, item.sprite.index, item.sprite.sheet, DISPLAY_MODES.static);
            }
        }
        let hoveredSlot = pd.getHoveredSlotName();
        if(hoveredSlot){
            let rect = pd.getSlotRect(hoveredSlot);
            GRAPHICS.drawBox(rect.position.x, rect.position.y, rect.size.x, rect.size.y);
            let hoveredItem = pd.getItemBySlotName(hoveredSlot);
            if(hoveredItem){
                GRAPHICS.drawTooltip(hoveredItem.name);
            }
        }
    };
    pd.getItemBySlotName = function(slot){
        if(pd.linkedInv == null){
            return null;
        }
        let slotIndex = GEAR.slotIndices[slot];
        return pd.linkedInv.getItem(slotIndex);
    };
    pd.getItem = function(slotIndex){
        if(pd.linkedInv == null){
            return null;
        }
        return pd.linkedInv.getItem(slotIndex);
    };
    pd.setItem = function(slotIndex, item){
        if(pd.linkedInv == null){
            return;
        }
        pd.linkedInv.setItem(slotIndex, item);
    };
    pd.canSetItem = function(slotIndex, item){
        if(item == null){
            // Can always clear slot
            return true;
        }
        let slotName = pd.slotIndexToName(slotIndex);
        if(slotName == null){
            return false;
        }
        if(item.type != ITEMS.Types.Gear){
            UTILITY.notification("Cannot equip that");
            return false;
        }
        if(item.slots && item.slots.includes(slotName)){
            return true;
        }
        UTILITY.notification("Cannot equip that there");
        return false;
    };
    pd.getHoveredSlot = function(){
        let mousePos = INPUT.getDownScaledMousePosition();
        for(let slot of Object.keys(pd.slotPositions)){
            let rect = pd.getSlotRect(slot);
            if(rect && rect.contains(mousePos)){
                return GEAR.slotIndices[slot];
            }
        }
        return null;
    };
    pd.getHoveredSlotName = function(){
        let mousePos = INPUT.getDownScaledMousePosition();
        for(let slot of Object.keys(pd.slotPositions)){
            let rect = pd.getSlotRect(slot);
            if(rect && rect.contains(mousePos)){
                return slot;
            }
        }
        return null;
    };
    pd.getSlotRect = function(slot){
        if(pd.slotPositions[slot] == null){
            return null;
        }
        let slotOffset = pd.slotPositions[slot];
        let pos = pd.rect.position.add(slotOffset);
        let size = new Vector2(16,16);
        return SHAPES.RECT.new(pos, size)
    };
    pd.getHoveredItem = function(){
        let slot = pd.getHoveredSlotName();
        if(slot == null){
            return null;
        }
        return pd.getItemBySlotName(slot);
    };
    return pd;
};