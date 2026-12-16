// Read-only tools the AI can call. Each fetch tool stores its result as a dataset.
import * as commute from './commute.mjs';
import { FleetrootError } from './fleetroot.mjs';
import { pmap } from './table.mjs';

export const VEHICLE_STATUS = { running: 1, idling: 2, stopped: 3, disconnected: 4 };
export const DRIVER_WORK_STATUS = { free: 0, on_duty: 1, off_duty: 2 };
export const ALERT_TYPES = {
  continuous_driving: 1, daily_driving_limit: 2, disconnection: 3, idling: 4, ignition: 5, out_of_office_hours: 6, overspeed: 7, overstay: 8,
  temperature_sensor: 9, fuel: 10, poi_fence: 11, rash_driving: 12, drain: 13, inactive_rfid_punch: 14, territorial_fence: 15, battery_voltage: 16,
  trip_alert: 17, door: 18, engine_temp: 19, traffic_fine: 20,
};
export const VEHICLE_REPORTS = {
  daily_performance: 'get_asset_daily_performance_report', performance_summary: 'get_asset_performance_summary_report', trips: 'get_trips_report',
  stoppage: 'get_stoppage_report', idling: 'get_idling_report', ignition: 'get_ignition_status_report', speed_violation: 'get_speed_violation_report',
  incident: 'get_incident_report', poi_visit: 'get_poi_visit_report', poi_to_poi: 'get_poi_to_poi_report',
};
export const DRIVER_REPORTS = { driver_usage: 'get_driver_usage_report', driver_usage_summary: 'get_driver_usage_summary_report', driver_delivery_performance: 'get_driver_performance_summary_report' };
export const DELIVERY_REPORTS = { delivery: 'get_delivery_report', delivery_visit_points: 'get_delivery_visit_point_report', daily_driver_performance: 'get_daily_driver_performance_report', delivery_summary: 'get_delivery_summary_report' };
export const TASK_STATUS = { unassigned: 0, assigned: 1, running: 2, completed: 3, cancelled: 4, on_hold: 5, reassigned: 6, new: 8, failed: 9, scheduled: 10 };
export const ORDER_STATUS = { assigned: 1, unassigned: 2, in_progress: 3, completed: 4, failed: 5, on_hold: 6, cancelled: 7 };

const DATE = { type: 'string', description: "Fleet local time, 'YYYY-MM-DD HH:MM' (or 'YYYY-MM-DD')." };
const VEHICLE = { type: 'string', description: "Vehicle plate/name as the user said it (e.g. 'D 89862') or vehicle_id." };
const DRIVER = { type: 'string', description: 'Driver name, code, or driver_id.' };
const tool = (name, description, properties = {}, required = []) => ({ name, description, input_schema: { type: 'object', properties, required } });
const keys = Object.keys;

