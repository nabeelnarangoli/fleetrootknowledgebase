// School transport (Fleetroot Commute API): schools, students, routes, trips, boarding events, requests.
// Shared by the button menu (guided.mjs) and the AI tools (tools.mjs). Read-only.
import { FleetrootError } from './fleetroot.mjs';
import { flatten } from './table.mjs';

export const TRIP_STATUS = { 1: 'Running', 2: 'Scheduled', 3: 'Completed', 4: 'Cancelled' };
export const TRIP_STATUS_IDS = { running: 1, scheduled: 2, completed: 3, cancelled: 4 };
export const TRIP_TYPE = { 1: 'Pickup', 2: 'Drop-off', 3: 'Pickup & drop-off' };
export const STUDENT_STATUS = { 0: 'Active', 1: 'Pending', 2: 'Approved', 3: 'Rejected', 4: 'Promotion', 5: 'Passed out', 6: 'Left', 7: 'Inactive' };
export const STUDENT_STATUS_IDS = Object.fromEntries(Object.entries(STUDENT_STATUS).map(([k, v]) => [v.toLowerCase().replace(/ /g, '_'), +k]));
export const REQUEST_TYPES = { new_registration: 201, id_card_request: 202, leave_request: 203, change_location_request: 204, incident_report: 205 };
export const REQUEST_LABELS = { new_registration: 'New registrations', id_card_request: 'ID card requests', leave_request: 'Leave requests', change_location_request: 'Change of location requests', incident_report: 'Incident reports' };
export const MAX_TRIP_DAYS = 7;

// Personal details of children and parents that the AI never receives (the menu's Excel exports keep them).
const SENSITIVE = /date_of_birth|contact_no|email|telephone|_address|address_l|neighborhood|rfid|disability|balance_amount|allocated_poi|_lat$|_lng$|latitude|longitude|approved_by/i;
export const cnorm = (s) => String(s ?? '').replace(/[\s\-_()]/g, '').toLowerCase();

export const schools = (fr) => fr.cached('schools', async () => (await fr.call('get_all_schools/Get')) || [], 600000);
export async function hasCommute(fr) { try { return (await schools(fr)).length > 0; } catch { return false; } }
export const students = (fr) => fr.cached('students', async () => {
  const rows = (await fr.call('get_all_students/Get')) || [];
  for (const r of rows) { r.status_name = STUDENT_STATUS[r.student_status] ?? r.student_status; r.full_name = String(r.full_name || '').replace(/\s+/g, ' ').trim(); }
  return rows;
}, 300000);
export const studentLabel = (s) => `${s.full_name || s.first_name} (${s.student_no})`;
export const schedules = (fr) => fr.cached('trip_schedules', async () => (await fr.call('get_all_trip_schedule')) || [], 300000);

export async function resolveSchool(fr, ref) {
  const target = cnorm(ref); const items = await schools(fr);
  const exact = items.filter((s) => [cnorm(s.name), cnorm(s.code)].includes(target));
  const matches = exact.length ? exact : items.filter((s) => cnorm(s.name).includes(target));
  if (!matches.length) throw new FleetrootError(`No school found matching '${ref}'.`);
  if (matches.length > 1) throw new FleetrootError(`'${ref}' matches several schools: ${matches.slice(0, 8).map((s) => s.name).join(', ')}.`);
  return matches[0];
}

export async function resolveStudent(fr, ref) {
  ref = String(ref).trim();
  const items = await students(fr);
  const m = ref.match(/\(([^()]+)\)\s*$/); // "Name (No)" from the menu picker
  if (m) {
    const hit = items.filter((s) => cnorm(s.student_no) === cnorm(m[1]));
    if (hit.length === 1) return hit[0];
    ref = ref.slice(0, m.index).trim();
  }
  const target = cnorm(ref);
  const exact = items.filter((s) => [cnorm(s.student_no), cnorm(s.full_name), cnorm(`${s.first_name}${s.last_name}`)].includes(target));
  const matches = exact.length ? exact : items.filter((s) => target && cnorm(s.full_name).includes(target));
  if (!matches.length) throw new FleetrootError(`No student found matching '${ref}'.`);
  if (matches.length > 1) throw new FleetrootError(`'${ref}' matches several students: ${matches.slice(0, 8).map(studentLabel).join(', ')}. Please be more specific.`);
  return matches[0];
}

async function schoolIdFor(fr, st) {
  if (st.school_id) return st.school_id;
  const name = cnorm(st.school_name);
  return (await schools(fr)).find((s) => cnorm(s.name) === name)?.school_id || null;
}

const FIRST_STUDENT = ['student_no', 'full_name', 'school_name', 'class_name', 'division_name', 'status_name', 'parent_name', 'parent_contact_no', 'city', 'neighborhood', 'pickup_address', 'drop_off_address'];
const order = (rows, first) => rows.map((r) => { const o = {}; for (const c of first) if (c in r) o[c] = r[c]; for (const [k, v] of Object.entries(r)) if (!(k in o)) o[k] = v; return o; });

