import Flowchart = require("../Flowchart");

type DoISayHiFlowchartContext = { 
    doYouRememberPersonName: boolean, 
    isItAnEx: boolean, 
    isThereTimeToFlee: boolean, 
    areYouDrunk: boolean, 
    isAFriendsEx: boolean, 
    couldYouPretendToGetACallOnYourCell: boolean, 
    doYouWantToRekindle: boolean, 
    areYouInAConvertible: boolean, 
    isAnEnemyOrFrenemy: boolean, 
    areYouWearingSunglasses: boolean, 
    areYouRobbingABank: boolean, 
    areYouInABathrobe: boolean 
}

const doISayHiFlowchartContext: DoISayHiFlowchartContext = { 
    doYouRememberPersonName: true, 
    isItAnEx: false, 
    isThereTimeToFlee: false, 
    areYouDrunk: false, 
    isAFriendsEx: false, 
    couldYouPretendToGetACallOnYourCell: false, 
    doYouWantToRekindle: false, 
    areYouInAConvertible: false, 
    isAnEnemyOrFrenemy: false, 
    areYouWearingSunglasses: false, 
    areYouRobbingABank: false, 
    areYouInABathrobe: false 
}

const doISayHiFlowchart = new Flowchart<DoISayHiFlowchartContext>(doISayHiFlowchartContext)

doISayHiFlowchart.addNode("checkRememberName");
doISayHiFlowchart.addNode("checkIsEx");
doISayHiFlowchart.addNode("checkTimeToFlee");
doISayHiFlowchart.addNode("checkAreYouDrunk");
doISayHiFlowchart.addNode("checkIsFriendsEx");
doISayHiFlowchart.addNode("checkPretendGetCall");
doISayHiFlowchart.addNode("checkWantToRekindle");
doISayHiFlowchart.addNode("checkInConvertible");
doISayHiFlowchart.addNode("checkIsEnemyOrFrenemy");
doISayHiFlowchart.addNode("checkWearingSunglasses");
doISayHiFlowchart.addNode("checkRobbingBank");
doISayHiFlowchart.addNode("checkInBathrobe");
doISayHiFlowchart.addNode("runAway");
doISayHiFlowchart.addNode("helloDoctor");
doISayHiFlowchart.addNode("keepWalking");
doISayHiFlowchart.addNode("addressUsingNickname");
doISayHiFlowchart.addNode("dontSayHi");
doISayHiFlowchart.addNode("sayHi");

doISayHiFlowchart.getNode("checkRememberName")!.process = (context: DoISayHiFlowchartContext) => context.doYouRememberPersonName;
doISayHiFlowchart.getNode("checkIsEx")!.process = (context: DoISayHiFlowchartContext) => context.isItAnEx;
doISayHiFlowchart.getNode("checkTimeToFlee")!.process = (context: DoISayHiFlowchartContext) => context.isThereTimeToFlee;
doISayHiFlowchart.getNode("checkAreYouDrunk")!.process = (context: DoISayHiFlowchartContext) => context.areYouDrunk;
doISayHiFlowchart.getNode("checkIsFriendsEx")!.process = (context: DoISayHiFlowchartContext) => context.isAFriendsEx;
doISayHiFlowchart.getNode("checkPretendGetCall")!.process = (context: DoISayHiFlowchartContext) => context.couldYouPretendToGetACallOnYourCell;
doISayHiFlowchart.getNode("checkWantToRekindle")!.process = (context: DoISayHiFlowchartContext) => context.doYouWantToRekindle;
doISayHiFlowchart.getNode("checkInConvertible")!.process = (context: DoISayHiFlowchartContext) => context.areYouInAConvertible;
doISayHiFlowchart.getNode("checkIsEnemyOrFrenemy")!.process = (context: DoISayHiFlowchartContext) => context.isAnEnemyOrFrenemy;
doISayHiFlowchart.getNode("checkWearingSunglasses")!.process = (context: DoISayHiFlowchartContext) => context.areYouWearingSunglasses;
doISayHiFlowchart.getNode("checkRobbingBank")!.process = (context: DoISayHiFlowchartContext) => context.areYouRobbingABank;
doISayHiFlowchart.getNode("checkInBathrobe")!.process = (context: DoISayHiFlowchartContext) => context.areYouInABathrobe;
doISayHiFlowchart.getNode("runAway")!.value = "Run for it";
doISayHiFlowchart.getNode("helloDoctor")!.value = "Hello, Doctor. What are my test results?";
doISayHiFlowchart.getNode("keepWalking")!.value = "Keep walking";
doISayHiFlowchart.getNode("addressUsingNickname")!.value = "Address the perso using an amusing nickname";
doISayHiFlowchart.getNode("dontSayHi")!.value = "Don't say hi";
doISayHiFlowchart.getNode("sayHi")!.value = "Say hi";

