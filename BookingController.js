const EmailService = require("./EmailService");
console.log("DEBUG booking time:", time);
console.log("DEBUG parsed hour:", bookingHour);

class BookingController {
    constructor() {
        this.emailService = new EmailService();
    }

    createBooking(email, time) {
        const bookingHour = parseInt(time.split(":")[0]);

        // ❌ BUG: incorrect logic blocks emails after 6PM
        if (bookingHour < 18) {
            this.emailService.sendBookingConfirmation(email, time);
        }

        return {
            success: true,
            message: "Booking created"
        };
    }
}

module.exports = BookingController;