"use client";

import React from "react";

const QUEUE_WINDOWS = [
    { windowId:"WIN-01", windowName:"Window 1 - Treasury & Cedula (CTC)", activeTicketsCount:8, avgWaitTimeMinutes:4.5, completedTodayCount:142, status:"BUSY" },
    { windowId:"WIN-02", windowName:"Window 2 - Business Permits & Licensing", activeTicketsCount:5, avgWaitTimeMinutes:6.2, completedTodayCount:88, status:"BUSY" },
    { windowId:"WIN-03", windowName:"Window 3 - Civil Registry", activeTicketsCount:3, avgWaitTimeMinutes:3.8, completedTodayCount:95, status:"OPEN" },
    { windowId:"WIN-04", windowName:"Window 4 - Real Property Tax (Amilyar)", activeTicketsCount:6, avgWaitTimeMinutes:5.1, completedTodayCount:110, status:"BUSY" },
    { windowId:"WIN-05", windowName:"Window 5 - Barangay Clearances Handoff", activeTicketsCount:1, avgWaitTimeMinutes:2.0, completedTodayCount:64, status:"OPEN" },
];

export function KioskTelemetryClient() {
    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                    Kiosk Fleet Telemetry
                </h1>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Real-Time Hardware & Queue Monitoring Dashboard
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {QUEUE_WINDOWS.map((win) => (
                    <div key={win.windowId} className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5">
                        <p className="text-xs font-black uppercase text-primary">{win.windowName}</p>
                        <p className="text-2xl font-black mt-2">{win.completedTodayCount} <span className="text-xs font-bold text-slate-400">completed</span></p>
                    </div>
                ))}
            </div>
        </div>
    );
}
