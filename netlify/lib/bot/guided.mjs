// Guided menu: common requests answered with buttons, without the AI (no token cost).
// To add a button, add an item to CATALOG. "h" is the handler that runs it, "needs" what the user picks:
// vehicle (all or one), vehicle1 (exactly one), driver, driver1, student1, school1, period.
import * as commute from './commute.mjs';
import { FleetrootError } from './fleetroot.mjs';
import { ALERT_TYPES, FLEET_MAX_DAYS } from './tools.mjs';
import { flatten, columns, num, num0, round, isBlank, valueCounts, nunique, sortBy, normName, pmap } from './table.mjs';

const MAX_DAYS = 92, SHORT_DAYS = 7, PREVIEW_ROWS = 25, TOP_N = 10, MAX_SENSOR_VEHICLES = 60, WRONG_STOP_METRES = 200;
const SHORT = ['today', 'yesterday', 'last7', 'custom'];
const MAIN_ALERTS = ['overspeed', 'rash_driving', 'idling', 'disconnection', 'territorial_fence', 'poi_fence', 'continuous_driving', 'fuel'];
export const ALERT_LABELS = {
  overspeed: 'Overspeed', rash_driving: 'Harsh driving', idling: 'Idling', disconnection: 'Disconnection', territorial_fence: 'Geofence', poi_fence: 'POI fence',
  continuous_driving: 'Continuous driving', daily_driving_limit: 'Daily driving limit', out_of_office_hours: 'Out-of-hours use', overstay: 'Overstay', fuel: 'Fuel',
  drain: 'Fuel drain', temperature_sensor: 'Temperature', engine_temp: 'Engine temperature', battery_voltage: 'Battery voltage', door: 'Door', ignition: 'Ignition',
  trip_alert: 'Trip', inactive_rfid_punch: 'Inactive RFID punch', traffic_fine: 'Traffic fine',
};
const TEMP_COLS = [1, 2, 3, 4].map((i) => `temperature_sensor${i}`);
const alerts = (ids) => ids.map((a) => ({ id: a, label: ALERT_LABELS[a], h: 'alerts', types: [a] }));
const rank = (id, label, source, metric, desc = true, kind = 'vehicle') => ({ id, label, h: 'rank', source, metric, desc, kind });

