const Appointment = require("../models/Appointment");
const getQueue = async (req, res) => {
  try {
    const { date, department } = req.params;
    const query = { appointmentDate: date };
    if (department) query.department = department;
    const appointments = await Appointment.find(query).sort({ tokenNumber: 1 }).lean();
    res.json({ success: true, data: appointments, count: appointments.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const bookAppointment = async (req, res) => {
  try {
    const lastToday = await Appointment.findOne({ appointmentDate: req.body.appointmentDate, department: req.body.department }).sort({ tokenNumber: -1 });
    const tokenNumber = (lastToday?.tokenNumber || 0) + 1;
    const appt = new Appointment({ ...req.body, tokenNumber });
    await appt.save();
    res.status(201).json({ success: true, data: appt });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const updateStatus = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, { status: req.body.status, ...(req.body.status === "CHECKED_IN" ? { checkinTime: new Date() } : {}) }, { new: true });
    if (!appt) return res.status(404).json({ success: false, message: "Appointment not found" });
    res.json({ success: true, data: appt });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const getDoctorAvailability = async (req, res) => {
  try {
    const { date, department } = req.query;
    const slots = ["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","16:30"];
    const booked = await Appointment.find({ appointmentDate: date, department, status: { $nin: ["CANCELLED","NO_SHOW"] } }).lean();
    const bookedSlots = booked.map(a => a.slotTime);
    const available = slots.filter(s => !bookedSlots.includes(s));
    res.json({ success: true, data: { date, department, totalSlots: slots.length, availableSlots: available, bookedSlots } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { getQueue, bookAppointment, updateStatus, getDoctorAvailability };
