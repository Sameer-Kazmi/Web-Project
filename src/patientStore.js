let currentPatient = null

export function setPatient(patient) {
  currentPatient = patient
}

export function getPatient() {
  return currentPatient
}

export function clearPatient() {
  currentPatient = null
}

