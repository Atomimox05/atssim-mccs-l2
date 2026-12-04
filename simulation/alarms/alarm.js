"use strict"

class Alarm {
    name
    turkishLabel
    englishLabel
    spanishLabel
    timestamp
    severity
    category
    seq

    static nextSeq = 0

    constructor(name, turkishLabel, englishLabel, spanishLabel, severity) {
        this.name = name
        this.turkishLabel = turkishLabel
        this.englishLabel = englishLabel
        this.spanishLabel = spanishLabel
        this.timestamp = Date.now()
        this.severity = severity
        this.category = Alarm.resolveCategory(englishLabel)
        this.seq = Alarm.nextSeq++
    }

    static resolveCategory(englishLabel) {
        switch (englishLabel) {
            case "SUBROUTE FREE":
                return "route_free"
            case "TRACK CIRCUIT OCCUPIED":
            case "UNEXPECTED TRACK CIRCUIT OCCUPANCY":
                return "route_occupied"
            case "SIGNAL ASPECT IS RED":
                return "signal_red"
            case "SIGNAL ASPECT IS GREEN":
            case "SIGNAL ASPECT IS FLASHING GREEN":
                return "signal_green"
            case "SUBROUTE LOCKED":
                return "subroute_created"
            default:
                return "other"
        }
    }
}
