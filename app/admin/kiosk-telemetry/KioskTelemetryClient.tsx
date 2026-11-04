"use client";

import React, { useState, useEffect } from "react";
import {
    Activity, Server, Printer, Banknote, Cpu, Search, Zap, Terminal,
    ChevronRight, Layers, Users, RadioTower, BarChart3, Wrench,
    Thermometer, MonitorSmartphone, BatteryFull, MapPin, X, RotateCw
} from "lucide-react";

interface KioskHW {
    thermalPrinter: { paperLevelPercent: number; status: string; temperatureC: number };
    rfidReader: { status: string; readsCountToday: number; diagnostics: { successRatePercent: number } };
    cameraScanner: { status: string; fps: number };
    cashAcceptor: { status: string; stackerCapacityPercent: number; totalCashCollected: number };
    touchScreen: { status: string; touchLatencyMs: number; screenResolution: string };
    powerSupply: { acPowered: boolean; upsBatteryPercent: number };
}
interface KioskSystem {
    cpuUsagePercent: number; ramUsagePercent: number; diskUsagePercent: number;
    coreTemperatureC: number; networkLatencyMs: number; networkSignalDbm: number;
    networkType: string; uptimeSeconds: number;
}
interface KioskTelemetry {
    id: string; name: string; zone: "MUNICIPAL_HALL" | "BARANGAY";
    barangay: string; location: string;
    status: "ONLINE" | "WARNING" | "OFFLINE" | "MAINTENANCE";
    ipAddress: string; firmwareVersion: string; lastHeartbeat: string;
    activeSessions: number; transactionsToday: number; revenueToday: number;
    hardware: KioskHW; system: KioskSystem;
}
interface AuditLog {
    id: string; timestamp: string; kioskId: string; kioskName: string;
    eventType: string; sessionToken: string; details: string; performedBy?: string;
}

const BARANGAY_NAMES = [
    "Nalsian Norte","Nalsian Sur","Bocboc","Balite","Calanutan",
    "Caaringayan","Macabito","Malimpec East","Malimpec West","Manzon",
    "Mapandan Proper","Pogo","Salomague Norte","Salomague Sur","Talibaew"
];

const QUEUE_WINDOWS = [
    { windowId:"WIN-01", windowName:"Window 1 - Treasury & Cedula (CTC)", activeTicketsCount:8, avgWaitTimeMinutes:4.5, completedTodayCount:142, status:"BUSY" },
    { windowId:"WIN-02", windowName:"Window 2 - Business Permits & Licensing", activeTicketsCount:5, avgWaitTimeMinutes:6.2, completedTodayCount:88, status:"BUSY" },
    { windowId:"WIN-03", windowName:"Window 3 - Civil Registry", activeTicketsCount:3, avgWaitTimeMinutes:3.8, completedTodayCount:95, status:"OPEN" },
    { windowId:"WIN-04", windowName:"Window 4 - Real Property Tax (Amilyar)", activeTicketsCount:6, avgWaitTimeMinutes:5.1, completedTodayCount:110, status:"BUSY" },
    { windowId:"WIN-05", windowName:"Window 5 - Barangay Clearances Handoff", activeTicketsCount:1, avgWaitTimeMinutes:2.0, completedTodayCount:64, status:"OPEN" },
];

const SERVICE_DEMAND = [
    { serviceId:"t2", serviceName:"Community Tax (Cedula CTC)", requestCountToday:384, percentOfTotal:38 },
    { serviceId:"p1", serviceName:"Business Permit Application", requestCountToday:245, percentOfTotal:24 },
    { serviceId:"b1", serviceName:"Barangay Clearance Request", requestCountToday:198, percentOfTotal:20 },
    { serviceId:"t3", serviceName:"Real Property Tax (Amilyar)", requestCountToday:115, percentOfTotal:11 },
    { serviceId:"c1", serviceName:"Civil Registry Documents", requestCountToday:68, percentOfTotal:7 },
];

const PEAK_HOURS = [
    {hour:"8AM",v:38},{hour:"9AM",v:92},{hour:"10AM",v:145},{hour:"11AM",v:118},
    {hour:"12PM",v:52},{hour:"1PM",v:84},{hour:"2PM",v:126},{hour:"3PM",v:79},{hour:"4PM",v:44},
];

const INITIAL_AUDIT: AuditLog[] = [
    { id:"a1", timestamp:new Date(Date.now()-35000).toISOString(), kioskId:"KSK-MUN-01", kioskName:"Municipal Hall Kiosk #1", eventType:"TICKET_PRINT", sessionToken:"sess_89f2a01", details:"Printed Queue Ticket #A-104 for Community Tax", performedBy:"Resident" },
    { id:"a2", timestamp:new Date(Date.now()-75000).toISOString(), kioskId:"KSK-BRG-02", kioskName:"Brgy. Nalsian Sur Kiosk", eventType:"CARD_TAP", sessionToken:"sess_77c1d42", details:"Resident RFID Card Tapped (UID: 89A2BF31). Session authenticated.", performedBy:"Juan Dela Cruz" },
    { id:"a3", timestamp:new Date(Date.now()-120000).toISOString(), kioskId:"KSK-BRG-03", kioskName:"Brgy. Bocboc Kiosk", eventType:"FEE_CHECK", sessionToken:"sess_66b98e1", details:"Checked Real Property Tax Assessment. Fee: 1,450.00", performedBy:"Resident" },
    { id:"a4", timestamp:new Date(Date.now()-210000).toISOString(), kioskId:"KSK-MUN-03", kioskName:"Municipal Hall Express #3", eventType:"ADMIN_ACTION", sessionToken:"sess_adm_991", details:"Super Admin RFID Tap. Hardware diagnostics test executed.", performedBy:"Super Administrator" },
    { id:"a5", timestamp:new Date(Date.now()-340000).toISOString(), kioskId:"KSK-BRG-07", kioskName:"Brgy. Macabito Kiosk", eventType:"HARDWARE_WARN", sessionToken:"sys_mon_007", details:"Paper low alert: 12% paper remaining in roll.", performedBy:"System Monitoring" },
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
