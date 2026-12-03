// 02/12/2026 (user): every external block with 'workbench' in its name is disabled; the 7DTC Workbench stays.
const WORKBENCH_HIDDEN = [
  'cgm:workbench',
  'refurbished_furniture:workbench',
  'sa_decor:decor_workbench',
  'tacz:workbench_a',
  'tacz:workbench_b',
  'tacz:workbench_c'
]
JEIEvents.hideItems(event => WORKBENCH_HIDDEN.forEach(id => event.hide(id)))