export async function studentsRows(fr, { school, status } = {}) {
  let rows = flatten(await students(fr));
  if (school) { const sch = await resolveSchool(fr, school); rows = rows.filter((r) => cnorm(r.school_name) === cnorm(sch.name)); }
  if (status !== undefined && status !== null) rows = rows.filter((r) => r.student_status === status);
  return order(rows, FIRST_STUDENT);
}

const stopsText = (stops) => (stops || []).map((s) => s.stop_name).filter(Boolean).join(' → ');

export async function routesRows(fr) {
  return (await schedules(fr)).map((s) => ({
    route: s.name, vehicle_no: s.vehicle_no, driver_name: s.driver_name, trip_type: TRIP_TYPE[s.trip_type] ?? s.trip_type,
    stop_count: (s.trip_stoppages || []).length, student_count: (s.student_allocation || []).length, stops: stopsText(s.trip_stoppages), trip_schedule_id: s.trip_schedule_id,
  }));
}

export async function routeStudentsRows(fr) {
  const rows = [];
  for (const s of await schedules(fr)) for (const a of s.student_allocation || []) {
    rows.push({ route: s.name, vehicle_no: s.vehicle_no, driver_name: s.driver_name, trip_type: TRIP_TYPE[s.trip_type] ?? s.trip_type, student_name: a.student_name, student_no: a.student_no, stop_name: a.stop_name });
  }
  return rows;
}

export async function studentTransport(fr, ref) {
  const st = await resolveStudent(fr, ref);
  let data = (await fr.call('get_trip_schedule_by_student_id', { school_id: await schoolIdFor(fr, st), student_id: st.student_id })) || [];
  if (!Array.isArray(data)) data = [data];
  const rows = data.map((s) => {
    const mine = (s.student_allocation || []).filter((a) => a.student_id === st.student_id);
    return { route: s.name, trip_type: TRIP_TYPE[s.trip_type] ?? s.trip_type, vehicle_no: s.vehicle_no, driver_name: s.driver_name, student_stop: mine[0]?.stop_name ?? null, all_stops: stopsText(s.trip_stoppages) };
  });
  return [st, rows];
}

const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a, b) => Math.round((new Date(b.slice(0, 10) + 'T00:00:00Z') - new Date(a.slice(0, 10) + 'T00:00:00Z')) / 864e5);

export async function tripsRows(fr, fromDate, toDate, status) {
  const start = fromDate.slice(0, 10), end = toDate.slice(0, 10);
  if (daysBetween(start, end) >= MAX_TRIP_DAYS) throw new FleetrootError(`Please choose ${MAX_TRIP_DAYS} days or fewer for school trips.`);
  const code = status ? TRIP_STATUS_IDS[status] : null;
  const rows = [];
  for (let day = start; day <= end; day = addDays(day, 1)) {
    for (const t of (await fr.call('get_all_trip', { trip_on: fr.fmtDate(day), trip_status: code })) || []) {
      rows.push({ date: day, trip: t.name, status: TRIP_STATUS[t.trip_status] ?? (code ? TRIP_STATUS[code] : ''), trip_type: TRIP_TYPE[t.trip_type] ?? t.trip_type, scheduled_time: t.trip_on, vehicle_no: t.vehicle_no, driver_name: t.driver_name, stop_count: (t.trip_stoppages || []).length, stops: stopsText(t.trip_stoppages), trip_id: t.trip_id });
    }
  }
  return rows;
}

const event = (d) => { d = String(d || '').toLowerCase(); return d.includes('offboard') ? 'Got off' : d.includes('onboard') ? 'Boarded' : 'Other'; };

export async function boardingRows(fr, fromDate, toDate, student, school) {
  const args = { from_date: fr.fmtDate(fromDate), to_date: fr.fmtDate(toDate, true) };
  if (student) args.student_id = (await resolveStudent(fr, student)).student_id;
  if (school) args.school_id = (await resolveSchool(fr, school)).school_id;
  const rows = flatten((await fr.call('get_transport_alerts', args)) || []);
  for (const r of rows) r.event = event(r.description);
  return order(rows, ['report_on', 'event', 'student_name', 'student_no', 'vehicle_name', 'actual_location', 'expected_location', 'description']);
}

export async function requestsRows(fr, fromDate, toDate, types) {
  const rows = [];
  for (const t of types) {
    for (const r of (await fr.call('get_alerts', { from_date: fr.fmtDate(fromDate), to_date: fr.fmtDate(toDate, true), alert_type: REQUEST_TYPES[t] })) || []) rows.push({ ...r, request_type: REQUEST_LABELS[t] });
  }
  return flatten(rows);
}

export const simpleList = async (fr, endpoint) => flatten((await fr.call(endpoint)) || []);
// remove children's and parents' personal details before data goes to the AI
export const redact = (rows) => rows.map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => !SENSITIVE.test(k))));
