import assert from "node:assert/strict";
import test from "node:test";

import { normalizeBookingInput, type BookingInput } from "./booking-validation";

const validInput: BookingInput = {
  service: "Domestic Cleaning",
  bookingDate: "2027-01-02",
  timeSlot: "Morning",
  propertyType: "House",
  location: "Nairobi",
  notes: "Three rooms",
  name: "Test Customer",
  phone: "+254700000000",
  email: "customer@example.com",
};

test("keeps valid form selections and maps them to the stored fields", () => {
  assert.deepEqual(normalizeBookingInput(validInput), {
    service: "Domestic Cleaning",
    booking_date: "2027-01-02",
    time_slot: "Morning",
    property_type: "House",
    location: "Nairobi",
    notes: "Three rooms",
    customer_name: "Test Customer",
    customer_phone: "+254700000000",
    customer_email: "customer@example.com",
  });
});

test("rejects values outside the public booking choices", () => {
  assert.throws(() => normalizeBookingInput({ ...validInput, service: "Unlisted service" }));
  assert.throws(() => normalizeBookingInput({ ...validInput, timeSlot: "Anytime" }));
  assert.throws(() => normalizeBookingInput({ ...validInput, propertyType: "Spaceship" }));
});

test("rejects malformed dates and email addresses", () => {
  assert.throws(() => normalizeBookingInput({ ...validInput, bookingDate: "2027-02-31" }));
  assert.throws(() => normalizeBookingInput({ ...validInput, email: "not-an-email" }));
});