export const CATALOG = [
  { id: 'live', label: 'Live vehicle status', needs: [], items: [
    { id: 'all', label: 'All vehicles', h: 'live' }, { id: 'running', label: 'Running', h: 'live' }, { id: 'idling', label: 'Idling', h: 'live' },
    { id: 'stopped', label: 'Stopped', h: 'live' }, { id: 'disconnected', label: 'Disconnected', h: 'live' },
    { id: 'where', label: 'Where is a vehicle now?', h: 'vehicle_now', needs: ['vehicle1'] },
    { id: 'share', label: 'Share live tracking link', h: 'tracking_link', needs: ['vehicle1'] },
    { id: 'door_ac', label: 'Door & AC status now', h: 'live_fields', fields: ['is_engine_on', 'is_door_open', 'is_ac_on', 'is_seat_belt_on'] },
  ] },
  { id: 'vehicle_reports', label: 'Vehicle reports', needs: ['vehicle', 'period'], items: [
    { id: 'daily_performance', label: 'Daily performance (km, hours, trips)', h: 'report' },
    { id: 'performance_summary', label: 'Performance summary per vehicle', h: 'report' },
    { id: 'trips', label: 'Trips', h: 'report' }, { id: 'stoppage', label: 'Stoppages', h: 'report' }, { id: 'idling', label: 'Idling', h: 'report' },
    { id: 'ignition', label: 'Ignition on/off', h: 'report' }, { id: 'speed_violation', label: 'Speed violations', h: 'report' },
    { id: 'incident', label: 'Incidents', h: 'report' }, { id: 'poi_visit', label: 'POI visits', h: 'report' }, { id: 'poi_to_poi', label: 'POI to POI trips', h: 'report' },
    { id: 'route', label: 'Route history (GPS points)', h: 'history', cols: 'route', needs: ['vehicle1', 'period'], periods: SHORT, max_days: SHORT_DAYS },
  ] },
  { id: 'insights', label: 'Fleet insights', needs: ['period'], items: [
    rank('top_distance', 'Top vehicles by distance', 'performance_summary', 'distance'),
    rank('least_used', 'Least used vehicles', 'performance_summary', 'distance', false),
    rank('top_idle', 'Most idle time', 'performance_summary', 'idle_hours_hours'),
    rank('top_engine', 'Most engine hours', 'performance_summary', 'engine_hours_hours'),
    rank('top_overspeed', 'Most overspeed events', 'performance_summary', 'over_speed_event_count'),
    rank('top_harsh', 'Most harsh driving events', 'performance_summary', 'rash_driving_event_count'),
    { id: 'not_moved', label: "Vehicles that didn't move", h: 'not_moved' },
  ] },
  { id: 'fuel', label: 'Fuel', needs: ['vehicle', 'period'], items: [
    { id: 'fuel_now', label: 'Fuel level now', h: 'live_fields', fields: ['fuel_level', 'total_fuel_today'], needs: [] },
    { id: 'fuel_per_vehicle', label: 'Fuel used per vehicle', h: 'report', report: 'performance_summary', cols: ['vehicle_name', 'distance', 'fuel_used', 'engine_hours', 'idle_hours', 'driver_name'] },
    { id: 'fuel_efficiency', label: 'Fuel efficiency (km per litre)', h: 'fuel_efficiency' },
    { id: 'fuel_per_day', label: 'Fuel used per day', h: 'report', report: 'daily_performance', cols: ['report_on', 'vehicle_name', 'distance', 'fuel_used', 'engine_hours', 'idle_hours'] },
    { id: 'fuel_per_trip', label: 'Fuel used per trip', h: 'report', report: 'trips', cols: ['vehicle_name', 'start_on', 'end_on', 'distance', 'fuel_consumption', 'fuel_wastage', 're_fill'] },
    { id: 'refuels', label: 'Refuelling events', h: 'refuels' },
    { id: 'fuel_history', label: 'Fuel level history', h: 'history', cols: 'fuel', needs: ['vehicle1', 'period'], periods: SHORT, max_days: SHORT_DAYS },
    { id: 'fuel_alerts', label: 'Fuel & drain alerts', h: 'alerts', types: ['fuel', 'drain'] },
  ] },
  { id: 'sensors', label: 'Temperature & sensors', needs: ['vehicle', 'period'], items: [
    { id: 'temp_now', label: 'Temperature now', h: 'temp_now', needs: ['vehicle'] },
    { id: 'temp_history', label: 'Temperature history', h: 'history', cols: 'temperature', needs: ['vehicle1', 'period'], periods: SHORT, max_days: SHORT_DAYS },
    { id: 'temp_alerts', label: 'Temperature alerts', h: 'alerts', types: ['temperature_sensor'] },
    { id: 'engine_temp_alerts', label: 'Engine temperature alerts', h: 'alerts', types: ['engine_temp'] },
    { id: 'battery_alerts', label: 'Battery voltage alerts', h: 'alerts', types: ['battery_voltage'] },
    { id: 'door_alerts', label: 'Door alerts', h: 'alerts', types: ['door'] },
  ] },
  { id: 'alerts', label: 'Alerts', needs: ['vehicle', 'period'], items: [{ id: 'all_main', label: 'All main alerts', h: 'alerts', types: MAIN_ALERTS }, ...alerts(Object.keys(ALERT_LABELS))] },
  { id: 'drivers', label: 'Drivers', needs: ['driver', 'period'], items: [
    { id: 'duty_now', label: 'Duty status now', h: 'duty', needs: [] },
    { id: 'driver_where', label: 'Where is a driver now?', h: 'driver_now', needs: ['driver1'] },
    { id: 'driver_usage_summary', label: 'Driver usage summary', h: 'driver_report' },
    { id: 'driver_usage', label: 'Driver usage (each session)', h: 'driver_report' },
    rank('top_km', 'Drivers with most km', 'driver_usage_summary', 'km_driven', true, 'driver'),
    rank('top_driver_idle', 'Drivers with most idle time', 'driver_usage_summary', 'idle_time_hours', true, 'driver'),
    rank('top_driver_speed', 'Drivers with most overspeed time', 'driver_usage_summary', 'over_speed_time_hours', true, 'driver'),
    rank('top_violations', 'Drivers with most violations', 'driver_usage_summary', 'violation_counts', true, 'driver'),
  ] },
  { id: 'places', label: 'Geofences & places', needs: [], items: [
    { id: 'geofences', label: 'Geofences', h: 'tool', tool: 'list_geofences' }, { id: 'pois', label: 'Points of interest', h: 'tool', tool: 'list_pois' },
    { id: 'groups', label: 'Vehicle & driver groups', h: 'tool', tool: 'list_groups' },
  ] },
  // ======================= Last-Mile Delivery =======================
  { id: 'tasks', group: 'delivery', label: 'Tasks', needs: ['period'], items: [
    { id: 'tasks', label: 'All tasks with drivers', h: 'tasks' },
    { id: 'tasks_unassigned', label: 'Unassigned tasks', h: 'tasks', statuses: ['unassigned', 'new'] },
    { id: 'tasks_active', label: 'Tasks in progress', h: 'tasks', statuses: ['assigned', 'running', 'reassigned'] },
    { id: 'tasks_completed', label: 'Completed tasks', h: 'tasks', statuses: ['completed'] },
    { id: 'tasks_failed', label: 'Failed or cancelled tasks', h: 'tasks', statuses: ['failed', 'cancelled'] },
    { id: 'tasks_hold', label: 'Tasks on hold', h: 'tasks', statuses: ['on_hold'] },
    { id: 'tasks_scheduled', label: 'Scheduled tasks', h: 'tasks', statuses: ['scheduled'] },
    { id: 'tasks_driver', label: 'Tasks of a driver', h: 'driver_tasks', needs: ['driver1', 'period'] },
    { id: 'orders', label: 'Orders', h: 'orders' },
  ] },
  { id: 'deliveries', group: 'delivery', label: 'Delivery reports', needs: ['period'], items: [
    { id: 'delivery_summary', label: 'Delivery summary per day', h: 'delivery' }, { id: 'delivery', label: 'Delivery report (each task)', h: 'delivery' },
    { id: 'delivery_visit_points', label: 'Delivery stops (arrival & departure)', h: 'delivery' },
    { id: 'daily_driver_performance', label: 'Daily driver performance', h: 'delivery' },
    { id: 'driver_delivery_performance', label: 'Delivery performance per driver', h: 'driver_report', needs: ['driver', 'period'] },
  ] },
  { id: 'delivery_drivers', group: 'delivery', label: 'Delivery drivers', needs: [], items: [
    { id: 'duty_now', label: 'Who is on duty now?', h: 'duty' }, { id: 'driver_where', label: 'Where is a driver now?', h: 'driver_now', needs: ['driver1'] },
    { id: 'driver_route', label: "Driver's route history", h: 'driver_history', needs: ['driver1', 'period'], periods: SHORT, max_days: SHORT_DAYS },
  ] },
  // ======================= Commute (school transport) =======================
  { id: 'school_trips', group: 'commute', label: 'Trips & routes', needs: ['period'], items: [
    { id: 'trips_all', label: 'School trips', h: 'c_trips', periods: SHORT, max_days: 7 },
    { id: 'trips_running', label: 'Running trips', h: 'c_trips', status: 'running', periods: SHORT, max_days: 7 },
    { id: 'trips_completed', label: 'Completed trips', h: 'c_trips', status: 'completed', periods: SHORT, max_days: 7 },
    { id: 'trips_cancelled', label: 'Cancelled trips', h: 'c_trips', status: 'cancelled', periods: SHORT, max_days: 7 },
    { id: 'routes', label: 'Routes & stops', h: 'c_routes', needs: [] }, { id: 'route_students', label: 'Students on each route', h: 'c_route_students', needs: [] },
  ] },
  { id: 'school_buses', group: 'commute', label: 'School buses', needs: ['period'], items: [
    { id: 'buses_live', label: 'Where are the school buses now?', h: 'c_buses_live', needs: [] },
    { id: 'bus_safety', label: 'Speeding & harsh driving on school buses', h: 'c_bus_alerts', types: ['overspeed', 'rash_driving'] },
    { id: 'bus_idling', label: 'School bus idling', h: 'c_bus_alerts', types: ['idling'] },
    { id: 'bus_geofence', label: 'School bus geofence alerts', h: 'c_bus_alerts', types: ['territorial_fence', 'poi_fence'] },
    { id: 'bus_performance', label: 'School bus km & hours', h: 'c_bus_performance' },
  ] },
  { id: 'boarding', group: 'commute', label: 'Boarding & attendance', needs: ['period'], items: [
    { id: 'boarding', label: 'Boarding events', h: 'c_boarding' },
    { id: 'not_boarded', label: "Students who didn't board", h: 'c_not_boarded', periods: ['today', 'yesterday', 'custom'], max_days: 1 },
    { id: 'wrong_stop', label: 'Boarded at a different stop', h: 'c_wrong_stop' },
    { id: 'boarding_student', label: 'Boarding history of a student', h: 'c_boarding', needs: ['student1', 'period'] },
    { id: 'boarding_school', label: 'Boarding events by school', h: 'c_boarding', needs: ['school1', 'period'] },
  ] },
  { id: 'students', group: 'commute', label: 'Students & schools', needs: [], items: [
    { id: 'find_student', label: "Find a student's bus & stop", h: 'c_student_transport', needs: ['student1'] },
    { id: 'students_all', label: 'All students', h: 'c_students' }, { id: 'students_school', label: 'Students of a school', h: 'c_students', needs: ['school1'] },
    { id: 'students_no_route', label: 'Students without a route', h: 'c_no_route' },
    { id: 'students_pending', label: 'Pending approvals', h: 'c_students', status: 1 }, { id: 'students_inactive', label: 'Inactive or left students', h: 'c_students', status: [6, 7] },
    { id: 'schools', label: 'Schools', h: 'c_list', endpoint: 'get_all_schools/Get' }, { id: 'classes', label: 'Classes', h: 'c_list', endpoint: 'get_all_classes/Get' },
    { id: 'divisions', label: 'Divisions', h: 'c_list', endpoint: 'get_all_divisions/Get' }, { id: 'parents', label: 'Parents', h: 'c_list', endpoint: 'get_all_parents/Get' },
  ] },
  { id: 'parent_requests', group: 'commute', label: 'Parent requests', needs: ['period'], items: [
    { id: 'req_all', label: 'All parent requests', h: 'c_requests', types: Object.keys(commute.REQUEST_TYPES) },
    ...Object.entries(commute.REQUEST_LABELS).map(([k, v]) => ({ id: `req_${k}`, label: v, h: 'c_requests', types: [k] })),
  ] },
];
for (const c of CATALOG) c.group = c.group || 'fleet';

