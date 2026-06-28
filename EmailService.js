class EmailService {
    sendBookingConfirmation(email, time) {
        if (!email) {
            throw new Error("Email is required");
        }

        console.log(`Email sent to ${email} for booking at ${time}`);

        return true;
    }
}

module.exports = EmailService;