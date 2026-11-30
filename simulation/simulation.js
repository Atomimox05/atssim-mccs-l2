"use strict"

var map = new Map(mapData)
var interlocking = new Interlocking(map)
var track = new Track(interlocking)
var windowManager = new UIWindowManager(document.body, window)
var ats = new ATS(map, interlocking, windowManager)

//VIA 1
interlocking.getSignalFromName("RUI03").requestFleeting()
interlocking.getSignalFromName("CRC01").requestFleeting()
interlocking.getSignalFromName("RUI07").requestFleeting()
interlocking.getSignalFromName("MAM03").requestFleeting()
interlocking.getSignalFromName("ANT01").requestFleeting()
interlocking.getSignalFromName("ANT05").requestFleeting()
interlocking.getSignalFromName("ANT09").requestFleeting()
interlocking.getSignalFromName("CRP01").requestFleeting()
interlocking.getSignalFromName("YAG01").requestFleeting()
interlocking.getSignalFromName("PAZ03").requestFleeting()
interlocking.getSignalFromName("PAZ07").requestFleeting()
interlocking.getSignalFromName("ART01").requestFleeting()
interlocking.getSignalFromName("MAT01").requestFleeting()
//interlocking.getSignalFromName("CPU01").requestFleeting()
interlocking.getSignalFromName("CPU05").requestFleeting()
interlocking.getSignalFromName("SIL01").requestFleeting()
interlocking.getSignalFromName("SIL05").requestFleeting()
//interlocking.getSignalFromName("CPU09").requestFleeting()
interlocking.getSignalFromName("TEA01").requestFleeting()
interlocking.getSignalFromName("CIR01").requestFleeting()
interlocking.getSignalFromName("CIR05").requestFleeting()
interlocking.getSignalFromName("PQC01").requestFleeting()
interlocking.getSignalFromName("PQC05").requestFleeting()
interlocking.getSignalFromName("PQC07").requestFleeting()
interlocking.getSignalFromName("ZOR01").requestFleeting()

//VIA 2
interlocking.getSignalFromName("RUI02").requestFleeting()
interlocking.getSignalFromName("RUI06").requestFleeting()
interlocking.getSignalFromName("CRC02").requestFleeting()
interlocking.getSignalFromName("MAM02").requestFleeting()
interlocking.getSignalFromName("MAM06").requestFleeting()
interlocking.getSignalFromName("ANT04").requestFleeting()
interlocking.getSignalFromName("ANT08").requestFleeting()
interlocking.getSignalFromName("CRP02").requestFleeting()
interlocking.getSignalFromName("YAG02").requestFleeting()
interlocking.getSignalFromName("PAZ02").requestFleeting()
interlocking.getSignalFromName("PAZ06").requestFleeting()
interlocking.getSignalFromName("PAZ10").requestFleeting()
interlocking.getSignalFromName("ART04").requestFleeting()
//interlocking.getSignalFromName("MAT04").requestFleeting()
interlocking.getSignalFromName("CPU04").requestFleeting()
interlocking.getSignalFromName("CPU08").requestFleeting()
interlocking.getSignalFromName("SIL04").requestFleeting()
interlocking.getSignalFromName("CPU12").requestFleeting()
interlocking.getSignalFromName("TEA02").requestFleeting()
interlocking.getSignalFromName("TEA04").requestFleeting()
interlocking.getSignalFromName("CIR04").requestFleeting()
interlocking.getSignalFromName("CIR08").requestFleeting()
interlocking.getSignalFromName("PQC04").requestFleeting()
interlocking.getSignalFromName("PQC06").requestFleeting()
interlocking.getSignalFromName("PQC08").requestFleeting()

// Pre-reservar rutas críticas  
requestReserveForRouteMultipleTrackCircuits("AJU_15", "AJU_13", "southbound")
requestReserveForRouteMultipleTrackCircuits("RUI_16", "Y_02", "northbound")  
requestReserveForRouteMultipleTrackCircuits("AJU_15", "AJU_13", "southbound")
requestReserveForRouteMultipleTrackCircuits("PAZ_13", "PAZ_07", "southbound")
requestReserveForRouteMultipleTrackCircuits("ANT_19", "ANT_17", "southbound")

