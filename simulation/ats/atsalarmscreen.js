"use strict"

class ATSAlarmScreen {
    HTMLElement
    title
    alarmList
    filterPanel
    countLabel
    searchInput
    activeFilters
    filterCheckboxes
    lastRenderedVersion
    filtersDirty

    static FILTER_DEFINITIONS = [
        {
            key: "route_free",
            color: "#38c172",
            english: "Free routes",
            spanish: "Rutas libres",
            turkish: "Serbest rotalar",
        },
        {
            key: "route_occupied",
            color: "#e3342f",
            english: "Occupied routes",
            spanish: "Rutas ocupadas",
            turkish: "MeÅŸgul rotalar",
        },
        {
            key: "signal_red",
            color: "#ff3b30",
            english: "Red signals",
            spanish: "Señales en rojo",
            turkish: "KÄ±rmÄ±zÄ± sinyaller",
        },
        {
            key: "signal_green",
            color: "#2ecc71",
            english: "Green signals",
            spanish: "Señales en verde",
            turkish: "YeÅŸil sinyaller",
        },
        {
            key: "subroute_created",
            color: "#f6993f",
            english: "Created subroutes",
            spanish: "Subrutas creadas",
            turkish: "OluÅŸturulan alt rotalar",
        },
        {
            key: "other",
            color: "#9aa5b1",
            english: "Other events",
            spanish: "Otros eventos",
            turkish: "DiÄŸer olaylar",
        },
    ]

    constructor() {
        this.title = "Alarm Display"
        this.activeFilters = new Set(ATSAlarmScreen.FILTER_DEFINITIONS.map(f => f.key))
        this.filterCheckboxes = {}
        this.lastRenderedVersion = -1
        this.filtersDirty = true
        this.shownCount = 0
        this.newestSeq = -1
        this.lastClearCount = -1

        this.HTMLElement = document.createElement("svg")
        this.HTMLElement.classList = "accessscreen"
        var svg = new DOMParser().parseFromString(atsuielements["alarmscreen"], "image/svg+xml").documentElement
        this.HTMLElement.append(svg)

        this.alarmList = document.createElement("div")
        this.alarmList.classList = "alarmlist"
        this.HTMLElement.append(this.alarmList)

        this.filterPanel = this.createFilterPanel()
        this.HTMLElement.append(this.filterPanel)

        this.HTMLElement.classList = "alarmscreen"
        this.updateAlarms()
    }

    createMultilingualLabel(english, spanish, turkish) {
        var container = document.createElement("span")

        var en = document.createElement("span")
        en.className = "english"
        en.textContent = english

        var es = document.createElement("span")
        es.className = "spanish"
        es.textContent = spanish

        var tr = document.createElement("span")
        tr.className = "turkish"
        tr.textContent = turkish

        container.appendChild(en)
        container.appendChild(es)
        container.appendChild(tr)
        return container
    }

