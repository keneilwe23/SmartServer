createBooking(email, time) {
    const bookingHour = parseInt(time.split(":")[0]);

    // ✅ FIX: email should ALWAYS be sent for valid bookings
    if (bookingHour >= 0 && bookingHour <= 23) {
        this.emailService.sendBookingConfirmation(email, time);
    }

    return {
        success: true,
        message: "Booking created"
    };
}
;