interlocking.getCycleFromName("AJU_1").enable();
interlocking.getCycleFromName("ZOO_2").enable("exit");
interlocking.getCycleFromName("Y_1").enable();
interlocking.getCycleFromName("Y_2").enable("exit")
interlocking.getCycleFromName("MAT_1").enable();
interlocking.getCycleFromName("MAT_2").enable('exit')
interlocking.getCycleFromName("SIL_3").enable()
interlocking.getCycleFromName("ZOR_1").enable('exit')

var trains = []
//LAS ADJUNTAS - ZONA RENTAL
trains.push(new Train("01", 6, map, track, map.getTrackCircuitFromName("RUI_02"), "northbound", interlocking, ats))
trains.push(new Train("03", 6, map, track, map.getTrackCircuitFromName("RUI_13"), "southbound", interlocking, ats))
trains.push(new Train("05", 6, map, track, map.getTrackCircuitFromName("YAG_01"), "southbound", interlocking, ats))
trains.push(new Train("07", 6, map, track, map.getTrackCircuitFromName("MAT_01"), "southbound", interlocking, ats))
trains.push(new Train("09", 6, map, track, map.getTrackCircuitFromName("CIR_03"), "southbound", interlocking, ats))
trains.push(new Train("11", 6, map, track, map.getTrackCircuitFromName("ZOR_09"), "northbound", interlocking, ats))
trains.push(new Train("13", 6, map, track, map.getTrackCircuitFromName("PQC_08"), "northbound", interlocking, ats))
trains.push(new Train("15", 6, map, track, map.getTrackCircuitFromName("ART_08"), "northbound", interlocking, ats))
trains.push(new Train("17", 6, map, track, map.getTrackCircuitFromName("ANT_18"), "northbound", interlocking, ats))
//ZOOLOGICO - EL SILENCIO
trains.push(new Train("02", 6, map, track, map.getTrackCircuitFromName("ZOO_06"), "southbound", interlocking, ats))
trains.push(new Train("04", 6, map, track, map.getTrackCircuitFromName("ANT_01"), "southbound", interlocking, ats))
trains.push(new Train("06", 6, map, track, map.getTrackCircuitFromName("PAZ_09"), "southbound", interlocking, ats))
trains.push(new Train("08", 6, map, track, map.getTrackCircuitFromName("CPU_19"), "southbound", interlocking, ats))
trains.push(new Train("10", 6, map, track, map.getTrackCircuitFromName("CPU_04"), "northbound", interlocking, ats))
trains.push(new Train("12", 6, map, track, map.getTrackCircuitFromName("YAG_08"), "northbound", interlocking, ats))
trains.push(new Train("14", 6, map, track, map.getTrackCircuitFromName("MAM_04"), "northbound", interlocking, ats))
//FUERA DE SERVICIO
trains.push(new Train("16", 6, map, track, map.getTrackCircuitFromName("ZOO_05"), "southbound", interlocking, ats))
trains.push(new Train("18", 6, map, track, map.getTrackCircuitFromName("AJU_01"), "northbound", interlocking, ats))
trains.push(new Train("19", 6, map, track, map.getTrackCircuitFromName("ZOR_10"), "northbound", interlocking, ats))

function requestReserveForRouteMultipleTrackCircuits(startTrackCircuitName, endTrackCircuitName, direction) {
    var startTrackCircuit = interlocking.getTrackCircuitFromName(startTrackCircuitName)
    var endTrackCircuit = interlocking.getTrackCircuitFromName(endTrackCircuitName)
    var route = interlocking.findRouteBetweenTrackCircuits(startTrackCircuit, endTrackCircuit, direction)
    route.path.forEach(trackCircuit => {
        interlocking.getTrackCircuitFromName(trackCircuit).reserveForRouteRequests++
    })
}