export const GROUPS = [
  { id: 'fleet', label: 'Fleet Management', desc: 'Vehicles, reports, fuel, sensors, alerts, drivers' },
  { id: 'delivery', label: 'Last-Mile Delivery', desc: 'Tasks, orders, delivery reports, delivery drivers' },
  { id: 'commute', label: 'School Commute', desc: 'School trips, buses, boarding, students, parent requests' },
];
export const PERIODS = [
  { id: 'today', label: 'Today' }, { id: 'yesterday', label: 'Yesterday' }, { id: 'last7', label: 'Last 7 days' },
  { id: 'this_month', label: 'This month' }, { id: 'last_month', label: 'Last month' }, { id: 'custom', label: 'Custom dates' },
];
export const MENU_SIZE = CATALOG.reduce((a, c) => a + c.items.length, 0);

const HIDE = /(^|_)(id|guid|token|link|latitude|longitude|lat|lng|lon|api_key)$|_id_|^points|_timespan|horometer|^digitalinput|^analoginput|^rfid|^tags|^clientid|^clientname/i;
const SUMCOL = /distance|km_driven|(^|_)trips?($|_)|trip_count|_count$|^count_|event|_hours$|violations?$|fuel_used|fuel_consumption|fuel_wastage|re_fill/i;
const NOSUM = /start|end|level|avg|max|min|rating|percent|point_count|item_count/i;
const GROUPCOLS = ['alert_name', 'task_status_name', 'driver_name', 'status', 'work_status', 'vehicle_status'];

export class GuidedError extends Error {}

export async function options(fr, products = ['fleet', 'delivery', 'commute']) {
  const vehicles = [...new Set((await fr.vehicles().catch(() => [])).map((v) => v.vehicle_no).filter(Boolean).map(String))].sort();
  let drivers = [];
  try { drivers = [...new Set((await fr.drivers()).map((d) => d.name).filter(Boolean).map(String))].sort(); } catch { drivers = []; }
  let schoolNames = [], studentNames = [];
  const usesCommute = products.includes('commute') && (await commute.hasCommute(fr));
  if (usesCommute) {
    schoolNames = [...new Set((await commute.schools(fr)).map((s) => s.name).filter(Boolean).map(String))].sort();
    try { studentNames = [...new Set((await commute.students(fr)).map(commute.studentLabel))].sort(); } catch { studentNames = []; }
  }
  const active = GROUPS.filter((g) => products.includes(g.id) && (g.id !== 'commute' || usesCommute));
  const ids = new Set(active.map((g) => g.id));
  const catalog = CATALOG.filter((c) => ids.has(c.group)).map((c) => ({ id: c.id, group: c.group, label: c.label, needs: c.needs, items: c.items.map(({ id, label, needs, periods }) => ({ id, label, needs, periods })) }));
  return { groups: active, catalog, periods: PERIODS, vehicles, drivers, schools: schoolNames, students: studentNames };
}

const iso = (d) => d.toISOString().slice(0, 10);
const D = (s) => new Date(s + 'T00:00:00Z');
const fmtDay = (s, withYear = true) => D(s).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', ...(withYear ? { year: 'numeric' } : {}), timeZone: 'UTC' });

export function resolvePeriod(fr, period, fromDate, toDate, maxDays = MAX_DAYS) {
  const today = D(fr.now().date);
  const add = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; };
  let start, end;
  if (period === 'today') start = end = today;
  else if (period === 'yesterday') start = end = add(today, -1);
  else if (period === 'last7') { start = add(today, -6); end = today; }
  else if (period === 'this_month') { start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)); end = today; }
  else if (period === 'last_month') { end = add(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)), -1); start = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1)); }
  else if (period === 'custom') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fromDate || '') || !/^\d{4}-\d{2}-\d{2}$/.test(toDate || '')) throw new GuidedError('Please pick both dates.');
    start = D(fromDate); end = D(toDate);
    if (end < start) throw new GuidedError('The end date is before the start date.');
  } else throw new GuidedError('Please pick a period.');
  if (Math.round((end - start) / 864e5) >= maxDays) throw new GuidedError(`Please choose a period of ${maxDays} days or less for this request.`);
  const s = iso(start), e = iso(end);
  return [s, e, s === e ? fmtDay(s) : `${fmtDay(s, false)} – ${fmtDay(e)}`];
}

function find(category, item) {
  const cat = CATALOG.find((c) => c.id === category);
  const it = cat?.items.find((i) => i.id === item);
  if (!cat || !it) throw new GuidedError('Unknown request.');
  return [cat, it];
}

class Ctx {
  constructor(runner, item, vehicle, driver, dates, student, school) {
    Object.assign(this, { runner, fr: runner.fr, store: runner.store, item, vehicle, driver, dates, student, school });
    this.summary = null; this.cols = Array.isArray(item.cols) ? item.cols : null; this.link = null;
  }
  async tool(name, args = {}) {
    const r = await this.runner.run(name, args);
    if (r.error) throw new GuidedError(r.error);
    return this.store.get(r.dataset_id);
  }
}

