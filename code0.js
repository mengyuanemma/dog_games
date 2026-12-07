gdjs.BeginingCode = {};
gdjs.BeginingCode.localVariables = [];
gdjs.BeginingCode.idToCallbackMap = new Map();
gdjs.BeginingCode.GDSmall_9595DogObjects1= [];
gdjs.BeginingCode.GDSmall_9595DogObjects2= [];
gdjs.BeginingCode.GDSmall_9595DogObjects3= [];
gdjs.BeginingCode.GDPlatformObjects1= [];
gdjs.BeginingCode.GDPlatformObjects2= [];
gdjs.BeginingCode.GDPlatformObjects3= [];
gdjs.BeginingCode.GDfoodObjects1= [];
gdjs.BeginingCode.GDfoodObjects2= [];
gdjs.BeginingCode.GDfoodObjects3= [];
gdjs.BeginingCode.GDBig_9595DogObjects1= [];
gdjs.BeginingCode.GDBig_9595DogObjects2= [];
gdjs.BeginingCode.GDBig_9595DogObjects3= [];
gdjs.BeginingCode.GDLeftObjects1= [];
gdjs.BeginingCode.GDLeftObjects2= [];
gdjs.BeginingCode.GDLeftObjects3= [];
gdjs.BeginingCode.GDRightObjects1= [];
gdjs.BeginingCode.GDRightObjects2= [];
gdjs.BeginingCode.GDRightObjects3= [];
gdjs.BeginingCode.GDHungryObjects1= [];
gdjs.BeginingCode.GDHungryObjects2= [];
gdjs.BeginingCode.GDHungryObjects3= [];
gdjs.BeginingCode.GDShitObjects1= [];
gdjs.BeginingCode.GDShitObjects2= [];
gdjs.BeginingCode.GDShitObjects3= [];
gdjs.BeginingCode.GDConfettiObjects1= [];
gdjs.BeginingCode.GDConfettiObjects2= [];
gdjs.BeginingCode.GDConfettiObjects3= [];
gdjs.BeginingCode.GDDustPuffObjects1= [];
gdjs.BeginingCode.GDDustPuffObjects2= [];
gdjs.BeginingCode.GDDustPuffObjects3= [];
gdjs.BeginingCode.GDNewSpriteObjects1= [];
gdjs.BeginingCode.GDNewSpriteObjects2= [];
gdjs.BeginingCode.GDNewSpriteObjects3= [];
gdjs.BeginingCode.GDbeeObjects1= [];
gdjs.BeginingCode.GDbeeObjects2= [];
gdjs.BeginingCode.GDbeeObjects3= [];
gdjs.BeginingCode.GDbee_9595RightObjects1= [];
gdjs.BeginingCode.GDbee_9595RightObjects2= [];
gdjs.BeginingCode.GDbee_9595RightObjects3= [];
gdjs.BeginingCode.GDbee_9595LeftObjects1= [];
gdjs.BeginingCode.GDbee_9595LeftObjects2= [];
gdjs.BeginingCode.GDbee_9595LeftObjects3= [];
gdjs.BeginingCode.GDdoorObjects1= [];
gdjs.BeginingCode.GDdoorObjects2= [];
gdjs.BeginingCode.GDdoorObjects3= [];
gdjs.BeginingCode.GDNewSprite2Objects1= [];
gdjs.BeginingCode.GDNewSprite2Objects2= [];
gdjs.BeginingCode.GDNewSprite2Objects3= [];


gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDShitObjects1Objects = Hashtable.newFrom({"Shit": gdjs.BeginingCode.GDShitObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDDustPuffObjects1Objects = Hashtable.newFrom({"DustPuff": gdjs.BeginingCode.GDDustPuffObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects2Objects = Hashtable.newFrom({"Big_Dog": gdjs.BeginingCode.GDBig_9595DogObjects2});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDLeftObjects2Objects = Hashtable.newFrom({"Left": gdjs.BeginingCode.GDLeftObjects2});
gdjs.BeginingCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Left"), gdjs.BeginingCode.GDLeftObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects2Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDLeftObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects2 */
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects2[i].returnVariable(gdjs.BeginingCode.GDBig_9595DogObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects = Hashtable.newFrom({"Big_Dog": gdjs.BeginingCode.GDBig_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDRightObjects1Objects = Hashtable.newFrom({"Right": gdjs.BeginingCode.GDRightObjects1});
gdjs.BeginingCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Right"), gdjs.BeginingCode.GDRightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDRightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects1 */
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects1[i].returnVariable(gdjs.BeginingCode.GDBig_9595DogObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.BeginingCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Big_Dog"), gdjs.BeginingCode.GDBig_9595DogObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDBig_9595DogObjects2.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDBig_9595DogObjects2[i].getVariableString(gdjs.BeginingCode.GDBig_9595DogObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDBig_9595DogObjects2[k] = gdjs.BeginingCode.GDBig_9595DogObjects2[i];
        ++k;
    }
}
gdjs.BeginingCode.GDBig_9595DogObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects2 */
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects2[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.BeginingCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Big_Dog"), gdjs.BeginingCode.GDBig_9595DogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDBig_9595DogObjects1.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDBig_9595DogObjects1[i].getVariableString(gdjs.BeginingCode.GDBig_9595DogObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDBig_9595DogObjects1[k] = gdjs.BeginingCode.GDBig_9595DogObjects1[i];
        ++k;
    }
}
gdjs.BeginingCode.GDBig_9595DogObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects1 */
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.BeginingCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects = Hashtable.newFrom({"Big_Dog": gdjs.BeginingCode.GDBig_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.BeginingCode.GDConfettiObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects2Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects2});
gdjs.BeginingCode.asyncCallback10769396 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.BeginingCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects2Objects, 300, 0, "");
}
{for(var i = 0, len = gdjs.BeginingCode.GDSmall_9595DogObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDSmall_9595DogObjects2[i].getBehavior("Resizable").setSize(259, 241);
}
}
gdjs.BeginingCode.localVariables.length = 0;
}
gdjs.BeginingCode.idToCallbackMap.set(10769396, gdjs.BeginingCode.asyncCallback10769396);
gdjs.BeginingCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.BeginingCode.localVariables);
for (const obj of gdjs.BeginingCode.GDSmall_9595DogObjects1) asyncObjectsList.addObject("Small_Dog", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.BeginingCode.asyncCallback10769396(runtimeScene, asyncObjectsList)), 10769396, asyncObjectsList);
}
}

}


};gdjs.BeginingCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Big_Dog"), gdjs.BeginingCode.GDBig_9595DogObjects1);
gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDSmall_9595DogObjects1.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDSmall_9595DogObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDSmall_9595DogObjects1[k] = gdjs.BeginingCode.GDSmall_9595DogObjects1[i];
        ++k;
    }
}
gdjs.BeginingCode.GDSmall_9595DogObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDSmall_9595DogObjects1 */
gdjs.BeginingCode.GDConfettiObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDConfettiObjects1Objects, (( gdjs.BeginingCode.GDSmall_9595DogObjects1.length === 0 ) ? 0 :gdjs.BeginingCode.GDSmall_9595DogObjects1[0].getCenterXInScene()), (( gdjs.BeginingCode.GDSmall_9595DogObjects1.length === 0 ) ? 0 :gdjs.BeginingCode.GDSmall_9595DogObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.BeginingCode.GDSmall_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDSmall_9595DogObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.BeginingCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects = Hashtable.newFrom({"Big_Dog": gdjs.BeginingCode.GDBig_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects2Objects = Hashtable.newFrom({"bee": gdjs.BeginingCode.GDbeeObjects2});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects2Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects2});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects2Objects = Hashtable.newFrom({"bee": gdjs.BeginingCode.GDbeeObjects2});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbee_95959595LeftObjects2Objects = Hashtable.newFrom({"bee_Left": gdjs.BeginingCode.GDbee_9595LeftObjects2});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects1Objects = Hashtable.newFrom({"bee": gdjs.BeginingCode.GDbeeObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbee_95959595RightObjects1Objects = Hashtable.newFrom({"bee_Right": gdjs.BeginingCode.GDbee_9595RightObjects1});
gdjs.BeginingCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects2);
gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects2Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects2Objects, 250, false);
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDbeeObjects2.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDbeeObjects2[i].getVariableString(gdjs.BeginingCode.GDbeeObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDbeeObjects2[k] = gdjs.BeginingCode.GDbeeObjects2[i];
        ++k;
    }
}
gdjs.BeginingCode.GDbeeObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDbeeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("bee_Left"), gdjs.BeginingCode.GDbee_9595LeftObjects2);
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects2[i].addForceTowardObject((gdjs.BeginingCode.GDbee_9595LeftObjects2.length !== 0 ? gdjs.BeginingCode.GDbee_9595LeftObjects2[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDbeeObjects2.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDbeeObjects2[i].getVariableString(gdjs.BeginingCode.GDbeeObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDbeeObjects2[k] = gdjs.BeginingCode.GDbeeObjects2[i];
        ++k;
    }
}
gdjs.BeginingCode.GDbeeObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDbeeObjects2 */
gdjs.copyArray(runtimeScene.getObjects("bee_Right"), gdjs.BeginingCode.GDbee_9595RightObjects2);
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects2[i].addForceTowardObject((gdjs.BeginingCode.GDbee_9595RightObjects2.length !== 0 ? gdjs.BeginingCode.GDbee_9595RightObjects2[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects2);
gdjs.copyArray(runtimeScene.getObjects("bee_Left"), gdjs.BeginingCode.GDbee_9595LeftObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects2Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbee_95959595LeftObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDbeeObjects2 */
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects2[i].returnVariable(gdjs.BeginingCode.GDbeeObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects2.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects2[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects1);
gdjs.copyArray(runtimeScene.getObjects("bee_Right"), gdjs.BeginingCode.GDbee_9595RightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbee_95959595RightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDbeeObjects1 */
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects1[i].returnVariable(gdjs.BeginingCode.GDbeeObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects1Objects = Hashtable.newFrom({"bee": gdjs.BeginingCode.GDbeeObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects = Hashtable.newFrom({"Small_Dog": gdjs.BeginingCode.GDSmall_9595DogObjects1});
gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDdoorObjects1Objects = Hashtable.newFrom({"door": gdjs.BeginingCode.GDdoorObjects1});
gdjs.BeginingCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Left"), gdjs.BeginingCode.GDLeftObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right"), gdjs.BeginingCode.GDRightObjects1);
gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);
gdjs.copyArray(runtimeScene.getObjects("bee_Left"), gdjs.BeginingCode.GDbee_9595LeftObjects1);
gdjs.copyArray(runtimeScene.getObjects("bee_Right"), gdjs.BeginingCode.GDbee_9595RightObjects1);
{for(var i = 0, len = gdjs.BeginingCode.GDLeftObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDLeftObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDRightObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDRightObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDbee_9595LeftObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDbee_9595LeftObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDbee_9595RightObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDbee_9595RightObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.BeginingCode.GDSmall_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDSmall_9595DogObjects1[i].setPosition(300,0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Shit"), gdjs.BeginingCode.GDShitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDShitObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Hungry"), gdjs.BeginingCode.GDHungryObjects1);
/* Reuse gdjs.BeginingCode.GDShitObjects1 */
/* Reuse gdjs.BeginingCode.GDSmall_9595DogObjects1 */
gdjs.BeginingCode.GDDustPuffObjects1.length = 0;

{for(var i = 0, len = gdjs.BeginingCode.GDShitObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDShitObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "crunchybite.ogg", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.BeginingCode.GDHungryObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDHungryObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() + " shits.");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDDustPuffObjects1Objects, (( gdjs.BeginingCode.GDSmall_9595DogObjects1.length === 0 ) ? 0 :gdjs.BeginingCode.GDSmall_9595DogObjects1[0].getCenterXInScene()), (( gdjs.BeginingCode.GDSmall_9595DogObjects1.length === 0 ) ? 0 :gdjs.BeginingCode.GDSmall_9595DogObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.BeginingCode.eventsList2(runtimeScene);
}


{


gdjs.BeginingCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Big_Dog"), gdjs.BeginingCode.GDBig_9595DogObjects1);
gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDBig_95959595DogObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDSmall_9595DogObjects1.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDSmall_9595DogObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDSmall_9595DogObjects1[k] = gdjs.BeginingCode.GDSmall_9595DogObjects1[i];
        ++k;
    }
}
gdjs.BeginingCode.GDSmall_9595DogObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDBig_9595DogObjects1 */
{for(var i = 0, len = gdjs.BeginingCode.GDBig_9595DogObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDBig_9595DogObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


gdjs.BeginingCode.eventsList5(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);
gdjs.copyArray(runtimeScene.getObjects("bee"), gdjs.BeginingCode.GDbeeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDbeeObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.BeginingCode.GDSmall_9595DogObjects1 */
/* Reuse gdjs.BeginingCode.GDbeeObjects1 */
{for(var i = 0, len = gdjs.BeginingCode.GDbeeObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDbeeObjects1[i].addForceTowardObject((gdjs.BeginingCode.GDSmall_9595DogObjects1.length !== 0 ? gdjs.BeginingCode.GDSmall_9595DogObjects1[0] : null), 200, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("door"), gdjs.BeginingCode.GDdoorObjects1);
{for(var i = 0, len = gdjs.BeginingCode.GDdoorObjects1.length ;i < len;++i) {
    gdjs.BeginingCode.GDdoorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Small_Dog"), gdjs.BeginingCode.GDSmall_9595DogObjects1);
gdjs.copyArray(runtimeScene.getObjects("door"), gdjs.BeginingCode.GDdoorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDSmall_95959595DogObjects1Objects, gdjs.BeginingCode.mapOfGDgdjs_9546BeginingCode_9546GDdoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.BeginingCode.GDdoorObjects1.length;i<l;++i) {
    if ( gdjs.BeginingCode.GDdoorObjects1[i].getBehavior("Animation").getAnimationName() == "Open" ) {
        isConditionTrue_0 = true;
        gdjs.BeginingCode.GDdoorObjects1[k] = gdjs.BeginingCode.GDdoorObjects1[i];
        ++k;
    }
}
gdjs.BeginingCode.GDdoorObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "End", false);
}
}

}


};

gdjs.BeginingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.BeginingCode.GDSmall_9595DogObjects1.length = 0;
gdjs.BeginingCode.GDSmall_9595DogObjects2.length = 0;
gdjs.BeginingCode.GDSmall_9595DogObjects3.length = 0;
gdjs.BeginingCode.GDPlatformObjects1.length = 0;
gdjs.BeginingCode.GDPlatformObjects2.length = 0;
gdjs.BeginingCode.GDPlatformObjects3.length = 0;
gdjs.BeginingCode.GDfoodObjects1.length = 0;
gdjs.BeginingCode.GDfoodObjects2.length = 0;
gdjs.BeginingCode.GDfoodObjects3.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects1.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects2.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects3.length = 0;
gdjs.BeginingCode.GDLeftObjects1.length = 0;
gdjs.BeginingCode.GDLeftObjects2.length = 0;
gdjs.BeginingCode.GDLeftObjects3.length = 0;
gdjs.BeginingCode.GDRightObjects1.length = 0;
gdjs.BeginingCode.GDRightObjects2.length = 0;
gdjs.BeginingCode.GDRightObjects3.length = 0;
gdjs.BeginingCode.GDHungryObjects1.length = 0;
gdjs.BeginingCode.GDHungryObjects2.length = 0;
gdjs.BeginingCode.GDHungryObjects3.length = 0;
gdjs.BeginingCode.GDShitObjects1.length = 0;
gdjs.BeginingCode.GDShitObjects2.length = 0;
gdjs.BeginingCode.GDShitObjects3.length = 0;
gdjs.BeginingCode.GDConfettiObjects1.length = 0;
gdjs.BeginingCode.GDConfettiObjects2.length = 0;
gdjs.BeginingCode.GDConfettiObjects3.length = 0;
gdjs.BeginingCode.GDDustPuffObjects1.length = 0;
gdjs.BeginingCode.GDDustPuffObjects2.length = 0;
gdjs.BeginingCode.GDDustPuffObjects3.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects1.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects2.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects3.length = 0;
gdjs.BeginingCode.GDbeeObjects1.length = 0;
gdjs.BeginingCode.GDbeeObjects2.length = 0;
gdjs.BeginingCode.GDbeeObjects3.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects1.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects2.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects3.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects1.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects2.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects3.length = 0;
gdjs.BeginingCode.GDdoorObjects1.length = 0;
gdjs.BeginingCode.GDdoorObjects2.length = 0;
gdjs.BeginingCode.GDdoorObjects3.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects1.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects2.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects3.length = 0;

gdjs.BeginingCode.eventsList6(runtimeScene);
gdjs.BeginingCode.GDSmall_9595DogObjects1.length = 0;
gdjs.BeginingCode.GDSmall_9595DogObjects2.length = 0;
gdjs.BeginingCode.GDSmall_9595DogObjects3.length = 0;
gdjs.BeginingCode.GDPlatformObjects1.length = 0;
gdjs.BeginingCode.GDPlatformObjects2.length = 0;
gdjs.BeginingCode.GDPlatformObjects3.length = 0;
gdjs.BeginingCode.GDfoodObjects1.length = 0;
gdjs.BeginingCode.GDfoodObjects2.length = 0;
gdjs.BeginingCode.GDfoodObjects3.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects1.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects2.length = 0;
gdjs.BeginingCode.GDBig_9595DogObjects3.length = 0;
gdjs.BeginingCode.GDLeftObjects1.length = 0;
gdjs.BeginingCode.GDLeftObjects2.length = 0;
gdjs.BeginingCode.GDLeftObjects3.length = 0;
gdjs.BeginingCode.GDRightObjects1.length = 0;
gdjs.BeginingCode.GDRightObjects2.length = 0;
gdjs.BeginingCode.GDRightObjects3.length = 0;
gdjs.BeginingCode.GDHungryObjects1.length = 0;
gdjs.BeginingCode.GDHungryObjects2.length = 0;
gdjs.BeginingCode.GDHungryObjects3.length = 0;
gdjs.BeginingCode.GDShitObjects1.length = 0;
gdjs.BeginingCode.GDShitObjects2.length = 0;
gdjs.BeginingCode.GDShitObjects3.length = 0;
gdjs.BeginingCode.GDConfettiObjects1.length = 0;
gdjs.BeginingCode.GDConfettiObjects2.length = 0;
gdjs.BeginingCode.GDConfettiObjects3.length = 0;
gdjs.BeginingCode.GDDustPuffObjects1.length = 0;
gdjs.BeginingCode.GDDustPuffObjects2.length = 0;
gdjs.BeginingCode.GDDustPuffObjects3.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects1.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects2.length = 0;
gdjs.BeginingCode.GDNewSpriteObjects3.length = 0;
gdjs.BeginingCode.GDbeeObjects1.length = 0;
gdjs.BeginingCode.GDbeeObjects2.length = 0;
gdjs.BeginingCode.GDbeeObjects3.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects1.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects2.length = 0;
gdjs.BeginingCode.GDbee_9595RightObjects3.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects1.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects2.length = 0;
gdjs.BeginingCode.GDbee_9595LeftObjects3.length = 0;
gdjs.BeginingCode.GDdoorObjects1.length = 0;
gdjs.BeginingCode.GDdoorObjects2.length = 0;
gdjs.BeginingCode.GDdoorObjects3.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects1.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects2.length = 0;
gdjs.BeginingCode.GDNewSprite2Objects3.length = 0;


return;

}

gdjs['BeginingCode'] = gdjs.BeginingCode;
