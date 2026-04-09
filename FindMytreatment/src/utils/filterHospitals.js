/**
 * Filters hospitals based on location, treatment, and insurance.
 * @param {Array} hospitals - Full list of hospital objects
 * @param {Object} filters - { location: string (required), treatment: string (optional), insurance: string (optional) }
 * @returns {Array} Filtered hospitals
 */
export function filterHospitals(hospitals, { location = '', treatment = '', insurance = '' }) {
  return hospitals.filter((hospital) => {
    // Location is required — case-insensitive match
    const locationMatch =
      location === '' ||
      hospital.location.toLowerCase().includes(location.toLowerCase());

    // Treatment filter — optional, case-insensitive partial match
    const treatmentMatch =
      treatment === '' ||
      hospital.treatments.some((t) =>
        t.toLowerCase().includes(treatment.toLowerCase())
      );

    // Insurance filter — optional, case-insensitive partial match on insurance name
    const insuranceMatch =
      insurance === '' ||
      hospital.insurance.some((ins) =>
        ins.name.toLowerCase().includes(insurance.toLowerCase())
      );

    return locationMatch && treatmentMatch && insuranceMatch;
  });
}
