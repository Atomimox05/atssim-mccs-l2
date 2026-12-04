"use strict"

class AlarmHandler {
    static MAX_ALARMS = 1000
    static alarms = []
    static version = 0
    static clearCount = 0

    static addAlarm(name, turkishLabel, englishLabel, spanishLabel, severity) {
        this.pushEntry(new Alarm(name, turkishLabel, englishLabel, spanishLabel, severity))
    }

    static addEvent(name, turkishLabel, englishLabel, spanishLabel) {
        this.pushEntry(new Alarm(name, turkishLabel, englishLabel, spanishLabel, 2))
    }

    static pushEntry(alarm) {
        this.alarms.unshift(alarm)
        if (this.alarms.length > this.MAX_ALARMS) {
            this.alarms.length = this.MAX_ALARMS
        }
        this.version++
    }

    static clear() {
        this.alarms.length = 0
        this.clearCount++
        this.version++
    }
}