export async function run(runner, input) {
  const { category, item, period, from_date, to_date } = input;
  let { vehicle, driver, student, school } = input;
  const [cat, it] = find(category, item);
  const needs = it.needs || cat.needs;
  for (const [need, value, word] of [['vehicle1', vehicle, 'vehicle'], ['driver1', driver, 'driver'], ['student1', student, 'student'], ['school1', school, 'school']]) {
    if (needs.includes(need) && !value) throw new GuidedError(`Please choose a ${word}.`);
  }
  vehicle = needs.includes('vehicle') || needs.includes('vehicle1') ? vehicle || null : null;
  driver = needs.includes('driver') || needs.includes('driver1') ? driver || null : null;
  student = needs.includes('student1') ? student : null;
  school = needs.includes('school1') ? school : null;

  let title = category === 'live' && it.h === 'live' ? `Live status: ${it.label.toLowerCase()}` : it.label;
  let dates = {};
  if (needs.includes('period')) {
    let max = it.max_days || MAX_DAYS;
    const one = vehicle || driver || student || school; // one vehicle/driver/… may use a longer period than the whole fleet
    if (!one && max > FLEET_MAX_DAYS) max = FLEET_MAX_DAYS;
    let f, t, label;
    try { [f, t, label] = resolvePeriod(runner.fr, period, from_date, to_date, max); }
    catch (e) { if (!one && max === FLEET_MAX_DAYS && /days or less/.test(e.message)) throw new GuidedError(`For the whole fleet, please choose ${FLEET_MAX_DAYS} days or less, or pick one vehicle for a longer period.`); throw e; }
    dates = { from_date: f, to_date: t }; title += `, ${label}`;
  }
  title += [vehicle, driver, student, school].filter(Boolean).map((x) => `, ${x}`).join('');

  const ctx = new Ctx(runner, it, vehicle, driver, dates, student, school);
  let rows;
  try { rows = await HANDLERS[it.h](ctx); } catch (e) { if (e instanceof GuidedError || e instanceof FleetrootError) throw new GuidedError(e.message); throw e; }
  rows = rows || [];
  // show status codes as words (Fleetroot sends numbers)
  const VS = { 1: 'Running', 2: 'Idling', 3: 'Stopped', 4: 'Disconnected' };
  for (const r of rows) if (r && r.vehicle_status != null && VS[r.vehicle_status]) r.vehicle_status = VS[r.vehicle_status];
  const TS = { 0: 'Unassigned', 1: 'Assigned', 2: 'Running', 3: 'Completed', 4: 'Cancelled', 5: 'On hold', 6: 'Reassigned', 8: 'New', 9: 'Failed', 10: 'Scheduled' };
  for (const r of rows) if (r && r.task_status != null && TS[r.task_status] && /^\d+$/.test(String(r.task_status))) r.task_status = TS[r.task_status];
  const out = { title, row_count: rows.length, columns: [], rows: [], summary: ctx.summary ?? summarize(rows, category) };
  if (ctx.link) out.link = ctx.link;
  if (rows.length) {
    const cols = columns(rows);
    const twins = new Set(cols.filter((c) => c.endsWith('_hours') && cols.includes(c.slice(0, -6))));
    const shown = ctx.cols ? ctx.cols.filter((c) => cols.includes(c)) : cols.filter((c) => !HIDE.test(c) && !twins.has(c));
    out.columns = shown.map(pretty);
    out.rows = rows.slice(0, PREVIEW_ROWS).map((r) => shown.map((c) => cellText(r[c])));
    const id = runner.store.addRows(rows, title.slice(0, 60));
    const order = [...shown, ...cols.filter((c) => !shown.includes(c))];
    out.download_url = await runner.store.exportExcel([{ id, columns: order, headers: order.map(pretty), name: title.slice(0, 31) }], title.slice(0, 60));
  }
  return out;
}