    createFilterPanel() {
        var panel = document.createElement("div")
        panel.className = "alarmfilters"

        var header = document.createElement("div")
        header.className = "alarmfilters-header"
        header.appendChild(this.createMultilingualLabel("FILTERS", "FILTROS", "FÄ°LTRELER"))

        this.countLabel = document.createElement("span")
        this.countLabel.className = "alarmfilters-count"
        this.countLabel.textContent = `0 / 0 (max ${AlarmHandler.MAX_ALARMS})`
        header.appendChild(this.countLabel)
        panel.appendChild(header)

        this.searchInput = document.createElement("input")
        this.searchInput.type = "text"
        this.searchInput.className = "alarmfilters-search"
        this.searchInput.placeholder = "Filter ID / text..."
        this.searchInput.addEventListener("input", () => {
            this.filtersDirty = true
            this.renderAlarms()
        })
        panel.appendChild(this.searchInput)

        var list = document.createElement("div")
        list.className = "alarmfilters-list"

        ATSAlarmScreen.FILTER_DEFINITIONS.forEach(def => {
            var label = document.createElement("label")
            label.className = "alarmfilter-item"

            var checkbox = document.createElement("input")
            checkbox.type = "checkbox"
            checkbox.checked = true
            checkbox.addEventListener("change", () => {
                if (checkbox.checked) {
                    this.activeFilters.add(def.key)
                } else {
                    this.activeFilters.delete(def.key)
                }
                this.filtersDirty = true
                this.renderAlarms()
            })

            var dot = document.createElement("span")
            dot.className = "alarmfilter-dot"
            dot.style.backgroundColor = def.color

            label.appendChild(checkbox)
            label.appendChild(dot)
            label.appendChild(this.createMultilingualLabel(def.english, def.spanish, def.turkish))

            this.filterCheckboxes[def.key] = checkbox
            list.appendChild(label)
        })
        panel.appendChild(list)

        var actions = document.createElement("div")
        actions.className = "alarmfilters-actions"

        var selectAllBtn = document.createElement("button")
        selectAllBtn.type = "button"
        selectAllBtn.className = "alarmfilter-btn positive3d"
        selectAllBtn.appendChild(this.createMultilingualLabel("All", "Todos", "TÃ¼mÃ¼"))
        selectAllBtn.addEventListener("click", () => {
            this.setAllFilters(true)
            this.searchInput.value = ""
            this.filtersDirty = true
            this.renderAlarms()
        })

        var selectNoneBtn = document.createElement("button")
        selectNoneBtn.type = "button"
        selectNoneBtn.className = "alarmfilter-btn positive3d"
        selectNoneBtn.appendChild(this.createMultilingualLabel("None", "Ninguno", "HiÃ§biri"))
        selectNoneBtn.addEventListener("click", () => {
            this.setAllFilters(false)
            this.filtersDirty = true
            this.renderAlarms()
        })

        var clearBtn = document.createElement("button")
        clearBtn.type = "button"
        clearBtn.className = "alarmfilter-btn alarmfilter-btn-clear positive3d"
        clearBtn.appendChild(this.createMultilingualLabel("Clear", "Limpiar", "Temizle"))
        clearBtn.addEventListener("click", () => {
            AlarmHandler.clear()
            this.filtersDirty = true
            this.renderAlarms()
        })

        actions.appendChild(selectAllBtn)
        actions.appendChild(selectNoneBtn)
        actions.appendChild(clearBtn)
        panel.appendChild(actions)

        return panel
    }

    setAllFilters(enabled) {
        this.activeFilters.clear()
        Object.keys(this.filterCheckboxes).forEach(key => {
            var checkbox = this.filterCheckboxes[key]
            checkbox.checked = enabled
            if (enabled) {
                this.activeFilters.add(key)
            }
        })
    }

    matchesFilter(alarm, query) {
        if (!this.activeFilters.has(alarm.category)) {
            return false
        }
        if (!query) {
            return true
        }
        return (
            (alarm.name && alarm.name.toLowerCase().includes(query)) ||
            (alarm.englishLabel && alarm.englishLabel.toLowerCase().includes(query)) ||
            (alarm.spanishLabel && alarm.spanishLabel.toLowerCase().includes(query)) ||
            (alarm.turkishLabel && alarm.turkishLabel.toLowerCase().includes(query))
        )
    }

    formatTimestamp(timestamp) {
        const date = new Date(timestamp)

        const month = ('0' + (date.getMonth() + 1)).slice(-2)
        const day = ('0' + date.getDate()).slice(-2)
        const year = date.getFullYear().toString().slice(-2)

        const hours = ('0' + date.getHours()).slice(-2)
        const minutes = ('0' + date.getMinutes()).slice(-2)
        const seconds = ('0' + date.getSeconds()).slice(-2)

        return `${month}/${day}/${year} ${hours}:${minutes}:${seconds}`
    }