doISayHiFlowchart.getNode("checkRememberName")!.onTrue = doISayHiFlowchart.getNode("checkIsEx");
doISayHiFlowchart.getNode("checkRememberName")!.onFalse = doISayHiFlowchart.getNode("checkTimeToFlee");

doISayHiFlowchart.getNode("checkIsEx")!.onTrue = doISayHiFlowchart.getNode("checkAreYouDrunk");
doISayHiFlowchart.getNode("checkIsEx")!.onFalse = doISayHiFlowchart.getNode("checkIsFriendsEx");

doISayHiFlowchart.getNode("checkTimeToFlee")!.onTrue = doISayHiFlowchart.getNode("runAway");
doISayHiFlowchart.getNode("checkTimeToFlee")!.onFalse = doISayHiFlowchart.getNode("checkPretendGetCall");

doISayHiFlowchart.getNode("checkAreYouDrunk")!.onTrue = doISayHiFlowchart.getNode("checkWantToRekindle");
doISayHiFlowchart.getNode("checkAreYouDrunk")!.onFalse = doISayHiFlowchart.getNode("checkInConvertible");

doISayHiFlowchart.getNode("checkIsFriendsEx")!.onTrue = doISayHiFlowchart.getNode("dontSayHi");
doISayHiFlowchart.getNode("checkIsFriendsEx")!.onFalse = doISayHiFlowchart.getNode("checkIsEnemyOrFrenemy");

doISayHiFlowchart.getNode("checkPretendGetCall")!.onTrue = doISayHiFlowchart.getNode("helloDoctor");
doISayHiFlowchart.getNode("checkPretendGetCall")!.onFalse = doISayHiFlowchart.getNode("checkWearingSunglasses");

doISayHiFlowchart.getNode("checkWantToRekindle")!.onTrue = doISayHiFlowchart.getNode("sayHi");
doISayHiFlowchart.getNode("checkWantToRekindle")!.onFalse = doISayHiFlowchart.getNode("dontSayHi");

doISayHiFlowchart.getNode("checkInConvertible")!.onTrue = doISayHiFlowchart.getNode("sayHi");
doISayHiFlowchart.getNode("checkInConvertible")!.onFalse = doISayHiFlowchart.getNode("dontSayHi");

doISayHiFlowchart.getNode("checkIsEnemyOrFrenemy")!.onTrue = doISayHiFlowchart.getNode("checkConvertible");
doISayHiFlowchart.getNode("checkIsEnemyOrFrenemy")!.onFalse = doISayHiFlowchart.getNode("checkRobbingBank");

doISayHiFlowchart.getNode("checkWearingSunglasses")!.onTrue = doISayHiFlowchart.getNode("keepWalking");
doISayHiFlowchart.getNode("checkWearingSunglasses")!.onFalse = doISayHiFlowchart.getNode("addressUsingNickname");

doISayHiFlowchart.getNode("checkRobbingBank")!.onTrue = doISayHiFlowchart.getNode("dontSayHi");
doISayHiFlowchart.getNode("checkRobbingBank")!.onFalse = doISayHiFlowchart.getNode("checkInBathrobe");

doISayHiFlowchart.getNode("checkInBathrobe")!.onTrue = doISayHiFlowchart.getNode("dontSayHi");
doISayHiFlowchart.getNode("checkInBathrobe")!.onFalse = doISayHiFlowchart.getNode("sayHi");

console.log(doISayHiFlowchart.getResult("checkRememberName"));