// ---------------------------------------------------------------- handlers
const filterVehicle = (rows, vehicle) => (vehicle && rows.length && 'vehicle_no' in rows[0] ? rows.filter((r) => normName(r.vehicle_no) === normName(vehicle)) : rows);
function fieldTable(rec, keep) {
  const rows = [];
  for (const [k, v] of Object.entries(rec || {})) {
    if (keep && !keep.includes(k)) continue;
    if ((v && typeof v === 'object') || HIDE.test(k) || v === null || v === '' || v === -1) continue;
    rows.push({ field: pretty(k), value: v });
  }
  return rows;
}
const yesNo = (v) => { const n = typeof v === 'boolean' ? (v ? 1 : 0) : num(v); return n === 1 ? 'Yes' : n === 0 ? 'No' : 'n/a'; };
const fmtNum = (v) => (Number.isInteger(v) ? v.toLocaleString('en-US') : v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const counts = (rows, col, n = 99) => valueCounts(rows, col).slice(0, n).map(([k, v]) => `${k} ${v}`).join(', ');

const HANDLERS = {
  live: (c) => c.tool('list_vehicles', { status: c.item.id === 'all' ? undefined : c.item.id }),
  report: (c) => c.tool('get_vehicle_report', { report: c.item.report || c.item.id, vehicle: c.vehicle, ...c.dates }),
  driver_report: (c) => c.tool('get_driver_report', { report: c.item.id, driver: c.driver, ...c.dates }),
  async alerts(c) {
    const rows = await c.tool('get_alerts', { alert_types: c.item.types, vehicle: c.vehicle, ...c.dates });
    return rows.map((r) => ({ ...r, alert_name: ALERT_LABELS[r.alert_name] || r.alert_name }));
  },
  async tasks(c) { const rows = await c.tool('get_tasks', { statuses: c.item.statuses, ...c.dates }); if (!rows.length) c.summary = ['No tasks for this selection.']; return rows; },
  driver_tasks: (c) => c.tool('get_tasks_by_driver', { driver: c.driver, ...c.dates }),
  async driver_history(c) { const rows = await c.tool('get_driver_location_history', { driver: c.driver, ...c.dates }); if (!rows.length) c.summary = [`No location history for ${c.driver} in this period (the driver app may have been off).`]; return rows; },
  delivery: (c) => c.tool('get_delivery_report', { report: c.item.id, ...c.dates }),
  orders: (c) => c.tool('get_orders', c.dates),
  tool: (c) => c.tool(c.item.tool),
  async vehicle_now(c) {
    const [vid, name] = await c.fr.resolveVehicle(c.vehicle);
    let d = (await c.fr.call('get_vehicle_by_id', { vehicle_id: vid })) || {};
    if (Array.isArray(d)) d = d[0] || {};
    const loc = d.location_name; const place = typeof loc === 'string' ? loc : Object.values(loc || {}).join(', ');
    const lines = [`${name}: ${d.is_engine_on ? 'engine on' : 'engine off'}, speed ${d.speed ?? '?'} km/h`];
    if (place) lines.push(`Location: ${place}`);
    if (d.latitude && d.longitude) { lines.push(`Coordinates: ${d.latitude}, ${d.longitude}`); c.link = { url: `https://www.google.com/maps?q=${d.latitude},${d.longitude}`, label: 'Open in Maps' }; }
    if (d.driver) lines.push(`Driver: ${d.driver}`);
    if (d.time_stamp) lines.push(`Last update: ${d.time_stamp}`);
    c.summary = lines;
    return fieldTable(d);
  },
  async tracking_link(c) {
    const now = c.fr.now(); const start = `${now.date} ${now.time}`;
    const t = new Date(D(now.date).getTime() + 864e5); const end = `${iso(t)} ${now.time}`;
    const r = await c.runner.run('get_tracking_link', { vehicle: c.vehicle, mode: 'live', from_date: start, to_date: end, expiry: end });
    if (r.error || !r.link) throw new GuidedError(r.error || "Fleetroot didn't return a tracking link.");
    c.summary = [`Live tracking link for ${r.vehicle}, valid for 24 hours.`, "Anyone with this link can see the vehicle's live position until it expires."];
    c.link = { url: r.link, label: 'Open tracking link', copy: true };
    return [];
  },
  async live_fields(c) {
    const all = filterVehicle(await c.tool('list_vehicles'), c.vehicle);
    const cols = columns(all);
    const fields = c.item.fields.filter((f) => cols.includes(f));
    if (!fields.length) { c.summary = ["Your vehicles don't report this data (the sensor may not be installed)."]; return []; }
    let rows = all.filter((r) => fields.some((f) => !isBlank(r[f]) && r[f] !== -1));
    if (fields.includes('fuel_level')) rows = rows.filter((r) => num0(r.fuel_level) > 0);
    const extra = ['time_stamp', 'driver'].filter((x) => cols.includes(x));
    rows = rows.map((r) => Object.fromEntries(['vehicle_no', ...fields, ...extra].map((k) => [k, k.startsWith('is_') ? yesNo(r[k]) : r[k]])));
    const lines = [`${rows.length} vehicle(s) reporting this data`];
    if (all.length - rows.length) lines.push(`${all.length - rows.length} vehicle(s) without this sensor or data`);
    if (fields.includes('fuel_level') && rows.length) { const low = sortBy(rows, 'fuel_level', false)[0]; lines.push(`Lowest fuel level: ${low.vehicle_no} (${low.fuel_level})`); }
    for (const f of fields) if (f.startsWith('is_') && rows.length) {
      const yes = rows.filter((r) => r[f] === 'Yes').length, no = rows.filter((r) => r[f] === 'No').length;
      if (yes || no) lines.push(`${pretty(f)}: ${yes} yes, ${no} no`);
    }
    c.summary = lines;
    return rows;
  },
  async rank(c) {
    const { source, metric, kind, desc } = c.item;
    let rows = await c.tool(kind === 'driver' ? 'get_driver_report' : 'get_vehicle_report', { report: source, ...c.dates });
    const nameCol = kind === 'driver' ? 'driver_name' : 'vehicle_name';
    if (!rows.length || !(metric in rows[0])) { c.summary = ['No data for this period.']; return []; }
    rows = rows.map((r) => ({ ...r, [metric]: num0(r[metric]) }));
    if (kind === 'driver') {
      rows = rows.filter((r) => String(r[nameCol] ?? '').trim() !== '');
      const extra = ['km_driven', 'trip_count', 'idle_time_hours', 'over_speed_time_hours', 'violation_counts'].filter((x) => x !== metric && x in rows[0]);
      const g = new Map();
      for (const r of rows) { const k = r[nameCol]; const o = g.get(k) || { [nameCol]: k, [metric]: 0, ...Object.fromEntries(extra.map((x) => [x, 0])) }; o[metric] += r[metric]; for (const x of extra) o[x] += num0(r[x]); g.set(k, o); }
      rows = [...g.values()];
    }
    rows = sortBy(rows, metric, desc).slice(0, TOP_N).map((r) => { for (const k of Object.keys(r)) if (typeof r[k] === 'number') r[k] = round(r[k]); return r; });
    const base = metric.endsWith('_hours') ? metric.slice(0, -6) : metric;
    let pm = pretty(base).toLowerCase(); if (metric.endsWith('_hours') && !pm.includes('hour')) pm += ' (hours)';
    c.summary = [`${desc ? 'Top' : 'Bottom'} ${rows.length} by ${pm}`];
    if (rows.length) c.summary.push(`${desc ? 'Highest' : 'Lowest'}: ${rows[0][nameCol]} (${fmtNum(rows[0][metric])})`);
    c.cols = [nameCol, metric, ...['distance', 'trips', 'engine_hours', 'idle_hours', 'km_driven', 'trip_count', 'driver_name'].filter((x) => x in rows[0] && x !== metric && x !== nameCol)];
    return rows;
  },
  async not_moved(c) {
    const vehicles = await c.tool('list_vehicles');
    const perf = await c.tool('get_vehicle_report', { report: 'performance_summary', ...c.dates });
    const moved = new Set(perf.filter((r) => num0(r.distance) > 0.5).map((r) => String(r.vehicle_name)));
    const out = vehicles.filter((v) => !moved.has(String(v.vehicle_no)));
    const keep = ['vehicle_no', 'driver', 'group_name', 'time_stamp', 'last_active_time', 'is_engine_on'].filter((k) => vehicles.length && k in vehicles[0]);
    c.summary = [`${out.length} of ${vehicles.length} vehicles drove less than 0.5 km in this period`];
    c.cols = keep;
    return out;
  },
  async fuel_efficiency(c) {
    let rows = await c.tool('get_vehicle_report', { report: 'performance_summary', vehicle: c.vehicle, ...c.dates });
    if (!rows.length || !('fuel_used' in rows[0])) { c.summary = ['No fuel data for this period.']; return []; }
    rows = rows.map((r) => ({ ...r, fuel_used: num0(r.fuel_used), distance: num0(r.distance) })).filter((r) => r.fuel_used > 0);
    if (!rows.length) { c.summary = ['No fuel usage recorded. These vehicles may not have fuel sensors.']; return []; }
    rows = rows.map((r) => ({ ...r, km_per_litre: round(r.distance / r.fuel_used), litres_per_100km: r.distance > 0 ? round((r.fuel_used / r.distance) * 100) : null }));
    rows = sortBy(rows, 'km_per_litre', true);
    const km = rows.reduce((a, r) => a + r.distance, 0), fuel = rows.reduce((a, r) => a + r.fuel_used, 0);
    c.summary = [`${rows.length} vehicle(s) with fuel data`, `Fleet average: ${(km / fuel).toFixed(2)} km per litre (${fuel.toFixed(1)} litres, ${Math.round(km).toLocaleString('en-US')} km)`,
      `Most efficient: ${rows[0].vehicle_name} (${rows[0].km_per_litre} km/l)`, `Least efficient: ${rows[rows.length - 1].vehicle_name} (${rows[rows.length - 1].km_per_litre} km/l)`];
    c.cols = ['vehicle_name', 'km_per_litre', 'litres_per_100km', 'distance', 'fuel_used', 'driver_name'];
    return rows;
  },
  async refuels(c) {
    const rows = await c.tool('get_vehicle_report', { report: 'trips', vehicle: c.vehicle, ...c.dates });
    if (!rows.length || !('re_fill' in rows[0])) { c.summary = ['No refuelling data for this period.']; return []; }
    const r = rows.map((x) => ({ ...x, re_fill: num0(x.re_fill) })).filter((x) => x.re_fill > 0);
    c.summary = r.length ? [`${r.length} refuelling event(s)`, `Total refuelled: ${r.reduce((a, x) => a + x.re_fill, 0).toFixed(1)}`] : ['No refuelling recorded. These vehicles may not have fuel sensors.'];
    c.cols = ['vehicle_name', 'start_on', 're_fill', 'trip_start_fuel', 'trip_end_fuel', 'driver_name'];
    return r;
  },
  async history(c) {
    const [vid, name] = await c.fr.resolveVehicle(c.vehicle);
    const rows = flatten((await c.fr.call('get_vehicle_location_history_by_id', { vehicle_id: vid, from_date: c.fr.fmtDate(c.dates.from_date), to_date: c.fr.fmtDate(c.dates.to_date, true) })) || []);
    const kind = c.item.cols;
    if (!rows.length) { c.summary = [`No GPS data for ${name} in this period.`]; return []; }
    const have = columns(rows);
    const HIST = { route: ['time_stamp', 'speed', 'is_engine_on', 'location_name', 'latitude', 'longitude', 'odometer', 'driver'], fuel: ['time_stamp', 'fuel_level', 'speed', 'is_engine_on', 'location_name', 'odometer'], temperature: ['time_stamp', ...TEMP_COLS, 'engine_temp', 'battery_voltage', 'is_door_open', 'speed', 'location_name'] };
    let cols = HIST[kind].filter((x) => have.includes(x));
    if (kind === 'temperature') {
      const active = TEMP_COLS.filter((x) => have.includes(x) && rows.some((r) => Math.abs(num0(r[x])) > 0));
      if (!active.length) { c.summary = [`${name} has no temperature sensor readings in this period.`]; return []; }
      cols = cols.filter((x) => !TEMP_COLS.includes(x) || active.includes(x));
      const lines = [`${rows.length.toLocaleString('en-US')} readings`];
      for (const x of active) { const v = rows.map((r) => num(r[x])).filter((n) => !Number.isNaN(n) && n !== 0); lines.push(`${pretty(x)}: min ${Math.min(...v).toFixed(1)}, max ${Math.max(...v).toFixed(1)}, average ${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1)} °C`); }
      c.summary = lines;
    } else if (kind === 'fuel') {
      const valid = rows.map((r, i) => [i, num(r.fuel_level)]).filter(([, n]) => n > 0);
      if (!valid.length) { c.summary = [`${name} has no fuel level readings in this period.`]; return []; }
      const lv = valid.map(([, n]) => n);
      const lines = [`${rows.length.toLocaleString('en-US')} readings`, `First level: ${lv[0]}, last level: ${lv[lv.length - 1]}`, `Lowest: ${Math.min(...lv)}, highest: ${Math.max(...lv)}`];
      let drop = [0, -1], rise = [0, -1];
      for (let k = 1; k < valid.length; k++) { const dlt = valid[k][1] - valid[k - 1][1]; if (dlt < drop[0]) drop = [dlt, valid[k][0]]; if (dlt > rise[0]) rise = [dlt, valid[k][0]]; }
      if (drop[1] >= 0) lines.push(`Biggest single drop: ${round(-drop[0])} at ${rows[drop[1]].time_stamp}`);
      if (rise[1] >= 0) lines.push(`Biggest single rise (possible refuel): ${round(rise[0])} at ${rows[rise[1]].time_stamp}`);
      c.summary = lines;
    } else {
      const top = Math.max(0, ...rows.map((r) => num0(r.speed)));
      const odo = rows.map((r) => num(r.odometer)).filter((n) => !Number.isNaN(n));
      c.summary = [`${rows.length.toLocaleString('en-US')} GPS points`, `Top speed: ${Math.round(top)} km/h`];
      if (odo.length > 1) c.summary.push(`Distance (odometer): ${(odo[odo.length - 1] - odo[0]).toFixed(1)} km`);
      const last = rows[rows.length - 1];
      if (last.latitude) c.link = { url: `https://www.google.com/maps?q=${last.latitude},${last.longitude}`, label: 'Last position in Maps' };
    }
    c.cols = cols;
    return rows;
  },
  async temp_now(c) {
    const vehicles = filterVehicle(await c.tool('list_vehicles'), c.vehicle);
    const liveCols = TEMP_COLS.filter((x) => vehicles.length && x in vehicles[0]);
    let rows;
    if (liveCols.length) rows = vehicles;
    else {
      const now = c.fr.now(); const nowMs = D(now.date).getTime() + (+now.time.slice(0, 2) * 60 + +now.time.slice(3, 5)) * 60000;
      const six = new Date(nowMs - 6 * 3600000); const startS = `${iso(six)} ${six.toISOString().slice(11, 16)}`;
      const start = c.fr.fmtDate(startS), end = c.fr.fmtDate(`${now.date} ${now.time}`);
      const latest = await pmap(vehicles.slice(0, MAX_SENSOR_VEHICLES), 8, async (v) => {
        let pts = []; try { pts = (await c.fr.call('get_vehicle_location_history_by_id', { vehicle_id: v.vehicle_id, from_date: start, to_date: end })) || []; } catch { pts = []; }
        return pts.length ? { ...v, ...pts[pts.length - 1] } : null;
      });
      rows = flatten(latest.filter(Boolean));
    }
    const active = TEMP_COLS.filter((x) => rows.some((r) => Math.abs(num0(r[x])) > 0));
    if (!rows.length || !active.length) { c.summary = ['No temperature sensor readings in the last 6 hours for these vehicles.']; return []; }
    rows = rows.filter((r) => active.some((x) => Math.abs(num0(r[x])) > 0));
    const cols = ['vehicle_no', ...active, ...['engine_temp', 'battery_voltage', 'time_stamp'].filter((x) => x in rows[0])];
    const lines = [`${rows.length} vehicle(s) with temperature readings`];
    for (const x of active) {
      const v = rows.filter((r) => num0(r[x]) !== 0);
      if (!v.length) continue;
      const vals = v.map((r) => num0(r[x])); const hi = v[vals.indexOf(Math.max(...vals))].vehicle_no;
      lines.push(`${pretty(x)}: ${vals.length === 1 ? `${vals[0].toFixed(1)} °C` : `${Math.min(...vals).toFixed(1)} to ${Math.max(...vals).toFixed(1)} °C (highest: ${hi})`}`);
    }
    if (vehicles.length > MAX_SENSOR_VEHICLES && !liveCols.length) lines.push(`Checked the first ${MAX_SENSOR_VEHICLES} vehicles. Pick one vehicle to check others.`);
    c.summary = lines; c.cols = cols;
    return rows;
  },
  async duty(c) {
    const all = [];
    for (const [code, label] of [[1, 'On duty'], [0, 'Free'], [2, 'Off duty']]) {
      let rows = []; try { rows = (await c.fr.call('get_drivers_by_workstatus', { work_status: code })) || []; } catch { rows = []; }
      for (const r of rows) all.push({ ...r, work_status: label });
    }
    const rows = flatten(all);
    if (!rows.length) { c.summary = ['No driver duty information returned.']; return []; }
    c.summary = [`${rows.length} drivers`, valueCounts(rows, 'work_status').map(([k, v]) => `${k}: ${v}`).join(', ')];
    c.cols = ['name', 'work_status', 'code', 'mobile_no', 'group_name'].filter((x) => x in rows[0]);
    return sortBy(rows, 'work_status', false);
  },
  async driver_now(c) {
    const [did, name] = await c.fr.resolveDriver(c.driver);
    const d = (await c.fr.call('get_driver_current_location', { driver_id: did })) || {};
    const lines = [name];
    if (d.current_location) lines.push(`Location: ${d.current_location}`);
    if (d.current_lat && d.current_lng) { lines.push(`Coordinates: ${d.current_lat}, ${d.current_lng}`); c.link = { url: `https://www.google.com/maps?q=${d.current_lat},${d.current_lng}`, label: 'Open in Maps' }; }
    if (lines.length === 1) lines.push('No current location available (the driver app may be offline).');
    c.summary = lines;
    return [];
  },
  // ---------------- school transport
  async c_trips(c) {
    const rows = await commute.tripsRows(c.fr, c.dates.from_date, c.dates.to_date, c.item.status);
    if (!rows.length) { c.summary = ['No school trips found for this selection.']; return []; }
    const lines = [`${rows.length} trip(s)`];
    for (const [col, word] of [['status', 'status'], ['trip_type', 'type']]) {
      const vc = valueCounts(rows, col);
      if (vc.length > 1 || (vc.length && !c.item.status)) lines.push(`By ${word}: ${vc.map(([k, v]) => `${k} ${v}`).join(', ')}`);
    }
    lines.push(`Vehicles used: ${nunique(rows, 'vehicle_no')}, drivers: ${nunique(rows, 'driver_name')}`);
    c.summary = lines; c.cols = ['date', 'scheduled_time', 'trip', 'trip_type', 'status', 'vehicle_no', 'driver_name', 'stop_count'];
    return rows;
  },
  async c_routes(c) {
    const rows = await commute.routesRows(c.fr);
    if (!rows.length) { c.summary = ['No routes set up.']; return []; }
    const busiest = sortBy(rows, 'student_count', true)[0];
    c.summary = [`${rows.length} route(s)`, `Students allocated: ${rows.reduce((a, r) => a + r.student_count, 0).toLocaleString('en-US')}`, `Busiest route: ${busiest.route} (${busiest.student_count} students)`];
    const empty = rows.filter((r) => r.student_count === 0).length; if (empty) c.summary.push(`Routes with no students: ${empty}`);
    c.cols = ['route', 'trip_type', 'vehicle_no', 'driver_name', 'student_count', 'stop_count', 'stops'];
    return rows;
  },
  async c_route_students(c) {
    const rows = await commute.routeStudentsRows(c.fr);
    if (!rows.length) { c.summary = ['No students are allocated to routes.']; return []; }
    c.summary = [`${rows.length.toLocaleString('en-US')} student allocation(s) on ${nunique(rows, 'route')} route(s)`, `Stops used: ${nunique(rows, 'stop_name')}`];
    return rows;
  },
  async c_student_transport(c) {
    const [st, rows] = await commute.studentTransport(c.fr, c.student);
    const lines = [`${st.full_name} (${st.student_no}), ${st.school_name || 'school not set'}`, `Status: ${st.status_name}`];
    if (!rows.length) lines.push('Not assigned to any route.');
    for (const r of rows) lines.push(`${r.trip_type}: route ${r.route}, bus ${r.vehicle_no || '?'}, driver ${r.driver_name || '?'}, stop ${r.student_stop || '?'}`);
    if (st.parent_name) lines.push(`Parent: ${String(st.parent_name).trim()} ${st.parent_contact_no || ''}`.trim());
    c.summary = lines;
    return rows;
  },
  async c_boarding(c) {
    const rows = await commute.boardingRows(c.fr, c.dates.from_date, c.dates.to_date, c.student, c.school);
    if (!rows.length) { c.summary = ['No boarding events for this selection.']; return []; }
    const lines = [`${rows.length.toLocaleString('en-US')} event(s)`, `By event: ${counts(rows, 'event')}`];
    if ('student_name' in rows[0] && !c.student) lines.push(`Students: ${nunique(rows, 'student_name')}, vehicles: ${nunique(rows, 'vehicle_name')}`);
    c.summary = lines; c.cols = ['report_on', 'event', 'student_name', 'student_no', 'vehicle_name', 'actual_location', 'expected_location'];
    return rows;
  },
  async c_students(c) {
    const status = c.item.status;
    let rows = await commute.studentsRows(c.fr, { school: c.school, status: typeof status === 'number' ? status : null });
    if (Array.isArray(status)) rows = rows.filter((r) => status.includes(r.student_status));
    if (!rows.length) { c.summary = ['No students for this selection.']; return []; }
    const lines = [`${rows.length.toLocaleString('en-US')} student(s)`];
    if (nunique(rows, 'status_name') > 1) lines.push(`By status: ${counts(rows, 'status_name')}`);
    if (!c.school && nunique(rows, 'school_name') > 1) lines.push(`By school: ${counts(rows, 'school_name', 8)}`);
    c.summary = lines; c.cols = ['student_no', 'full_name', 'school_name', 'class_name', 'division_name', 'status_name', 'parent_name', 'parent_contact_no', 'neighborhood'];
    return rows;
  },
  async c_list(c) {
    const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (await commute.simpleList(c.fr, c.item.endpoint)).map((r) => {
      if ('title' in r) r.title = { 0: '', 1: 'Mr', 2: 'Miss', 3: 'Mrs' }[r.title] ?? '';
      if ('week_off_list' in r) r.week_off_list = (r.week_off_list || []).filter((d) => d >= 0 && d < 7).map((d) => DAYS[d]).join(', ');
      return r;
    });
  },
  async c_requests(c) {
    const rows = await commute.requestsRows(c.fr, c.dates.from_date, c.dates.to_date, c.item.types);
    if (!rows.length) { c.summary = ['No requests for this period.']; return []; }
    c.summary = [`${rows.length} request(s)`, `By type: ${counts(rows, 'request_type')}`];
    return rows;
  },
  async c_buses_live(c) {
    const buses = await busNames(c);
    const sched = await commute.schedules(c.fr);
    const routes = {}; for (const s of sched) (routes[String(s.vehicle_no)] ||= []).push(String(s.name));
    const rows = (await c.tool('list_vehicles')).filter((v) => buses.has(String(v.vehicle_no))).map((v) => ({ ...v, routes: (routes[String(v.vehicle_no)] || []).join(', ') }));
    const moving = rows.filter((r) => num0(r.speed) > 0).length;
    c.summary = [`${rows.length} school bus(es)`, `Moving now: ${moving}, stopped: ${rows.length - moving}`];
    c.cols = ['vehicle_no', 'routes', 'speed', 'is_engine_on', 'driver', 'time_stamp'].filter((x) => rows.length && x in rows[0]);
    return rows;
  },
  async c_bus_alerts(c) {
    const buses = await busNames(c);
    let rows = await c.tool('get_alerts', { alert_types: c.item.types, ...c.dates });
    const col = rows.length && 'vehicle_name' in rows[0] ? 'vehicle_name' : 'vehicle_no';
    rows = rows.filter((r) => buses.has(String(r[col]))).map((r) => ({ ...r, alert_name: ALERT_LABELS[r.alert_name] || r.alert_name }));
    if (!rows.length) { c.summary = ['No alerts for school buses in this period.']; return []; }
    const top = valueCounts(rows, col)[0];
    c.summary = [`${rows.length} alert(s) on ${nunique(rows, col)} school bus(es)`, `By type: ${counts(rows, 'alert_name')}`, `Most alerts: ${top[0]} (${top[1]})`];
    return rows;
  },
  async c_bus_performance(c) {
    const buses = await busNames(c);
    const rows = (await c.tool('get_vehicle_report', { report: 'performance_summary', ...c.dates })).filter((r) => buses.has(String(r.vehicle_name)));
    if (!rows.length) c.summary = ['No data for school buses in this period.'];
    return rows;
  },
  async c_not_boarded(c) {
    const allocated = await commute.routeStudentsRows(c.fr);
    if (!allocated.length) { c.summary = ['No students are allocated to routes.']; return []; }
    const pickups = allocated.filter((r) => ['Pickup', 'Pickup & drop-off'].includes(r.trip_type));
    const pool = pickups.length ? pickups : allocated;
    const events = await commute.boardingRows(c.fr, c.dates.from_date, c.dates.to_date);
    const boarded = new Set(events.filter((e) => e.event === 'Boarded').map((e) => String(e.student_no ?? '').trim()));
    const seen = new Set();
    const missing = pool.filter((r) => { const k = String(r.student_no ?? '').trim(); if (boarded.has(k) || seen.has(k)) return false; seen.add(k); return true; });
    c.summary = [`${missing.length} of ${nunique(pool, 'student_no')} allocated students have no boarding record`, 'Students may be absent, on leave, or travelled another way. Check parent requests for leave.'];
    if (missing.length) c.summary.push(`Most on route: ${counts(missing, 'route', 5)}`);
    c.cols = ['student_name', 'student_no', 'route', 'stop_name', 'vehicle_no', 'driver_name'];
    return missing;
  },
  async c_wrong_stop(c) {
    let rows = await commute.boardingRows(c.fr, c.dates.from_date, c.dates.to_date);
    if (!rows.length || !('actual_location' in rows[0]) || !('expected_location' in rows[0])) { c.summary = ['No boarding events in this period.']; return []; }
    const coords = ['actual_latitude', 'actual_longitude', 'expected_latitude', 'expected_longitude'];
    let diff; const hasCoords = coords.every((x) => x in rows[0]);
    if (hasCoords) {
      rows = rows.map((r) => {
        const [la1, lo1, la2, lo2] = coords.map((x) => num(r[x]) * Math.PI / 180);
        const a = Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2;
        const m = 2 * 6371000 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, a))));
        return { ...r, distance_from_stop_m: Number.isNaN(m) ? null : Math.round(m) };
      });
      diff = rows.filter((r) => (r.distance_from_stop_m !== null ? r.distance_from_stop_m > WRONG_STOP_METRES : commute.cnorm(r.actual_location) !== commute.cnorm(r.expected_location)));
    } else diff = rows.filter((r) => commute.cnorm(r.actual_location) !== commute.cnorm(r.expected_location));
    c.summary = [hasCoords ? `${diff.length} of ${rows.length} boarding events were more than ${WRONG_STOP_METRES} m from the expected stop` : `${diff.length} of ${rows.length} boarding events were away from the expected stop`];
    if (diff.length) c.summary.push(`Students: ${valueCounts(diff.map((r) => ({ s: String(r.student_name ?? '').trim() })), 's').slice(0, 5).map(([k]) => k).join(', ')}`);
    c.cols = ['report_on', 'event', 'student_name', 'vehicle_name', 'expected_location', 'actual_location', 'distance_from_stop_m'];
    return diff;
  },
  async c_no_route(c) {
    const st = await commute.studentsRows(c.fr);
    if (!st.length) { c.summary = ['No students found.']; return []; }
    const active = st.filter((r) => [0, 2].includes(r.student_status));
    const onRoute = new Set((await commute.routeStudentsRows(c.fr)).map((r) => String(r.student_no ?? '').trim()));
    const rows = active.filter((r) => !onRoute.has(String(r.student_no ?? '').trim()));
    c.summary = [`${rows.length} active student(s) are not on any route`];
    if (rows.length) c.summary.push(`By school: ${counts(rows, 'school_name', 8)}`);
    c.cols = ['student_no', 'full_name', 'school_name', 'class_name', 'status_name', 'neighborhood', 'parent_name', 'parent_contact_no'];
    return rows;
  },
};

