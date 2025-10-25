import Flowchart = require("../Flowchart");

type LampFlowchartContext = { isLampPluggedIn: boolean, isBulbBurnedOut: boolean }
const lampFlowchartContext = { isLampPluggedIn: true, isBulbBurnedOut: false }
const lampFlowchart = new Flowchart<LampFlowchartContext>(lampFlowchartContext)

lampFlowchart.addNode("checkLampPluggedIn");
lampFlowchart.addNode("checkBulbBurnedOut");
lampFlowchart.addNode("plugInLamp");
lampFlowchart.addNode("replaceBulb");
lampFlowchart.addNode("repairBulb");

lampFlowchart.getNode("checkLampPluggedIn")!.process = (context: LampFlowchartContext) => context.isLampPluggedIn;
lampFlowchart.getNode("checkLampPluggedIn")!.onTrue = lampFlowchart.getNode("checkBulbBurnedOut");
lampFlowchart.getNode("checkLampPluggedIn")!.onFalse = lampFlowchart.getNode("plugInLamp");

lampFlowchart.getNode("checkBulbBurnedOut")!.process = (context: LampFlowchartContext) => context.isBulbBurnedOut;
lampFlowchart.getNode("checkBulbBurnedOut")!.onTrue = lampFlowchart.getNode("replaceBulb");
lampFlowchart.getNode("checkBulbBurnedOut")!.onFalse = lampFlowchart.getNode("repairBulb");

lampFlowchart.getNode("plugInLamp")!.value = "Plug in lamp";
lampFlowchart.getNode("replaceBulb")!.value = "Replace bulb";
lampFlowchart.getNode("repairBulb")!.value = "Repair bulb";

console.log(lampFlowchart.getResult("checkLampPluggedIn"));