    createRow(alarm) {
        var eventRow = document.createElement("button")
        eventRow.className = "event"

        var firstColumn = document.createElement("span")
        firstColumn.className = "eventfirstcolumn"
        firstColumn.textContent = `${this.formatTimestamp(alarm.timestamp)} ${alarm.name}`

        var turkishLabel = document.createElement("span")
        turkishLabel.className = "turkish"
        turkishLabel.textContent = alarm.turkishLabel

        var englishLabel = document.createElement("span")
        englishLabel.className = "english"
        englishLabel.textContent = alarm.englishLabel

        var spanishLabel = document.createElement("span")
        spanishLabel.className = "spanish"
        spanishLabel.textContent = alarm.spanishLabel

        eventRow.appendChild(firstColumn)
        eventRow.appendChild(turkishLabel)
        eventRow.appendChild(englishLabel)
        eventRow.appendChild(spanishLabel)
        eventRow.dataset.seq = alarm.seq
        return eventRow
    }

    // Full rebuild: used when filters change or the history is cleared
    renderAlarms() {
        var query = this.searchInput ? this.searchInput.value.trim().toLowerCase() : ""
        var fragment = document.createDocumentFragment()
        var alarms = AlarmHandler.alarms
        this.shownCount = 0

        for (var i = 0; i < alarms.length; i++) {
            if (this.matchesFilter(alarms[i], query)) {
                fragment.appendChild(this.createRow(alarms[i]))
                this.shownCount++
            }
        }

        this.alarmList.replaceChildren(fragment)
        this.alarmList.scrollTop = 0
        this.newestSeq = alarms.length > 0 ? alarms[0].seq : -1
        this.finishRender()
    }

    // Incremental update: prepend only new entries and drop rows evicted by the cap
    appendNewAlarms() {
        var query = this.searchInput ? this.searchInput.value.trim().toLowerCase() : ""
        var alarms = AlarmHandler.alarms
        var fragment = document.createDocumentFragment()
        var added = 0

        for (var i = 0; i < alarms.length && alarms[i].seq > this.newestSeq; i++) {
            if (this.matchesFilter(alarms[i], query)) {
                fragment.appendChild(this.createRow(alarms[i]))
                added++
            }
        }
        if (alarms.length > 0) {
            this.newestSeq = alarms[0].seq
        }

        var previousHeight = this.alarmList.scrollHeight
        var previousTop = this.alarmList.scrollTop
        if (added > 0) {
            this.alarmList.prepend(fragment)
            this.shownCount += added
        }

        var oldestAliveSeq = alarms.length > 0 ? alarms[alarms.length - 1].seq : Infinity
        var last = this.alarmList.lastElementChild
        while (last && Number(last.dataset.seq) < oldestAliveSeq) {
            var prev = last.previousElementSibling
            last.remove()
            this.shownCount--
            last = prev
        }

        // Keep the user's reading position if they scrolled down
        if (added > 0 && previousTop > 0) {
            this.alarmList.scrollTop = previousTop + (this.alarmList.scrollHeight - previousHeight)
        }
        this.finishRender()
    }

    finishRender() {
        if (this.countLabel) {
            this.countLabel.textContent = `${this.shownCount} / ${AlarmHandler.alarms.length} (max ${AlarmHandler.MAX_ALARMS})`
        }
        this.lastRenderedVersion = AlarmHandler.version
        this.lastClearCount = AlarmHandler.clearCount
        this.filtersDirty = false
    }

    updateAlarms() {
        var isVisible = this.HTMLElement.offsetParent !== null
        if (isVisible) {
            if (this.filtersDirty || this.lastClearCount !== AlarmHandler.clearCount) {
                this.renderAlarms()
            } else if (this.lastRenderedVersion !== AlarmHandler.version) {
                this.appendNewAlarms()
            }
        }
        setTimeout(this.updateAlarms.bind(this), 500)
    }
}