export const TOOLS = [
  tool('list_vehicles', 'Live snapshot of all vehicles: position, speed, engine on/off, driver, fuel, odometer. Optionally only vehicles in one status.', { status: { type: 'string', enum: keys(VEHICLE_STATUS) } }),
  tool('get_vehicle', 'Live details of one vehicle.', { vehicle: VEHICLE }, ['vehicle']),
  tool('get_vehicle_location_history', 'GPS points of one vehicle over a period (route/playback). Keep ranges short (a day or less) as this can be large.', { vehicle: VEHICLE, from_date: DATE, to_date: DATE }, ['vehicle', 'from_date', 'to_date']),
  tool('get_vehicle_report', 'Vehicle reports. daily_performance: per vehicle per day distance, trips, moving/idle/stoppage/engine hours, overspeed & rash-driving counts, fuel. performance_summary: totals per vehicle. trips, stoppage, idling, ignition (on/off events), speed_violation, incident, poi_visit, poi_to_poi. Omit vehicle for the whole fleet.',
    { report: { type: 'string', enum: keys(VEHICLE_REPORTS) }, from_date: DATE, to_date: DATE, vehicle: VEHICLE }, ['report', 'from_date', 'to_date']),
  tool('get_alerts', 'Alerts in a period, by type (one or more). Optionally for one vehicle.', { alert_types: { type: 'array', items: { type: 'string', enum: keys(ALERT_TYPES) } }, from_date: DATE, to_date: DATE, vehicle: VEHICLE }, ['alert_types', 'from_date', 'to_date']),
  tool('get_tracking_link', 'Create a shareable tracking link for a vehicle (live, or history for a period).', { vehicle: VEHICLE, mode: { type: 'string', enum: ['live', 'history'] }, from_date: DATE, to_date: DATE, expiry: DATE }, ['vehicle', 'mode', 'from_date', 'to_date']),
  tool('list_drivers', 'All drivers, or only free / on_duty / off_duty drivers.', { work_status: { type: 'string', enum: keys(DRIVER_WORK_STATUS) } }),
  tool('get_driver_location', 'Current location of a driver (from the driver app).', { driver: DRIVER }, ['driver']),
  tool('get_driver_location_history', 'Driver app location history over a period.', { driver: DRIVER, from_date: DATE, to_date: DATE }, ['driver', 'from_date', 'to_date']),
  tool('get_driver_report', 'driver_usage: each driving session (vehicle, km, idle/running/overspeed time). driver_usage_summary: totals per driver. driver_delivery_performance: tasks assigned/completed/on time.',
    { report: { type: 'string', enum: keys(DRIVER_REPORTS) }, from_date: DATE, to_date: DATE, driver: DRIVER }, ['report', 'from_date', 'to_date']),
  tool('list_groups', 'Vehicle/driver groups.'),
  tool('list_geofences', 'Geofences (territorial fences).'),
  tool('list_pois', 'POI fences / points of interest (warehouses, customers, etc.).'),
  tool('get_tasks', "Delivery/pickup tasks in a period, optionally filtered by status. Each task includes driver_name (the assigned driver, or 'Not assigned'), status name and stop addresses.",
    { from_date: DATE, to_date: DATE, statuses: { type: 'array', items: { type: 'string', enum: keys(TASK_STATUS) } } }, ['from_date', 'to_date']),
  tool('get_tasks_by_driver', 'Tasks of one driver in a period.', { driver: DRIVER, from_date: DATE, to_date: DATE }, ['driver']),
  tool('get_orders', 'Scheduled orders in a period.', { from_date: DATE, to_date: DATE, status: { type: 'string', enum: keys(ORDER_STATUS) } }, ['from_date', 'to_date']),
  tool('get_delivery_report', 'Delivery reports: delivery (per task), delivery_visit_points, daily_driver_performance, delivery_summary (per day).', { report: { type: 'string', enum: keys(DELIVERY_REPORTS) }, from_date: DATE, to_date: DATE }, ['report', 'from_date', 'to_date']),
  tool('search_help', "Search the Fleetroot Knowledge Base guides (how to use the software: creating vehicles, tasks, drivers, geofences, reports, settings, etc.). Use for any 'how do I...' question.", { query: { type: 'string' } }, ['query']),
  tool('list_schools', 'School transport: all schools.'),
  tool('list_students', 'School transport: students with school, class, status, parent name and route-relevant info. Contact details and addresses are withheld. Optional filters.',
    { search: { type: 'string', description: "Part of a student's name or number" }, school: { type: 'string' }, status: { type: 'string', enum: keys(commute.STUDENT_STATUS_IDS) } }),
  tool('get_student_transport', 'Which route, bus, driver and stop a student is assigned to.', { student: { type: 'string', description: 'Student name or student number' } }, ['student']),
  tool('list_routes', 'School transport routes (trip schedules): vehicle, driver, stops, and optionally the students allocated to each stop.', { include_students: { type: 'boolean' } }),
  tool('get_school_trips', `School trips actually run on each day of a period (max ${commute.MAX_TRIP_DAYS} days): time, vehicle, driver, status, stops.`, { from_date: DATE, to_date: DATE, status: { type: 'string', enum: keys(commute.TRIP_STATUS_IDS) } }, ['from_date', 'to_date']),
  tool('get_boarding_events', 'Students boarding / getting off buses in a period, optionally for one student or school. Includes actual vs expected location.', { from_date: DATE, to_date: DATE, student: { type: 'string' }, school: { type: 'string' } }, ['from_date', 'to_date']),
  tool('get_parent_requests', 'Parent/student requests in a period: new registrations, ID card, leave, change of location, incident reports.', { from_date: DATE, to_date: DATE, types: { type: 'array', items: { type: 'string', enum: keys(commute.REQUEST_TYPES) } } }, ['from_date', 'to_date']),
  tool('analyze_dataset', 'Filter, group, aggregate, sort or select columns of a dataset already fetched in this question. ALWAYS use this for totals, counts, rankings or filtering instead of calculating yourself. Returns a new dataset.', {
    dataset_id: { type: 'string' },
    filters: { type: 'array', items: { type: 'object', properties: { column: { type: 'string' }, op: { type: 'string', enum: ['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'contains', 'in'] }, value: { type: 'string', description: "Value to compare. For 'in', comma-separated values." } }, required: ['column', 'op', 'value'] } },
    group_by: { type: 'array', items: { type: 'string' } },
    aggregations: { type: 'array', items: { type: 'object', properties: { column: { type: 'string' }, func: { type: 'string', enum: ['count', 'nunique', 'sum', 'mean', 'min', 'max'] } }, required: ['column', 'func'] } },
    columns: { type: 'array', items: { type: 'string' }, description: 'Columns to keep, in order.' },
    sort_by: { type: 'string' }, descending: { type: 'boolean' }, limit: { type: 'integer' },
  }, ['dataset_id']),
  tool('export_excel', 'Export one or more datasets to a downloadable Excel file (one sheet each). Use when the user asks for a report, file, Excel or download.', { dataset_ids: { type: 'array', items: { type: 'string' } }, filename: { type: 'string' }, sheet_names: { type: 'array', items: { type: 'string' } } }, ['dataset_ids', 'filename']),
];

// Whole-fleet requests over long periods are heavy queries on the Fleetroot servers, so they are capped.
// Picking one vehicle, driver, student or school allows longer periods.
export const FLEET_MAX_DAYS = 31;
export function fleetSpanError(args = {}) {
  if (args.vehicle || args.driver || args.student || args.school) return null;
  const f = /^\d{4}-\d{2}-\d{2}/.test(args.from_date || '') ? Date.parse(args.from_date.slice(0, 10)) : NaN;
  const t = /^\d{4}-\d{2}-\d{2}/.test(args.to_date || '') ? Date.parse(args.to_date.slice(0, 10)) : NaN;
  if (isNaN(f) || isNaN(t) || Math.round((t - f) / 864e5) < FLEET_MAX_DAYS) return null;
  return `For the whole fleet, please choose ${FLEET_MAX_DAYS} days or less, or pick one vehicle or driver for a longer period.`;
}

export class ToolRunner {
  // searchHelp(query) -> [{ title, url, content }]
  constructor(fr, store, { searchHelp, log } = {}) { this.fr = fr; this.store = store; this.searchHelp = searchHelp; this.log = log || (() => {}); this.downloads = []; }

  async run(name, args = {}) {
    this.log(`[tool] ${name} ${JSON.stringify(args).slice(0, 300)}`);
    const fn = this[`t_${name}`];
    if (!fn) return { error: `Unknown tool '${name}'` };
    const span = fleetSpanError(args); if (span) return { error: span };
    try { return await fn.call(this, args); } catch (e) { return { error: e instanceof FleetrootError || e instanceof Error ? e.message : String(e) }; }
  }

  dates(a) { return [this.fr.fmtDate(a.from_date), this.fr.fmtDate(a.to_date, true)]; }

  // ----- vehicles -----
  async t_list_vehicles({ status } = {}) { return this.store.add(await this.fr.vehicles(status ? VEHICLE_STATUS[status] : undefined), `Vehicles${status ? ' - ' + status : ''}`); }
  async t_get_vehicle({ vehicle }) { const [vid, name] = await this.fr.resolveVehicle(vehicle); return this.store.add(await this.fr.call('get_vehicle_by_id', { vehicle_id: vid }), `Vehicle ${name}`); }
  async t_get_vehicle_location_history({ vehicle, ...a }) {
    const [vid, name] = await this.fr.resolveVehicle(vehicle); const [f, t] = this.dates(a);
    return this.store.add(await this.fr.call('get_vehicle_location_history_by_id', { vehicle_id: vid, from_date: f, to_date: t }), `Location history ${name}`);
  }
  async t_get_vehicle_report({ report, vehicle, ...a }) {
    if (!VEHICLE_REPORTS[report]) throw new Error(`Unknown report '${report}'`);
    const [f, t] = this.dates(a); const [vid, name] = await this.fr.resolveVehicle(vehicle);
    const rows = await this.fr.call(VEHICLE_REPORTS[report], { from_date: f, to_date: t, vehicle_id: vid });
    return this.store.add(rows, `${title(report)}${name ? ' - ' + name : ''}`);
  }
  async t_get_alerts({ alert_types, vehicle, ...a }) {
    const [f, t] = this.dates(a); const [vid, name] = await this.fr.resolveVehicle(vehicle);
    const rows = [];
    for (const at of alert_types || []) {
      if (!ALERT_TYPES[at]) continue;
      for (const r of (await this.fr.call('get_alerts', { from_date: f, to_date: t, alert_type: ALERT_TYPES[at], vehicle_id: vid })) || []) rows.push({ ...r, alert_name: at });
    }
    return this.store.add(rows, `Alerts${name ? ' - ' + name : ''}`);
  }
  async t_get_tracking_link({ vehicle, mode, from_date, to_date, expiry }) {
    const [vid, name] = await this.fr.resolveVehicle(vehicle);
    const data = await this.fr.call('get_tracking_link', { vehicle_id: vid, from_date: this.fr.fmtDate(from_date), to_date: this.fr.fmtDate(to_date, true), share_tracking_type: mode === 'live' ? 0 : 1, expiry_on: this.fr.fmtDate(expiry || to_date, true) });
    return { vehicle: name, link: data?.vehicle_tracking_link || null };
  }

  // ----- drivers -----
  async t_list_drivers({ work_status } = {}) {
    const rows = work_status ? await this.fr.call('get_drivers_by_workstatus', { work_status: DRIVER_WORK_STATUS[work_status] }) : await this.fr.drivers();
    return this.store.add(rows, `Drivers${work_status ? ' - ' + work_status : ''}`);
  }
  async t_get_driver_location({ driver }) { const [did, name] = await this.fr.resolveDriver(driver); return { driver: name, ...((await this.fr.call('get_driver_current_location', { driver_id: did })) || {}) }; }
  async t_get_driver_location_history({ driver, ...a }) {
    const [did, name] = await this.fr.resolveDriver(driver); const [f, t] = this.dates(a);
    return this.store.add(await this.fr.call('get_driver_location_history', { driver_id: did, from_date: f, to_date: t }), `Driver location history ${name}`);
  }
  async t_get_driver_report({ report, driver, ...a }) {
    if (!DRIVER_REPORTS[report]) throw new Error(`Unknown report '${report}'`);
    const [f, t] = this.dates(a); const [did, name] = await this.fr.resolveDriver(driver);
    return this.store.add(await this.fr.call(DRIVER_REPORTS[report], { from_date: f, to_date: t, driver_id: did }), `${title(report)}${name ? ' - ' + name : ''}`);
  }

  // ----- reference data -----
  async t_list_groups() { return this.store.add(await this.fr.call('get_all_groups/Get'), 'Groups'); }
  async t_list_geofences() { return this.store.add(((await this.fr.call('get_all_geofences')) || []).map(({ points, ...g }) => g), 'Geofences'); }
  async t_list_pois() { return this.store.add(((await this.fr.call('get_all_poifences')) || []).map(({ points, ...p }) => p), 'POIs'); }

  // ----- logistics -----
  async t_get_tasks({ statuses, ...a }) {
    const [f, t] = this.dates(a);
    const codes = statuses?.length ? statuses.map((s) => TASK_STATUS[s]).filter((c) => c !== undefined) : Object.values(TASK_STATUS);
    const rows = (await this.fr.call('get_tasks', { from_date: f, to_date: t, status: codes })) || [];
    for (const r of rows) {
      const points = r.route_points || []; delete r.route_points;
      r.route_point_count = points.length;
      if (points.length) { r.first_stop_address = points[0].address; r.first_stop_contact = points[0].contact_name; if (points.length > 1) r.last_stop_address = points[points.length - 1].address; }
      r.task_status_name = Object.keys(TASK_STATUS).find((k) => TASK_STATUS[k] === r.task_status) ?? r.task_status;
    }
    if (rows.length) await this.addDrivers(rows, f, t);
    return this.store.add(rows, 'Tasks');
  }
  // get_tasks doesn't say who a task is assigned to, so ask each driver for their tasks and match
  async addDrivers(tasks, f, t, maxDrivers = 150) {
    const drivers = (await this.fr.drivers()).slice(0, maxDrivers);
    const owner = new Map();
    await pmap(drivers, 8, async (d) => {
      let list = [];
      try { list = (await this.fr.call('get_tasks_by_driver', { driver_id: d.driver_id, from_date: f, to_date: t })) || []; } catch { list = []; }
      for (const dt of list) owner.set(`${dt.name}|${String(dt.task_on).slice(0, 19)}`, d.name);
    });
    for (const r of tasks) r.driver_name = owner.get(`${r.name}|${String(r.task_on).slice(0, 19)}`) || 'Not assigned';
  }
  async t_get_tasks_by_driver({ driver, from_date, to_date }) {
    const [did, name] = await this.fr.resolveDriver(driver);
    const rows = await this.fr.call('get_tasks_by_driver', { driver_id: did, from_date: from_date ? this.fr.fmtDate(from_date) : null, to_date: to_date ? this.fr.fmtDate(to_date, true) : null });
    return this.store.add(rows, `Tasks - ${name}`);
  }
  async t_get_orders({ status, ...a }) {
    const [f, t] = this.dates(a);
    const rows = (await this.fr.call('get_orders', { from_date: f, to_date: t, status: status ? ORDER_STATUS[status] : null })) || [];
    for (const r of rows) { r.item_count = (r.items || []).length; delete r.items; }
    return this.store.add(rows, 'Orders');
  }
  async t_get_delivery_report({ report, ...a }) {
    if (!DELIVERY_REPORTS[report]) throw new Error(`Unknown report '${report}'`);
    const [f, t] = this.dates(a);
    const extra = report === 'delivery_visit_points' ? { stop_types: [0, 1, 2, 3] } : {};
    return this.store.add(await this.fr.call(DELIVERY_REPORTS[report], { from_date: f, to_date: t, ...extra }), title(report));
  }

  // ----- knowledge base -----
  async t_search_help({ query }) {
    const results = this.searchHelp ? await this.searchHelp(query, 3) : [];
    if (!results.length) return { results: [], note: "No guide matches. Don't invent steps; suggest contacting Fleetroot support." };
    return { results };
  }

  // ----- school transport (personal details removed before the AI sees them) -----
  aiRows(rows, label) { return this.store.summary(this.store.addRows(commute.redact(rows), label)); }
  async t_list_schools() { return this.aiRows(await commute.simpleList(this.fr, 'get_all_schools/Get'), 'Schools'); }
  async t_list_students({ search, school, status } = {}) {
    let rows = await commute.studentsRows(this.fr, { school, status: status ? commute.STUDENT_STATUS_IDS[status] : null });
    if (search) { const q = commute.cnorm(search); rows = rows.filter((r) => commute.cnorm(r.full_name).includes(q) || commute.cnorm(r.student_no).includes(q)); }
    return this.aiRows(rows, 'Students');
  }
  async t_get_student_transport({ student }) {
    const [st, rows] = await commute.studentTransport(this.fr, student);
    const out = this.aiRows(rows, `Transport for ${st.full_name}`);
    out.student = { name: st.full_name, student_no: st.student_no, school: st.school_name, status: st.status_name };
    return out;
  }
  async t_list_routes({ include_students } = {}) { return this.aiRows(include_students ? await commute.routeStudentsRows(this.fr) : await commute.routesRows(this.fr), 'Routes'); }
  async t_get_school_trips({ from_date, to_date, status }) { return this.aiRows(await commute.tripsRows(this.fr, from_date, to_date, status), 'School trips'); }
  async t_get_boarding_events({ from_date, to_date, student, school }) { return this.aiRows(await commute.boardingRows(this.fr, from_date, to_date, student, school), 'Boarding events'); }
  async t_get_parent_requests({ from_date, to_date, types }) { return this.aiRows(await commute.requestsRows(this.fr, from_date, to_date, types?.length ? types : Object.keys(commute.REQUEST_TYPES)), 'Parent requests'); }

  // ----- analysis & export -----
  async t_analyze_dataset({ dataset_id, ...kw }) { return this.store.analyze(dataset_id, kw); }
  async t_export_excel({ dataset_ids, filename, sheet_names }) {
    const url = await this.store.exportExcel(dataset_ids || [], filename, sheet_names);
    this.downloads.push(url);
    return { download_url: url, note: 'Give the user this link as a markdown link.' };
  }
}

function title(s) { return s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()); }
