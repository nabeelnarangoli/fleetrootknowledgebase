// A pretend Fleetroot API with sample data, for the preview and tests. Same request/response shape as the real API.
// Use: new FleetrootClient({ apiKey: 'demo', fetchImpl: mockFetch })
const VEH = ['D 89862', 'A 90976', 'K 21458', 'J 77310', 'B 50123', 'C 66012', 'F 31877', 'H 45291', 'L 11804', 'M 90233', 'P 52617', 'S 30458'];
const DRV = ['Ahmed Saleem', 'Munir Khan', 'Rafeeq P', 'Joseph Mathew', 'Imran Ali', 'Santosh Kumar', 'Bilal Haider', 'Faisal Noor'];
const PLACES = ['Al Quoz Industrial 3, Dubai', 'Jebel Ali Free Zone, Dubai', 'Business Bay, Dubai', 'Al Nahda, Sharjah', 'Deira, Dubai', 'Dubai Silicon Oasis', 'Al Barsha 1, Dubai', 'Mussafah, Abu Dhabi', 'Dubai Investment Park', 'Al Qusais, Dubai', 'Ras Al Khor, Dubai', 'Dubai Marina'];
const SCHOOLS = [{ school_id: 'sch-1', name: 'Al Noor International School', code: 'ANIS' }, { school_id: 'sch-2', name: 'Green Valley Academy', code: 'GVA' }];
const FIRST = ['Aisha', 'Omar', 'Layla', 'Yusuf', 'Mariam', 'Zayd', 'Hana', 'Adam', 'Noor', 'Ibrahim', 'Sara', 'Ali', 'Fatima', 'Hamza', 'Reem', 'Khalid', 'Dana', 'Tariq', 'Lina', 'Sami'];
const LAST = ['Rahman', 'Haddad', 'Nasser', 'Qureshi', 'Farouk', 'Saleh'];

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const hrs = (h) => { const H = Math.floor(h), m = Math.round((h - H) * 60); return `${H} hr(s) ${m} min(s)`; };
const day = (s) => String(s || '').slice(0, 10);
const days = (f, t) => { const out = []; let d = new Date(day(f) + 'T00:00:00Z'); const e = new Date(day(t) + 'T00:00:00Z'); while (d <= e && out.length < 92) { out.push(d.toISOString().slice(0, 10)); d = new Date(d.getTime() + 864e5); } return out; };
const tz = '+04:00';
const at = (d, h, m = 0) => `${d}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00${tz}`;