async function busNames(c) {
  const buses = new Set((await commute.schedules(c.fr)).map((s) => s.vehicle_no).filter(Boolean).map(String));
  if (!buses.size) throw new GuidedError('No school buses are assigned to routes yet.');
  return buses;
}

// ---------------------------------------------------------------- summaries
export function summarize(rows, category) {
  if (!rows.length) return ['No records for this selection.'];
  const lines = [`${rows.length.toLocaleString('en-US')} record${rows.length !== 1 ? 's' : ''}`];
  const cols = columns(rows);
  for (const col of cols) {
    if (lines.length >= 7) break;
    if (HIDE.test(col) || !SUMCOL.test(col) || NOSUM.test(col)) continue;
    const ns = rows.map((r) => num(r[col])).filter((n) => !Number.isNaN(n));
    if (!ns.length) continue;
    const total = ns.reduce((a, b) => a + b, 0);
    const base = col.endsWith('_hours') && cols.includes(col.slice(0, -6)) ? col.slice(0, -6) : null;
    let label = pretty(base || col).toLowerCase(); if (base && !label.includes('hour')) label += ' (hours)';
    lines.push(`Total ${label}: ${total % 1 ? total.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : total.toLocaleString('en-US')}`);
  }
  for (const col of GROUPCOLS) {
    if (!cols.includes(col)) continue;
    const u = nunique(rows, col);
    if (u <= 10 && (u > 1 || ['alerts', 'deliveries', 'tasks', 'fuel', 'sensors'].includes(category))) lines.push(`By ${pretty(col).toLowerCase()}: ${counts(rows, col)}`);
  }
  if (cols.includes('is_engine_on')) { const on = rows.filter((r) => ['true', '1'].includes(String(r.is_engine_on).toLowerCase())).length; lines.push(`Engine on: ${on}, off: ${rows.length - on}`); }
  return lines;
}

