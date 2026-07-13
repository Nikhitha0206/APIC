import PrototypeRequest from "../models/PrototypeRequest.js";

export const generateRequestCode = async () => {
  const currentYear = new Date().getFullYear();

  const lastRequest = await PrototypeRequest.findOne({
    requestCode: new RegExp(`^APIC-${currentYear}-`),
  })
    .sort({ requestCode: -1 })
    .select("requestCode")
    .lean();

  let nextNumber = 1;

  if (lastRequest?.requestCode) {
    const lastNumber = Number(
      lastRequest.requestCode.split("-").pop()
    );

    if (!Number.isNaN(lastNumber)) {
      nextNumber = lastNumber + 1;
    }
  }

  return `APIC-${currentYear}-${String(nextNumber).padStart(6, "0")}`;
};