const vehicles = VEH.map((no, i) => {
  const status = [1, 1, 1, 2, 3, 3, 1, 4, 3, 1, 2, 3][i];
  return {
    vehicle_id: `veh-${i + 1}`, vehicle_no: no, vehicle_model_name: pick(['Toyota Hiace', 'Isuzu NPR', 'Nissan Urvan', 'Mitsubishi Canter']), vehicle_status: status,
    time_stamp: `2026-12-15 ${String(8 + (i % 9)).padStart(2, '0')}:${String(i * 4).padStart(2, '0')}:00`, latitude: 25.05 + rnd() * 0.25, longitude: 55.1 + rnd() * 0.35,
    speed: status === 1 ? int(25, 95) : 0, is_engine_on: status === 1 || status === 2, odometer: int(20000, 180000), group_name: i < 6 ? 'UAE-EAST-GROUP' : 'UAE-WEST-GROUP',
    driver: DRV[i % DRV.length], driver_id: `drv-${(i % DRV.length) + 1}`, fuel_level: i % 4 === 3 ? -1 : int(12, 70), total_fuel_today: int(5, 40),
    is_door_open: i % 3 === 0 ? 1 : 0, is_ac_on: status === 1 ? 1 : 0, is_seat_belt_on: status === 1 ? 1 : 0, location_name: { location_name0: PLACES[i] },
    temperature_sensor1: i < 3 ? +(3 + rnd() * 3).toFixed(1) : 0, engine_temp: int(70, 95), battery_voltage: +(12 + rnd() * 1.6).toFixed(1),
    trip_count: int(0, 9), alert_count: int(0, 6), last_active_time: `2026-12-15 0${int(6, 9)}:10:00`,
  };
});
const drivers = DRV.map((name, i) => ({ driver_id: `drv-${i + 1}`, name, code: `D${100 + i}`, mobile_no: `+97150${String(1000000 + i * 1371).slice(0, 7)}`, group_name: i < 4 ? 'Dubai team' : 'Sharjah team', work_status: i % 3 }));
const students = Array.from({ length: 24 }, (_, i) => ({
  student_id: `stu-${i + 1}`, student_no: `S${2400 + i}`, first_name: FIRST[i % 20], last_name: LAST[i % 6], full_name: `${FIRST[i % 20]} ${LAST[i % 6]}`,
  school_id: SCHOOLS[i % 2].school_id, school_name: SCHOOLS[i % 2].name, class_name: `Grade ${1 + (i % 8)}`, division_name: 'ABC'[i % 3],
  student_status: i === 22 ? 1 : i === 23 ? 6 : 0, parent_name: `${pick(['Mr', 'Mrs'])} ${LAST[i % 6]}`, parent_contact_no: `+97155${String(2000000 + i * 913).slice(0, 7)}`, neighborhood: pick(['Al Barsha', 'JVC', 'Mirdif', 'Al Nahda']),
}));
const STOPS = [['Al Barsha Park', 'Mall of the Emirates', 'School gate'], ['JVC Circle', 'Arjan', 'School gate'], ['Mirdif City Centre', 'Uptown Mirdif', 'School gate']];
const schedules = [0, 1, 2].map((k) => ({
  trip_schedule_id: `ts-${k + 1}`, name: `Route ${k + 1}`, vehicle_no: VEH[k + 9], driver_name: DRV[k + 4], trip_type: k === 2 ? 2 : 1,
  trip_stoppages: STOPS[k].map((s) => ({ stop_name: s })),
  student_allocation: students.filter((_, i) => i % 3 === k && i < 22 && i !== 17).map((s, j) => ({ student_id: s.student_id, student_name: s.full_name, student_no: s.student_no, stop_name: STOPS[k][j % 2] })),
}));

function perfRows(f, t, vehicleId, daily) {
  const list = vehicleId ? vehicles.filter((v) => v.vehicle_id === vehicleId) : vehicles;
  const out = [];
  for (const v of list) {
    const ds = daily ? days(f, t) : [null]; const n = days(f, t).length;
    for (const d of ds) {
      const k = daily ? 1 : n; const idle = v.vehicle_no === 'F 31877' ? 0 : rnd() * 2 * k; const dist = v.vehicle_status === 4 ? 0 : +(40 + rnd() * 160) * k;
      out.push({ report_on: d ? at(d, 0) : undefined, vehicle_id: v.vehicle_id, vehicle_name: v.vehicle_no, driver_name: v.driver, distance: +dist.toFixed(1), trips: int(1, 8) * k,
        engine_hours: hrs((dist / 35) + idle), idle_hours: hrs(idle), moving_hours: hrs(dist / 38), over_speed_event_count: int(0, 3) * (daily ? 1 : Math.min(k, 4)),
        rash_driving_event_count: int(0, 2), fuel_used: v.fuel_level > 0 ? +(dist / (7 + rnd() * 4)).toFixed(1) : 0 });
    }
  }
  return out;
}

const ALERT_DESC = { 7: 'Overspeed: 112 km/h in 100 zone', 12: 'Harsh braking detected', 4: 'Idling more than 15 minutes', 3: 'GPS disconnected', 15: 'Exited geofence Dubai', 11: 'Entered POI Jebel Ali warehouse', 1: 'Continuous driving 4 hours', 10: 'Fuel level low', 13: 'Fuel drain 18 L' };