const NICE = {
  is_engine_on: 'Engine on', is_door_open: 'Door open', is_ac_on: 'AC on', is_seat_belt_on: 'Seat belt on', re_fill: 'Refill', vehicle_no: 'Vehicle', vehicle_name: 'Vehicle',
  driver_name: 'Driver', km_per_litre: 'Km per litre', litres_per_100km: 'Litres per 100 km', time_stamp: 'Time', over_speed_event_count: 'Overspeed events',
  rash_driving_event_count: 'Harsh driving events', violation_counts: 'Violations', full_name: 'Student', status_name: 'Status', school_name: 'School', class_name: 'Class',
  division_name: 'Division', parent_contact_no: 'Parent phone', report_on: 'Time', student_no: 'Student no',
};
export function pretty(col) {
  col = col.replace('_hours_hours', '_hours');
  if (NICE[col]) return NICE[col];
  const m = col.match(/temperature_sensor(\d)/); if (m) return `Temperature sensor ${m[1]}`;
  const s = col.replace(/_/g, ' ').trim(); return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
function cellText(v) {
  if (isBlank(v)) return '';
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toFixed(2);
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  if (typeof v === 'object') v = Array.isArray(v) ? v.join(', ') : JSON.stringify(v);
  const s = String(v); const m = s.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
  if (m) return `${m[1]} ${m[2]}`;
  return s.length <= 60 ? s : s.slice(0, 57) + '…';
}