function handle(ep, b) {
  const f = b.from_date, t = b.to_date;
  switch (ep) {
    case 'get_all_vehicles': return b.status ? vehicles.filter((v) => v.vehicle_status === b.status) : vehicles;
    case 'get_vehicle_by_id': return vehicles.find((v) => v.vehicle_id === b.vehicle_id) || null;
    case 'get_all_drivers': return drivers;
    case 'get_drivers_by_workstatus': return drivers.filter((d) => d.work_status === b.work_status);
    case 'get_driver_current_location': { const i = drivers.findIndex((d) => d.driver_id === b.driver_id); return { current_location: PLACES[i] || PLACES[0], current_lat: 25.1 + i / 100, current_lng: 55.2 + i / 100 }; }
    case 'get_asset_performance_summary_report': return perfRows(f, t, b.vehicle_id, false);
    case 'get_asset_daily_performance_report': return perfRows(f, t, b.vehicle_id, true);
    case 'get_trips_report': return perfRows(f, t, b.vehicle_id, true).flatMap((r) => Array.from({ length: 2 }, (_, j) => ({ vehicle_name: r.vehicle_name, driver_name: r.driver_name, start_on: r.report_on.replace('T00', `T${8 + j * 5}`), end_on: r.report_on.replace('T00', `T${10 + j * 5}`), distance: +(r.distance / 2).toFixed(1), start_location: pick(PLACES), end_location: pick(PLACES), fuel_consumption: +(r.fuel_used / 2).toFixed(1), fuel_wastage: 0.3, re_fill: j === 1 && rnd() > 0.7 ? int(20, 60) : 0, trip_start_fuel: int(20, 60), trip_end_fuel: int(10, 40) })));
    case 'get_stoppage_report': case 'get_idling_report': case 'get_ignition_status_report': case 'get_speed_violation_report': case 'get_incident_report': case 'get_poi_visit_report': case 'get_poi_to_poi_report':
      return perfRows(f, t, b.vehicle_id, true).slice(0, 30).map((r) => ({ vehicle_name: r.vehicle_name, driver_name: r.driver_name, start_on: r.report_on.replace('T00', 'T11'), end_on: r.report_on.replace('T00', 'T11:2'), duration: hrs(rnd() * 1.5), location: pick(PLACES), ...(ep.includes('speed') ? { max_speed: int(101, 135), speed_limit: 100 } : {}) }));
    case 'get_vehicle_location_history_by_id': { const v = vehicles.find((x) => x.vehicle_id === b.vehicle_id) || vehicles[0]; return Array.from({ length: 48 }, (_, i) => ({ time_stamp: `${day(f)} ${String(6 + Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}:00`, speed: i % 7 ? int(0, 90) : 0, is_engine_on: true, location_name: pick(PLACES), latitude: v.latitude + i / 1000, longitude: v.longitude + i / 1000, odometer: v.odometer + i * 1.3, fuel_level: v.fuel_level > 0 ? Math.max(5, 70 - i + (i === 30 ? 35 : 0)) : 0, temperature_sensor1: v.temperature_sensor1 ? +(3 + Math.sin(i / 5) * 2).toFixed(1) : 0, driver: v.driver })); }
    case 'get_alerts': {
      if (b.alert_type >= 200) return students.slice(0, 3).map((s, i) => ({ student_name: s.full_name, student_no: s.student_no, report_on: at(day(f), 9 + i), description: 'Request from parent app' }));
      const list = b.vehicle_id ? vehicles.filter((v) => v.vehicle_id === b.vehicle_id) : vehicles;
      if (![7, 12, 4, 3, 15, 11, 1, 10, 13].includes(b.alert_type)) return [];
      return days(f, t).flatMap((d) => list.filter(() => rnd() > 0.72).map((v) => ({ vehicle_name: v.vehicle_no, driver_name: v.driver, report_on: at(d, int(7, 19), int(0, 59)), description: ALERT_DESC[b.alert_type], location: pick(PLACES), speed: b.alert_type === 7 ? int(101, 130) : v.speed })));
    }
    case 'get_tracking_link': return { vehicle_tracking_link: `https://track.fleetroot.com/share/demo-${b.vehicle_id}` };
    case 'get_driver_usage_summary_report': return drivers.map((d) => ({ driver_name: d.name, km_driven: +(100 + rnd() * 900).toFixed(1), trip_count: int(5, 60), idle_time: hrs(rnd() * 6), over_speed_time: hrs(rnd() * 1.2), violation_counts: int(0, 9) }));
    case 'get_driver_usage_report': return drivers.flatMap((d) => days(f, t).slice(0, 7).map((x) => ({ driver_name: d.name, vehicle_name: pick(VEH), start_on: at(x, 8), end_on: at(x, 17), km_driven: +(40 + rnd() * 150).toFixed(1), idle_time: hrs(rnd()), running_time: hrs(5 + rnd() * 3), over_speed_time: hrs(rnd() * 0.3) })));
    case 'get_driver_performance_summary_report': return drivers.map((d) => ({ driver_name: d.name, assigned_tasks: int(10, 40), completed: int(8, 35), on_time_task: int(6, 30), delayed_task: int(0, 5), distance_travelled: +(rnd() * 600).toFixed(1) }));
    case 'get_tasks': {
      const st = Array.isArray(b.status) ? b.status : [0, 1, 2, 3, 4, 5, 6, 8, 9, 10];
      return days(f, t).slice(0, 7).flatMap((d) => [0, 1, 1, 2, 3, 3, 3, 9, 5, 10].map((s, i) => ({ task_id: `t-${d}-${i}`, name: `TASK ${d.slice(5).replace('-', '')}-${i + 1}`, task_on: at(d, 8 + i), task_status: s, route_points: [{ address: pick(PLACES), contact_name: 'Hub' }, { address: pick(PLACES), contact_name: `Customer ${i + 1}` }] }))).filter((x) => st.includes(x.task_status));
    }
    case 'get_tasks_by_driver': { const k = drivers.findIndex((d) => d.driver_id === b.driver_id); const d = day(f) || '2026-12-15'; return [1, 2, 3, 5, 9].filter((_, i) => i % DRV.length === k % 5).map((s, i) => ({ name: `TASK ${d.slice(5).replace('-', '')}-${[2, 3, 4, 9, 8][i] || 2}`, task_on: at(d, 8 + [1, 2, 3, 8, 7][i]), task_status: s })); }
    case 'get_orders': return days(f, t).slice(0, 5).flatMap((d) => [1, 2, 4].map((s, i) => ({ order_no: `ORD-${d.slice(5).replace('-', '')}${i}`, order_on: at(d, 10 + i), order_status: s, merchant: pick(['Quick Merchant', 'Cargoline', 'Techno Gym']), customer: `Customer ${i + 1}`, amount: int(30, 400), items: [{}, {}] })));
    case 'get_delivery_summary_report': return days(f, t).map((d) => ({ report_on: d, total: int(5, 20), completed: int(3, 15), failed: int(0, 2), in_progress: int(0, 3), unassigned: int(0, 2), assigned: int(0, 4), on_hold: 0, deleted: 0, cancelled: int(0, 1) }));
    case 'get_delivery_report': case 'get_delivery_visit_point_report': return handle('get_tasks', { ...b, status: [3] }).map((x) => ({ task_name: x.name, task_on: x.task_on, driver_name: pick(DRV), address: x.route_points[1].address, status: 'Completed', arrived_on: x.task_on, service_time: `${int(3, 20)} min` }));
    case 'get_daily_driver_performance_report': return days(f, t).flatMap((d) => drivers.slice(0, 4).map((x) => ({ report_on: d, driver_name: x.name, assigned_tasks: int(2, 8), completed: int(1, 7), cancelled: 0, on_time_task: int(1, 6), delayed_task: int(0, 2), distance_travelled: +(rnd() * 120).toFixed(1) })));
    case 'get_driver_location_history': return Array.from({ length: 20 }, (_, i) => ({ time_stamp: `${day(f)} ${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}:00`, location: pick(PLACES), latitude: 25.1 + i / 500, longitude: 55.2 + i / 500 }));
    case 'get_all_groups/Get': return [{ name: 'UAE-EAST-GROUP', vehicle_count: 6 }, { name: 'UAE-WEST-GROUP', vehicle_count: 6 }];
    case 'get_all_geofences': return ['Dubai', 'Sharjah', 'Ajman', 'Abu Dhabi'].map((n, i) => ({ name: n, group: i < 3 ? 'UAE-EAST' : 'UAE-WEST', points: [] }));
    case 'get_all_poifences': return ['Jebel Ali warehouse', 'Al Quoz hub', 'Mall of the Emirates'].map((n) => ({ name: n, poi_type: 'Warehouse', points: [] }));
    case 'get_all_schools/Get': return SCHOOLS;
    case 'get_all_students/Get': return students.map((s) => ({ ...s }));
    case 'get_all_classes/Get': return Array.from({ length: 8 }, (_, i) => ({ name: `Grade ${i + 1}` }));
    case 'get_all_divisions/Get': return ['A', 'B', 'C'].map((n) => ({ name: n }));
    case 'get_all_parents/Get': return students.slice(0, 10).map((s) => ({ title: 1, name: s.parent_name, contact_no: s.parent_contact_no }));
    case 'get_all_trip_schedule': return schedules;
    case 'get_trip_schedule_by_student_id': return schedules.filter((s) => s.student_allocation.some((a) => a.student_id === b.student_id));
    case 'get_all_trip': { const d = day(b.trip_on); return schedules.map((s, i) => ({ trip_id: `trip-${d}-${i}`, name: s.name, trip_status: b.trip_status || [3, 1, 3][i], trip_type: s.trip_type, trip_on: at(d, 6 + i), vehicle_no: s.vehicle_no, driver_name: s.driver_name, trip_stoppages: s.trip_stoppages })); }
    case 'get_transport_alerts': {
      const alloc = schedules.flatMap((s) => s.student_allocation.map((a) => ({ ...a, vehicle: s.vehicle_no })));
      return days(f, t).slice(0, 7).flatMap((d) => alloc.filter((_, i) => i % 5 !== 0 && (!b.student_id || alloc[i].student_id === b.student_id)).map((a, i) => ({ report_on: at(d, 7, i), description: 'Student onboard', student_name: a.student_name, student_no: a.student_no, vehicle_name: a.vehicle, actual_location: i === 2 ? 'Arjan' : a.stop_name, expected_location: a.stop_name, actual_latitude: 25.08 + (i === 2 ? 0.01 : 0), actual_longitude: 55.21, expected_latitude: 25.08, expected_longitude: 55.21 })));
    }
    default: return [];
  }
}

export async function mockFetch(url, opts) {
  const ep = String(url).replace(/^.*?\/api\//, '');
  const b = JSON.parse(opts?.body || '{}');
  await new Promise((r) => setTimeout(r, 60));
  if (!b.api_key) return new Response(JSON.stringify({ status: 404, message: 'API key not supplied' }), { status: 200 });
  if (b.api_key === 'wrong') return new Response(JSON.stringify({ status: 403, message: 'Invalid API key' }), { status: 200 });
  seed = 7 + ep.length; // stable numbers per report
  const data = handle(ep, b);
  return new Response(JSON.stringify({ status: 1, message: 'Success', data }), { status: 200, headers: { 'content-type': 'application/json' } });
}
